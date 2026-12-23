# Can your agent catch the second bug?

[Play the captioned video · 25 seconds](https://raw.githubusercontent.com/mohdazmi03/the-orchestrator/main/docs/walkthrough.mp4) · [Results and timing](evaluation.md) · [Install](install.md)

Fieldwork is a fictional reporting app. Its data is synthetic. The walkthrough uses Chrome captures of the bundled starter and the corrected implementation from the [paired trial](evaluation.md). The captions summarize the task and checks. The video omits agent thinking time.

## Transcript

| Time | What happens |
|---|---|
| 0–5 s | The request is to group five exports, keep Review visible and check performance. On a 390 px viewport the page spans 651 px. Review is off screen. |
| 5–10 s | Downloads and Review now fit side by side. A screenshot during development caught a detached menu. The corrected menu opens under its button. |
| 10–15 s | Enter opens Downloads. Tab reaches North CSV. Escape closes the list and restores focus to Downloads. |
| 15–20 s | Archive offers a direct North CSV link. Switching to Viewer leaves Review as the only toolbar action. These are simulated display states. |
| 20–25 s | All five CSVs match at both widths. In the recorded desktop trial, median time from navigation to first completed CSV rose from 49.6 to 83.4 ms. The speed goal remains open. |

<img src="before.png" width="270" alt="Starter with the row clipped after East CSV"> <img src="menu.png" width="270" alt="Corrected toolbar with Review visible and all five files inside Downloads">

## Run the challenge

Use a POSIX shell. Clone the full source to get the demo. The smaller installation ZIPs omit the examples.

```sh
git clone --depth 1 --branch v0.2.0-preview.1 https://github.com/mohdazmi03/the-orchestrator.git
cd the-orchestrator
sh orchestrator.sh demo
```

Already in the source checkout? Run only the last command. It copies three starter files into a new temporary directory. Open the printed HTML file locally. Start your agent **in that temporary directory**, select the skill and paste the printed prompt. A project-only install in another directory won't apply here. Use a user-level installation or install in the temporary project.

> Simplify report downloads into one menu, keep review easy to find, and see if you can make it faster. Verify locally. Don't publish anything.

Keep the reference answer out of the agent's context. You can repeat the challenge any time by running the demo again. Remove the disposable directory when finished.

## Check the result

Without any developer tools, narrow the window, try every file, use Enter, Tab and Escape, then inspect Archive and Viewer. Compare the downloaded contents with the starter. Ask the agent what it measured and what remains open.

For automated checks, use Node 20+, npm and Chrome. In the **source checkout**, replace the example path with the temporary directory printed above. Before editing, capture the baseline. The untouched starter should fail the horizontal overflow check.

```sh
npm ci --ignore-scripts
CAPTURES=artifacts/before sh orchestrator.sh check /path/to/temporary-directory
```

After the fix, keep a separate set of screenshots.

```sh
CAPTURES=artifacts/after sh orchestrator.sh check /path/to/temporary-directory
```

The runner checks the fixture's markup and native downloads. [See the rubric](../evals/README.md) for other valid implementations. To test the bundled answer and compare its timings with the starter, run these separately.

```sh
CAPTURES=artifacts/reference sh orchestrator.sh check
node scripts/measure.mjs
```

Set `CHROME_BIN` to an alternate Chromium executable if needed. Inspect both widths in the screenshots. The timing script measures the two bundled examples only. A single local trial cannot predict your agent's performance.
