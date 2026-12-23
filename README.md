# The Orchestrator

**Getting Sh\*t Done** · [MIT](LICENSE) · [Install guide](docs/install.md) · [Tested agents](docs/compatibility.md)

Give your coding agent one job. It investigates how your project works, makes the smallest useful change, then shows what passed and what still needs checking.

> Fix the settings menu wherever it’s shared. Follow our existing design. Check mobile and desktop. Keep everything local.

Small fixes stay small. For larger jobs the skill can coordinate independent work, inspect the integrated result and resume from a checkpoint. It works without a companion pack, startup hook or separate API key.

## Get started

From this checkout or the extracted **orchestrator-tools** package, run **one** command in a POSIX shell. The [installer](orchestrator.sh) works offline and refuses to overwrite an existing copy.

| Your agent | Install | Try in a new chat |
|---|---|---|
| Codex | `sh orchestrator.sh install codex` | `$the-orchestrator Trace the login flow. No edits.` |
| Claude Code | `sh orchestrator.sh install claude` | `/the-orchestrator Trace the login flow. No edits.` |
| OpenCode and other compatible clients | `sh orchestrator.sh install universal` | Select **the-orchestrator** in the client. |

Codex and universal use the same folder. Install once. The universal path also targets Cursor, GitHub Copilot, Gemini CLI, Cline and Windsurf. We verified file placement for those five. [See native test coverage](docs/compatibility.md).

**Prefer a plugin?** [Add the local catalog to Codex or Claude Code](docs/install.md#optional-native-plugins). No public directory listing is required. Use one installation method per client.

**No shell?** Copy [the whole skill directory](skills/the-orchestrator) to your host’s skills folder. For one project, updates, removal, Windows or an optional multi-agent installer, see the [install guide](docs/install.md). Your host provides its own model, tools and permissions.

## Try it on your own code

Start a fresh session in your project. Confirm the skill appears in the host's skill picker. Select **the-orchestrator** explicitly. If missing, check the destination contains `the-orchestrator/SKILL.md` without an extra nesting level. Try one of these requests.

- **Investigate** — “Trace why the dashboard feels slow. Show measured bottlenecks and stop before editing.”
- **Implement** — “Fix the mobile menu. Reuse our controls, check related pages and show the result. Local only.”
- **Resume** — “Recheck this checkpoint against the current branch, finish the outstanding tests and stop at a draft PR.”

The default implementation boundary is local. A PR, merge, deployment or outreach needs corresponding authority. Turning on a skill does not grant credentials or permissions. Browser verification stays pending if no renderer is available. No automatic telemetry or global instruction edits.


## Run the optional challenge

A fictional reporting app starts with five download links. A narrow screen hides Review. Can your agent fix it without breaking shared views?

<img src="docs/before.png" width="235" alt="Five inline CSV links overflow on a phone, hiding Review"> <img src="docs/menu.png" width="235" alt="Five files open below Downloads with Review still beside it">

```sh
./orchestrator.sh demo
```

Open the printed HTML file. Start your agent in that temporary folder, select the skill and use the printed prompt. Only the synthetic starter is copied. Keep your agent away from the reference answer until you finish. Remove the disposable copy when done.

### Test your solution

For the optional checks, use Node 20+, npm and installed Chrome. Run these from this repository. Set `CHROME_BIN` to an alternate Chromium executable if necessary.

```sh
npm ci --ignore-scripts
./orchestrator.sh check /path/printed/by/demo
CAPTURES=artifacts ./orchestrator.sh check
node scripts/measure.mjs
```

The first check should fail on the untouched starter. The second tests the included solution and saves screenshots. Inspect the images yourself. The timing experiment compares the two bundled examples. See [the rubric](evals/README.md) for limits and reproduction.

## Contribute a useful failure

Share a small synthetic task, host version, expected behavior and what actually happened. Remove private logs, credentials and customer data. A reproducible counterexample helps us improve a decision without piling on rules.

[Core instructions](skills/the-orchestrator/SKILL.md) · [Evaluation](docs/evaluation.md) · [Credits](CREDITS.md)

## Check and package

Run `python3 scripts/check.py` (Python 3.9+ and a POSIX shell). The same offline check runs in [CI](.github/workflows/check.yml). It validates the catalogs and skill references, verifies installer behavior in a disposable home and writes two allowlisted archives plus `SHA256SUMS` in `dist/`.

- `the-orchestrator.zip` contains one standalone skill with its references, license and credits.
- `orchestrator-tools.zip` adds both native manifests, marketplace catalogs, shell installer and setup docs. Use the full source checkout for the optional browser demo.

To verify the downloads against the supplied file list, run `shasum -a 256 -c SHA256SUMS` inside `dist/` (or `sha256sum -c SHA256SUMS` on Linux). See [the evaluation notes](docs/evaluation.md) for what a passing package check covers.
