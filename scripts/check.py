"""Build the offline preview archives, then exercise the unpacked installer."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
NAME = "the-orchestrator"
MARKET = "orchestrator-tools"
SKILL = Path("skills") / NAME
FILES = ["SKILL.md", "LICENSE", "CREDITS.md",
         "references/continuity.md", "references/delegation.md", "references/verification.md"]
PLUGIN = ["plugin.json", ".agents/plugins/marketplace.json", ".claude-plugin/plugin.json",
          ".claude-plugin/marketplace.json", "LICENSE", "CREDITS.md", "orchestrator.sh",
          ".claude-plugin/icon.png", "docs/install.md", "docs/compatibility.md"] + [str(SKILL / f) for f in FILES]


def require(ok, message):
    if not ok:
        raise ValueError(message)


def validate(root):
    for path in PLUGIN:
        target = root / path
        require(target.resolve() == target and target.is_file() and target.stat().st_size,
                f"Missing, empty or linked file: {path}")
    for notice in ["LICENSE", "CREDITS.md"]:
        require((root / notice).read_bytes() == (root / SKILL / notice).read_bytes(),
                f"Skill copy of {notice} differs")
    skill = (root / SKILL / "SKILL.md").read_text()
    header, body = skill.removeprefix("---\n").split("\n---\n", 1)
    fields = dict(line.split(": ", 1) for line in header.splitlines())
    require(skill.startswith("---\n") and fields["name"] == NAME and fields["license"] == "MIT"
            and 0 < len(fields["description"]) <= 1024, "Invalid skill metadata")
    links = set(re.findall(r"\]\(([^)]+)\)", body))
    require(links == set(FILES[3:]), "Incorrect skill reference links")
    portable, codex, claude, catalog = [json.loads((root / f).read_text()) for f in PLUGIN[:4]]
    require(portable.pop("$schema") == "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"
            and portable == claude and portable["license"] == "MIT" and portable["name"] == NAME
            and portable["version"], "Inconsistent plugin manifests")
    for index, source in [(codex, {"source": "local", "path": "./"}), (catalog, "./")]:
        entry, = index["plugins"]
        require(index["name"] == MARKET and entry["name"] == NAME and entry["source"] == source,
                "Bad marketplace entry")


def package(output, folder, base, paths):
    path = output / (folder + ".zip")
    with ZipFile(path, "w") as archive:
        for rel in sorted(paths):
            item = ZipInfo(folder + "/" + rel)
            item.create_system = 3
            item.external_attr = (0o100755 if rel == "orchestrator.sh" else 0o100644) << 16
            archive.writestr(item, (base / rel).read_bytes(), compress_type=ZIP_DEFLATED)
    with ZipFile(path) as archive:
        require(sorted(archive.namelist()) == sorted(folder + "/" + f for f in paths), "Unexpected archive contents")
        archive.extractall(output)
        for rel in paths:
            require((output / folder / rel).read_bytes() == (base / rel).read_bytes(), f"Changed file: {rel}")
    return path


def exercise(root, home):
    env = {"HOME": str(home), "PATH": os.environ["PATH"]}
    def run(action, host, success=True):
        result = subprocess.run(["sh", str(root / "orchestrator.sh"), action, host],
                                env=env, cwd=home, capture_output=True, text=True)
        require((result.returncode == 0) == success, f"{action} {host}: {result.stderr}")

    home.mkdir()
    hosts = "codex claude cursor copilot gemini opencode cline windsurf universal ./project".split()
    for host in hosts:
        parent = home / (".claude" if host == "claude" else ".agents") / "skills"
        if host.startswith("./"):
            parent = home / host
        parent.mkdir(parents=True, exist_ok=True)
        other = parent / "existing"
        other.write_text("keep")
        dest = parent / NAME
        run("install", host)
        run("install", host, False)
        (dest / "SKILL.md").write_text("prior version with edits")
        if host == "codex":
            link = root / SKILL / FILES[-1]
            original = link.read_bytes()
            link.unlink()
            run("update", host, False)
            require((dest / "SKILL.md").read_text() == "prior version with edits", "Failed update damaged install")
            link.write_bytes(original)
        run("update", host)
        for f in FILES:
            require((dest / f).read_bytes() == (root / SKILL / f).read_bytes(), f"{host}: {f}")
        run("remove", host)
        require(not dest.exists() and other.read_text() == "keep", "Uninstall damaged a sibling")
        dest.symlink_to(root / SKILL)
        run("install", host, False)
        run("remove", host, False)
        dest.unlink()
    saved = home.glob(".local/state/the-orchestrator/backup.*/the-orchestrator/SKILL.md")
    require(sum(f.read_text() == "prior version with edits" for f in saved) == len(hosts), "Missing backups")


def challenge(work):
    base = work / "starter"
    base.mkdir()
    engine = (ROOT / "examples/overlap/schedule.mjs").read_text()
    tests = (ROOT / "scripts/overlap.test.mjs").read_text()
    # Seed two regressions only in the disposable exercise.
    broken = engine.replace("run >= duration", "run > duration").replace(
        "start + duration * minuteMs", "start + 60 * minuteMs")
    require("run > duration" in broken and "start + 60 * minuteMs" in broken, "Challenge needs updating")
    (base / "schedule.mjs").write_text(broken)
    (base / "check.mjs").write_text(tests.replace("../examples/overlap/", "./"))
    (base / "LICENSE").write_bytes((ROOT / "LICENSE").read_bytes())
    return package(work, "first-job", base, ["schedule.mjs", "check.mjs", "LICENSE"])


def main():
    validate(ROOT)
    with TemporaryDirectory() as tmp:
        work = Path(tmp).resolve()
        starter = challenge(work)
        skill = package(work, NAME, ROOT / SKILL, FILES)
        plugin = package(work, MARKET, ROOT, PLUGIN)
        unpacked = work / MARKET
        validate(unpacked)
        exercise(unpacked, work / "test home")
        for rel in [SKILL / FILES[-1], Path(PLUGIN[1])]:
            path = unpacked / rel
            original = path.read_bytes()
            if rel.suffix == ".md":
                path.unlink()
            else:
                path.write_text(path.read_text().replace('"./"', '"./missing"'))
            try:
                validate(unpacked)
            except ValueError:
                pass
            else:
                raise RuntimeError(f"Accepted damaged package: {rel}")
            path.write_bytes(original)
        dist = ROOT / "dist"
        require(not dist.is_symlink(), "Refusing linked output directory")
        dist.mkdir(exist_ok=True)
        sums = []
        for path in [skill, plugin, starter]:
            data = path.read_bytes()
            sums.append(f"{hashlib.sha256(data).hexdigest()}  {path.name}\n")
        checksums = work / "SHA256SUMS"
        checksums.write_text("".join(sums))
        with TemporaryDirectory(dir=dist) as tmp:
            for item in (skill, plugin, starter, checksums):
                staged = Path(tmp) / item.name
                staged.write_bytes(item.read_bytes())
                staged.replace(dist / item.name)
        print("Distribution checks passed. Archives and SHA256SUMS in dist/")


if __name__ == "__main__":
    main()
