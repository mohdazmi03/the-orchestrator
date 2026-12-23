# Your first verified job

**Ten-minute challenge** · [Download the exercise](https://github.com/mohdazmi03/the-orchestrator/releases/download/v0.2.0-preview.2/first-job.zip) · [Try the finished product](https://mohdazmi03.github.io/the-orchestrator/)

**Help test the first run** · We’re looking for people using Codex or Claude Code. Allow ten minutes from opening the README. Use these instructions without coaching. If you hit a blocker, stop and [report the step](https://github.com/mohdazmi03/the-orchestrator/issues/new?template=first-job.yml). You can use your usual agent subscription. Normal model usage may count toward your plan.

Two bugs have been deliberately introduced into a disposable copy of Overlap’s scheduling engine. No accounts, customer data or production access are involved. You need a coding agent and Node.js 22.20+ with npm for this route.

## 1. Start clean

Extract the ZIP into a new folder. Open a terminal **beside schedule.mjs and check.mjs**. Run the check once. All five cases should fail.

```sh
node --test check.mjs
```

## 2. Install in this folder

Skip this step if you already installed the skill globally. Otherwise run the following command and choose **Project**. Select your client and review the destination. Decline the optional find-skills offer if it appears.

```sh
npx skills@1.12.2 add mohdazmi03/the-orchestrator --skill the-orchestrator
```

**Project** keeps installation files here. **Global** makes them available across projects for your user account. If you use the [manual or shell installer](install.md), follow that method for removal too.

## 3. Give the agent the job

Start a fresh chat in this folder. Confirm the skill appears in the picker. Select the matching standalone prompt.

**Codex**

```text
$the-orchestrator Fix missing meeting times and incorrect calendar durations.
Run node --test check.mjs before and after. Keep tests unchanged and stay local.
Show what failed and how you verified the fix.
```

**Claude Code**

```text
/the-orchestrator Fix missing meeting times and incorrect calendar durations.
Run node --test check.mjs before and after. Keep tests unchanged and stay local.
Show what failed and how you verified the fix.
```

For native plugins, use `$the-orchestrator:the-orchestrator` or `/the-orchestrator:the-orchestrator`. Other compatible clients can select the skill and paste the task without a prefix. If it’s missing, [check discovery](install.md#troubleshooting).

## 4. Check it yourself

Run `node --test check.mjs` again. Look for **5 passed, 0 failed**. Compare check.mjs with the original ZIP and make sure only schedule.mjs changed in the starter files. The agent should explain both errors. Treat any edited test or unexplained external action as a failed trial.

## 5. Keep it or remove it

For this project installation, run the following command in the same folder. Confirm the selection and check the skill is gone in a fresh session.

```sh
npx skills@1.12.2 remove the-orchestrator
```

Keep any work you want before discarding the disposable folder. To use the skill elsewhere, install it in the target project or choose Global there.

**Already working on a real project?** Try “Trace our sign-up flow. Identify the riskiest untested outcome and propose a reproducible check. No edits.”

[Share your result on GitHub](https://github.com/mohdazmi03/the-orchestrator/issues/new?template=first-job.yml) even if you stopped early. Include your agent, approximate minutes and the biggest point of friction. Reports are public and require a GitHub account. Leave out personal paths, logs and private code. Follow-up is optional.
