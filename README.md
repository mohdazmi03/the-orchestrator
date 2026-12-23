<h1 align="center">The Orchestrator</h1>

<p align="center"><strong>Getting Sh*t Done</strong> · One request, from investigation to a verified result.</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="docs/demo.md">Run the demo</a> ·
  <a href="docs/compatibility.md">Tested agents</a> ·
  <a href="CONTRIBUTING.md">Contribute</a> ·
  <a href="LICENSE">MIT</a>
</p>

A skill for **Codex, Claude Code and other coding agents**. Describe the outcome once. Your agent traces the affected code, coordinates help when needed and shows what passed and what still needs work.

[![A 25-second walkthrough of a mobile toolbar fix. Five CSV links collapse into one menu, Review stays visible and the first download takes longer.](docs/walkthrough.gif)](docs/demo.md)

[Watch the MP4](https://raw.githubusercontent.com/mohdazmi03/the-orchestrator/main/docs/walkthrough.mp4) · [Read the transcript](docs/demo.md#transcript) · [See the measurements](docs/evaluation.md#timing-the-example)

## Install

Run this in your project with Node.js 22.20+ and npm. Choose your agent and installation scope when prompted. Review the destination before confirming.

```sh
npx skills@1.12.2 add mohdazmi03/the-orchestrator --skill the-orchestrator
```

**Prefer a shell or ZIP?** [Download the preview](https://github.com/mohdazmi03/the-orchestrator/releases/tag/v0.2.0-preview.1) or use the [shell, manual and native plugin instructions](docs/install.md). Pick one method per client. The skill itself needs no runtime, startup hook or extra API key.

### Give it a first job

Start a fresh session. Try a read-only task first.

**Codex**
```text
$the-orchestrator Trace a user action. Show files and test steps. No edits.
```

**Claude Code**
```text
/the-orchestrator Trace a user action. Show files and test steps. No edits.
```

**Other agents** can select `the-orchestrator` in their skills picker if supported. Native plugins use [namespaced commands](docs/install.md#optional-native-plugins). We tested CLI activation in Codex and Claude Code, and discovery in OpenCode. [Check coverage for Cursor, Copilot, Gemini CLI, Cline and Windsurf](docs/compatibility.md).

## What changes when you use it?

> Simplify report downloads into one menu, keep review easy to find, and see if you can make it faster. Verify locally. Don't publish anything.

In the [sample project](docs/demo.md), five links pushed **Review** off the screen. A screenshot caught a second bug after the first fix. The menu opened in the wrong place.

- **Follow the whole flow.** The report, archive and viewer all used the same toolbar. The archive needed just one download. The viewer needed none.
- **Test what matters.** The agent corrected the menu position. The browser checks exercised the keyboard and compared all five downloaded files at 390 and 1280 pixels.
- **Keep missed goals visible.** The first CSV took longer to save. The [trial report](docs/evaluation.md) leaves the speed goal open.

[Try the challenge yourself →](docs/demo.md#run-the-challenge)

## How it works

The [core skill](skills/the-orchestrator/SKILL.md) fits in one Markdown file. It uses your agent's existing tools and permissions. Small jobs stay with one agent. It reads three short guides as needed.

| When | What the agent does |
|---|---|
| Work can split safely | [Assigns independent tasks](skills/the-orchestrator/references/delegation.md) if allowed, keeps one writer per file and checks the combined result. |
| A session resumes | [Rechecks the original request](skills/the-orchestrator/references/continuity.md), your latest corrections and the current files before relying on old results. |
| A change is ready | [Verifies the outcome](skills/the-orchestrator/references/verification.md), fixes what failed and reports any checks it couldn't run. |

Implementation stays local by default. Ask explicitly for a pull request, merge or deployment. A skill guides behavior. Your host enforces permissions and supplies the model, browser and any additional agents.

## Help improve it

Found a task where the agent missed something? [Share a small reproducible example](CONTRIBUTING.md) or [report a security concern privately](SECURITY.md). A useful first contribution is a tested installation result for your client.

[Installation and removal](docs/install.md) · [Evaluation scenarios](evals/README.md) · [Credits and inspiration](CREDITS.md) · [MIT license](LICENSE)
