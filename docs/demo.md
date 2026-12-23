# From one brief to a live product

[Try Overlap](https://mohdazmi03.github.io/the-orchestrator/) · [Watch the 30-second walkthrough](https://raw.githubusercontent.com/mohdazmi03/the-orchestrator/main/docs/launch.mp4) · [Inspect the source](../examples/overlap)

> Build and launch a meeting planner for teams across time zones. Let people set local working hours, share a time and download a calendar event. Verify the live result on desktop and mobile.

This is a replay of a real build. The brief summarizes the goal. The walkthrough uses screenshots of the deployed app and condenses the work into six scenes. The delegation diagram illustrates who did what. The app is the result of the workflow. The skill runs inside your coding agent.

## Try the result

1. Open [a meeting on March 19](https://mohdazmi03.github.io/the-orchestrator/#date=2027-03-19&length=60&city=San+Francisco,540,1080&city=New+York,540,1080&city=London,540,1080&at=1805473800000). The same start is **09:30 in San Francisco**, **12:30 in New York** and **16:30 in London**.
2. Choose a time and copy the link. Open it in a fresh browser. Save the calendar file and check the start in your time zone.
3. Try [an outdated link](https://mohdazmi03.github.io/the-orchestrator/#date=2027-03-12&length=60&city=San+Francisco,540,1080&city=New+York,540,1080&city=London,540,1080&at=1805473800000). The time in the link no longer fits the date. You have to pick a valid start before sharing or downloading.

Overlap supports two to six cities, same-day local working windows and meetings of 30, 60 or 90 minutes. The first city sets the date. Hours apply every day. The planner runs in your browser. A link includes each city, its hours and the selection. Anyone with the link can read those details. Saving downloads an ICS file. It doesn't reserve a room or email attendees.

## Transcript

| Time | What happened |
|---|---|
| 0–5 s | One brief sets the goal. A distributed team needs a time everyone can attend and a way to share it. |
| 5–10 s | The lead agent owns the product, interface and integration. A second agent implements scheduling. A third writes tests independently from the agreed behavior. |
| 10–15 s | The same three cities have one valid hour-long start on March 12, 2027 and five on March 19. US clocks have moved forward while UK clocks haven't. |
| 15–20 s | A changed date in a shared link silently selects a different meeting. A new browser check reproduces the failure. The release waits. |
| 20–25 s | The fix requires a new selection. A fresh review also catches sharing of the stale link and a misleading time range during the repeated autumn hour. The team adds checks for both. |
| 25–30 s | With publication approved, the lead deploys the app to GitHub Pages and checks the public build in fresh desktop and mobile browser contexts. |

## Run the challenge

Install [the skill](install.md) and start a fresh session in an empty project. Use `$the-orchestrator` in Codex or `/the-orchestrator` in Claude Code, then paste this request.

> Build a meeting planner for distributed teams. Find a shared hour across San Francisco, New York and London. Let me change cities and working hours, share a link and save a calendar event. Handle daylight saving and dates with no match. Use independent checks where available. Test on desktop and mobile. Stop at a working local build and a launch plan.

Give the agent the outcome first. See whether it discovers the ambiguous clock hour and stale-link risk on its own. If you decide to publish, name the destination and what the agent is allowed to change.

## Check the result

Use the default branch for this example. The earlier preview ZIPs contain the skill and plugins. They omit the example apps.

```sh
git clone https://github.com/mohdazmi03/the-orchestrator.git
cd the-orchestrator
node --test scripts/overlap.test.mjs
```

For the browser checks, use Node 20+, npm and Chrome. Set `CHROME_BIN` for another Chromium executable. The test opens a shared URL in an isolated guest session, checks the saved file's UTC timestamps and exercises stale links, no overlap and the repeated clock hour.

```sh
npm ci --ignore-scripts
node scripts/overlap.browser.mjs https://mohdazmi03.github.io/the-orchestrator/
```

To test the bundled source locally, run `sh orchestrator.sh demo` with Python 3 installed. Keep the server open and run the browser command in another terminal with `http://127.0.0.1:48217/` instead of the public URL. Stop the server with Ctrl+C.

## Launch evidence

The [deployed revision](https://github.com/mohdazmi03/the-orchestrator/commit/078fc4ef97b9038e23aeb6a6c2261bac1f8543c5) passed the [Pages build](https://github.com/mohdazmi03/the-orchestrator/actions/runs/51245363976). We compared its four public application files with the tested source. Five scheduling tests passed. Chrome passed the guest-link and calendar checks at 1280 and 390 pixels. Those are browser viewports. Physical devices, calendar-client import and the experience of independent human users remain untested.

Want to try an existing codebase instead? The [smaller maintenance exercise](toolbar.md) starts with a shared toolbar and a hidden layout problem.
