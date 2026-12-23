# Contributing to The Orchestrator

The most useful contribution is a small job that exposes a mistake. A fresh installation report is welcome too.

## Try one task

1. Choose a clean project and follow the [README](README.md#install). Note the client, version, OS and installation method.
2. Give the agent the [first job](docs/first-job.md) or a synthetic example of your own. What did you expect? What did it miss? Could you verify the result and remove the skill?
3. [Open an issue](https://github.com/mohdazmi03/the-orchestrator/issues/new/choose) with the smallest steps that reproduce the outcome. If you measured time to your first result, include where you got stuck. Omit private code, customer data, credentials and raw session logs. Use [private reporting](SECURITY.md) for sensitive problems.

## Propose a change

Fork the project and work on a topic branch. Keep shared behavior in [the skill](skills/the-orchestrator). A client-specific change belongs in its adapter or [install guide](docs/install.md). Include a short failing example or an observable check. Explain which host and version you tested and which checks are still pending.

Run the offline check with Python 3.9+ and a POSIX shell.

```sh
python3 scripts/check.py
```

This validates skill references, catalog paths, notices and installer behavior in a disposable home. It builds the skill, plugin and first-job ZIPs and their SHA-256 checksums in `dist/`. [CI](.github/workflows/check.yml) runs the same check. For UI or demo changes, also run the [browser checks](docs/demo.md#check-the-result) and inspect both viewport sizes.

For a host integration, verify discovery and invocation, upgrade, conflict handling and removal with an isolated profile. [Record the evidence level](docs/compatibility.md). Keep machine paths, secrets, private checkpoints and built packages out of Git.

Open a pull request explaining what a user can now do, how you verified it and any limitations. Credit sources and retain their required notices. Contribute only material you can share under the [MIT license](LICENSE).
