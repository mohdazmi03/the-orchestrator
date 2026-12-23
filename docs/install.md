# Install The Orchestrator

Choose **one** method. For a first try, use the standalone skill. The native plugin adds a local marketplace entry and a longer command name. Both ship identical instructions. No companion skills, hooks, MCP server, telemetry or Node runtime are required by the skill.

## Fast path

From the checkout or the extracted `orchestrator-tools` folder, run one line in a POSIX shell.

| Target | Command | Destination |
|---|---|---|
| Codex | `sh orchestrator.sh install codex` | `~/.agents/skills/the-orchestrator` |
| Claude Code | `sh orchestrator.sh install claude` | `~/.claude/skills/the-orchestrator` |
| OpenCode, Cursor, GitHub Copilot, Gemini CLI, Cline, Windsurf | `sh orchestrator.sh install universal` | `~/.agents/skills/the-orchestrator` |
| One project | `sh orchestrator.sh install /path/to/project/.agents/skills` | Only the supplied directory |
| Claude Code project | `sh orchestrator.sh install /path/to/project/.claude/skills` | Only the supplied directory |

Use absolute paths or prefix relative directories with `./`. Check local policy before sharing project-specific skills in Git. User-level `codex`, `opencode`, `cursor`, `copilot`, `gemini`, `cline`, `windsurf` and `universal` point to **one shared copy**. Install once. Removing or updating any one alias affects all clients using it. Check [tested versions and limits](compatibility.md).

Restart the client in the project you want to work on. Select **the-orchestrator** in the skills picker or type a prompt in the agent chat.

- Codex standalone — `$the-orchestrator Explain how this project handles settings. No edits.`
- Claude Code standalone — `/the-orchestrator Explain how this project handles settings. No edits.`
- Other clients — select the skill or request it by name. On OpenCode, `opencode debug skill` can confirm discovery.

For a first real job try “Fix the layout in the shared settings panel. Verify both layouts in the browser, preserve my other edits and keep the change local.” Expect a result, evidence and any checks the host could not run.

### Update, uninstall or restore

Run from the new trusted download and substitute the same target you installed.

```sh
sh orchestrator.sh update codex
sh orchestrator.sh remove codex
```

These are alternative operations. Both move the entire previous folder, including personal edits, into a unique backup under `$XDG_STATE_HOME/the-orchestrator` or `~/.local/state/the-orchestrator`. Update then installs the new files. Local edits stay in the backup until you reconcile them. To restore, move the current copy aside first and move the saved `the-orchestrator` back to its original parent. Restart the client. Backups remain local until you remove them.

The script refuses overwrites and moves only copies carrying its install marker. For older releases, manual installs or linked copies, use the original tool to remove them or move the old copy outside the search path yourself. Confirm the actual location before moving anything.

## Without a shell

Extract `the-orchestrator.zip` into the client's skills directory, or copy the complete `skills/the-orchestrator` directory from source. Look for exactly one `the-orchestrator/SKILL.md`, three sibling references under `references/` and the license and credit files. On Windows use the same relative folders beneath your user profile, for example `%USERPROFILE%\.claude\skills`. Keep a backup outside the search path before replacing or removing a manual copy. Windows has not been exercised here.

## Optional native plugins

Use the **unpacked orchestrator-tools ZIP** in a stable directory. Both catalogs point at the package root. Keep it in place. Avoid registering a working tree with private files because clients can copy the entire source. These are self-hosted local catalogs. There is no official store listing.

### Codex CLI

```sh
codex plugin marketplace add "$PWD" && codex plugin add the-orchestrator@orchestrator-tools
codex plugin list -m orchestrator-tools
```

In a fresh Codex chat use `$the-orchestrator:the-orchestrator Explain this repository without editing it.` The first part is the plugin namespace. The unqualified standalone name did not activate the native plugin in our test.

Update the source folder in place with the new release and run `codex plugin add the-orchestrator@orchestrator-tools` again. For removal use these commands in order.

```sh
codex plugin remove the-orchestrator@orchestrator-tools
codex plugin marketplace remove orchestrator-tools
```

### Claude Code

```sh
claude plugin marketplace add "$PWD" && claude plugin install the-orchestrator@orchestrator-tools
claude plugin details the-orchestrator
```

In a fresh Claude Code session use `/the-orchestrator:the-orchestrator Explain this repository without editing it.` The shorter `/the-orchestrator` also worked in the tested CLI. For one session without registering the marketplace, launch `claude --plugin-dir "$PWD"` from the package directory.

Replace the stable source with the new release and run `claude plugin update the-orchestrator@orchestrator-tools`. For removal use these commands in order.

```sh
claude plugin uninstall the-orchestrator@orchestrator-tools
claude plugin marketplace remove orchestrator-tools
```

### Optional multi-client installer

If you already use [Vercel Labs skills](https://github.com/vercel-labs/skills), run this in a **clean destination project** with a reviewed local source directory. Omit any agents you don't use. This third-party installer requires Node and may download tooling, write a lockfile or manage existing files. Its lifecycle is separate from the shell installer.

```sh
npx skills@1.12.2 add /absolute/path/to/orchestrator-tools --skill the-orchestrator -a codex claude-code cursor github-copilot gemini-cli opencode cline windsurf --copy
```

### Troubleshooting

- **Nothing appears** — check the destination and restart. Check workspace trust, organization policy, disabled skills, conflicting names and client version. Confirm the folder is not nested twice.
- **Wrong copy loads** — remove duplicate installations with their respective managers. For plugin installs check the enabled version and use the namespaced form.
- **A reference is missing** — verify the extracted package and reinstall the whole directory. Never paste private evidence into an issue.
- **No browser or delegation** — the master can still run available checks directly. It must report unverified UI or unavailable independent review explicitly.

[Agent Skills format](https://agentskills.io/specification) · [Codex packaging](https://developers.openai.com/codex/plugins/build) · [Claude Code marketplaces](https://code.claude.com/docs/en/plugin-marketplaces) · [OpenCode skills](https://opencode.ai/docs/skills/) · [Installer mappings](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)
