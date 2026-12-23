<h1 align="center">The Orchestrator</h1>

<p align="center"><strong>Getting Sh*t Done</strong> · Give your coding agent the whole job.</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="https://mohdazmi03.github.io/the-orchestrator/">Try the live product</a> ·
  <a href="docs/demo.md">How it shipped</a> ·
  <a href="docs/compatibility.md">Tested agents</a> ·
  <a href="LICENSE">MIT</a>
</p>

Describe what you want to achieve. **The Orchestrator** turns that goal into acceptance criteria, coordinates the work and checks the result. You stay in one conversation, from the first product decision through an approved launch.

[![One brief leads to a live product. The Orchestrator coordinates design, scheduling and independent tests, catches a broken link and verifies the release.](docs/launch.gif)](https://mohdazmi03.github.io/the-orchestrator/)

**[Try Overlap live ↗](https://mohdazmi03.github.io/the-orchestrator/)** · [Watch 30 seconds](https://raw.githubusercontent.com/mohdazmi03/the-orchestrator/main/docs/launch.mp4) · [Transcript and launch evidence](docs/demo.md#transcript)

## Install

For Codex, Claude Code and other compatible agents, run this in your project with Node.js 22.20+ and npm. Choose your scope and agents, then review the destination. The optional `find-skills` prompt can be declined.

```sh
npx skills@1.12.2 add mohdazmi03/the-orchestrator --skill the-orchestrator
```

[Shell, ZIP and native plugins](docs/install.md) · [Update or uninstall](docs/install.md#install-from-github)

Open a fresh chat. Start with `$the-orchestrator` in **Codex** or `/the-orchestrator` in **Claude Code**. For native plugins, use [the namespaced form](docs/install.md#optional-native-plugins). On other supported clients, select the skill by name.

```text
$the-orchestrator Build a meeting planner for distributed teams.
Find times everyone can make, share a link and save a calendar event.
Verify it on desktop and mobile. Stop at a working local build.
```

## What happened on a real launch?

We used this workflow to build [Overlap](https://mohdazmi03.github.io/the-orchestrator/). The lead agent owned product decisions, design and integration. One agent built the scheduling engine while another wrote tests from the agreed requirements. A fresh reviewer checked the result.

**A passing test suite missed a real problem.** Change the date in a shared link and the planner silently chose a different meeting. The lead reproduced it in Chrome, added a failing check and fixed the behavior. [Try the outdated link](https://mohdazmi03.github.io/the-orchestrator/#date=2027-03-12&length=60&city=San+Francisco,540,1080&city=New+York,540,1080&city=London,540,1080&at=1805473800000) and see why it asks you to choose again.

After approval, the lead deployed to GitHub Pages, reopened the public link in a fresh browser and checked the downloaded calendar event at both screen sizes.

[Run the challenge](docs/demo.md#run-the-challenge) · [Read the code](examples/overlap) · [Reproduce the checks](docs/demo.md#check-the-result)

## Give it a different job

| Goal | Example brief |
|---|---|
| Ship a major feature | “Add team invitations to our existing app. Reuse our permissions and design. Verify invite, expiry and revocation. Prepare a draft PR.” |
| Investigate a regression | “Checkout got slower. Reproduce it, trace the requests, fix the cause and compare the same journey before and after.” |
| Resume a release | “Read the handoff, reconcile it with the current branch and finish staging verification. Keep production untouched.” |

## What the skill does

The [core instructions](skills/the-orchestrator/SKILL.md) keep small jobs direct. For larger work the agent can load three short guides.

- [Delegation](skills/the-orchestrator/references/delegation.md) splits independent work, assigns one writer per file and brings the result back to the lead.
- [Continuity](skills/the-orchestrator/references/continuity.md) keeps the original goal and corrections available across sessions, with a fresh check of the current state.
- [Verification](skills/the-orchestrator/references/verification.md) checks real user flows, corrects failures and reports what remains uncertain.

Your host supplies the model, tools and permissions. No separate service, startup hook or extra API key is required. The agent works locally by default. Give it an explicit destination and authorization before a PR, merge or deployment. If delegation or a browser is unavailable, the agent should report that limit.

## Contribute

[Share a reproducible failure or compatibility result](CONTRIBUTING.md) · [Security](SECURITY.md) · [Evaluation scenarios](evals/README.md) · [Credits and inspiration](CREDITS.md)
