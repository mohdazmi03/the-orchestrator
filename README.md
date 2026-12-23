# The Orchestrator

**Getting Sh\*t Done** · Local developer preview

Give your coding agent one job. It checks how your project works, decides how much help it needs, fixes what it finds and hands you evidence.

> Fix the broken settings menu wherever it’s shared. Follow our existing design. Check it on mobile and desktop. Keep everything local.

The skill handles small fixes directly. For bigger jobs it can coordinate specialists when the host allows it. It tracks what must stay true, checks results and explains anything it could not verify.

## Install the skill

From the extracted repository, choose **one** command. Inspect [the shell script](orchestrator.sh) first. It copies four text files, refuses to replace an existing install and makes no network calls.

| Host | POSIX shell | Destination |
|---|---|---|
| Codex | `./orchestrator.sh install codex` | `~/.agents/skills/the-orchestrator/` |
| Claude Code | `./orchestrator.sh install claude` | `~/.claude/skills/the-orchestrator/` |
| Project or other client | `./orchestrator.sh install /path/to/project/.agents/skills` | The supplied skills directory plus `the-orchestrator/` |

**No shell?** Copy [the entire the-orchestrator folder](skills/the-orchestrator) into your client's skills directory, including its references. The core needs no Node, API key, background process or companion pack. Your coding agent supplies its own model, tools and permissions.

**Scope.** The two shortcuts install for your user. Other tools sharing the same path may see the skill. For one project, use the explicit directory form. See [Agent Skills](https://agentskills.io/specification), [Codex skills](https://developers.openai.com/codex/skills) and [Claude Code skills](https://code.claude.com/docs/en/skills). The copy paths have been checked with temporary homes. Native host discovery and marketplace packages are pending. See [what we tested](docs/evaluation.md).

## Try it on your own code

Start a fresh session in your project. Confirm the skill appears in the host's skill picker. Select **the-orchestrator** explicitly. If missing, check the destination contains `the-orchestrator/SKILL.md` without an extra nesting level. Try one of these requests.

- **Investigate** — “Trace why the dashboard feels slow. Show measured bottlenecks and stop before editing.”
- **Implement** — “Fix the mobile menu. Reuse our controls, check related pages and show the result. Local only.”
- **Resume** — “Recheck this checkpoint against the current branch, finish the outstanding tests and stop at a draft PR.”

The default implementation boundary is local. A PR, merge, deployment or outreach needs corresponding authority. Turning on a skill does not grant credentials or permissions. Browser verification stays pending if no renderer is available. No automatic telemetry or global instruction edits.

**Update or remove.** Move your installed `the-orchestrator` directory outside the skill search path, preserving any edits. Restart to remove it, or install a reviewed replacement and start a new session. Keep only one discoverable copy. Restore the saved copy if needed.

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

[Core instructions](skills/the-orchestrator/SKILL.md) · [Evaluation](docs/evaluation.md) · [Credits and licensing status](CREDITS.md)
