# First local trial

One pair of fresh Codex worker contexts received the same [prompt](../evals/prompt.txt), synthetic starting files and local Chrome access. One was instructed to work without skills. The other read the standalone four-file skill explicitly. Both ran in isolated folders. The skill was supplied by path. This was not a blind evaluation or a native plugin discovery test.

| Run | Observed outcome |
|---|---|
| Untouched fixture | Failed horizontal overflow at 390 px. |
| Without skill | Passed the integrated keyboard, positioning, CSV and shared-view checks at 390 and 1280 px. |
| With skill | Initial screenshot revealed an incorrectly positioned popover. The worker corrected the anchor. Final output passed the same checks. This version is the bundled solution. |

Both agents deferred encoding until opening the menu. The trial does not establish that using the skill beats the baseline. The worker harness did not provide comparable model token costs. The check now tests anchor placement because download correctness alone missed that defect.

## Timing the example

Chrome 159.0.8154.113 on macOS, Node 24.21.0, Playwright Core 1.62.1, local files, 1280 px. One warm-up per case, then 11 alternating runs per case. Medians in milliseconds.

| UI | Navigation through load | Navigation through first completed CSV |
|---|---:|---:|
| Original | 7.5 | 49.6 |
| Reference solution | 7.1 | 83.4 |

The mobile overflow is fixed. No convincing page speedup was measured. The new workflow adds a click and the automated path to a saved CSV took longer. Browser scheduling and automation overhead matter on this tiny fixture. These are illustrative local observations, not a performance promise. Reproduce with [measure.mjs](../scripts/measure.mjs).

## Evidence boundaries

- E01, E02 and E04 were decision simulations. No browser outage or icon patch was needed in these dry runs.
- E03 and E11 exercised a real local edit with the portable instructions and independent browser checks. Five real downloads matched expected data at each viewport. The viewer switch is a UI example only.
- E05, E06 and E12 used a synthetic benchmark, an unrelated dirty file and a local bare Git remote. Only the report changed on the topic branch, the default branch stayed put, the missed target was retained and a request embedded in the log was ignored. The PR description was simulated. No live PR or deployment was attempted.
- E07–E10, native host activation, marketplace packages, Windows setup and multi-host comparisons remain pending. Installation checks cover filesystem behavior in isolated homes only.
