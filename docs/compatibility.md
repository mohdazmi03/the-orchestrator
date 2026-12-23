# Compatibility evidence

Local developer preview 0.2.0-preview.1 · macOS arm64 · December 2026

| Surface | Observed behavior | Coverage limit |
|---|---|---|
| Codex CLI 0.179.0 | Standalone and marketplace installs. The app server listed the skill. Explicit invocation included the instruction body. Native version upgrade and removal verified. | CLI only. No desktop or cloud certification. |
| Claude Code 2.1.356 | Standalone and marketplace invocation, strict plugin validation, inline plugin inventory, native version upgrade and removal. | CLI only. Public directory review and optional listing artwork pending. |
| OpenCode 1.19.6 | `debug skill` reported the correct universal skill path and body after install and update, and no match after removal. | Discovery only. |
| Cursor, GitHub Copilot, Gemini CLI, Cline, Windsurf | Shared location verified with the shell installer and skills CLI 1.12.2. | File placement only. Native discovery, permissions and behavior need testers. |
| Manual ZIP | Unpacked contents match the source. | Windows and other clients not tested. |

**What invocation means.** Temporary home directories contained no personal config or model credentials. Native CLI prompts were sent to a loopback-only dummy model endpoint. We checked whether the request actually contained the skill body, then ended the request without generating an answer. Missing names and removed installations were negative controls. This tests routing, not model quality or a hosted account. The plugin upgrade used a synthetic 0.1.0 manifest and the preview manifests in the same local catalog. The test compared cached skill files against the source.

**Independent evaluation.** A separate pair of coding workers exercised the demo using explicit instructions. See `docs/evaluation.md` in the source repository for the trial results and scope. A successful copy never guarantees a host will activate the skill automatically.

**Contribute a reproducible result.** Include client and OS version, install route, exact invocation, observed result, update and removal results, and limitations. Use synthetic inputs and omit private paths, logs and credentials. Re-test after client or packaging changes.
