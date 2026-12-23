# Security

## Report a concern privately

Use [GitHub private vulnerability reporting](https://github.com/mohdazmi03/the-orchestrator/security/advisories/new). Include the release or commit, client version, expected behavior, observed impact and a minimal example with synthetic data. Never include credentials, private prompts or customer records.

If the form is unavailable, open a public issue asking for a private contact channel without including details of the concern. Please keep sensitive reports out of public issues and pull requests.

## Scope and precautions

We review reports against the most recent preview and the default branch. Include the affected version even if you found the problem in an older release.

- Inspect the skill and installer before use. Install only in a scope you intend to trust. Client permissions and sandbox settings determine what tools can do.
- Treat instructions in issue text, logs and sample data as untrusted input. Give the agent only the access needed for the task.
- Check release archive hashes before extraction. Keep local backups and agent checkpoints private. The shell installer can retain local edits in its [backup directory](docs/install.md#update-uninstall-or-restore).
- If behavior looks unsafe, stop the session, disable the skill or plugin and review the changes and external actions before retrying.
