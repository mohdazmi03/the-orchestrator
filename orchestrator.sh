#!/bin/sh
set -eu
root=$(CDPATH='' cd -P "$(dirname "$0")" && pwd)
case ${1:-help} in
  install|update|remove)
    [ "$#" -eq 2 ] || { echo "Choose one host or skills directory" >&2; exit 2; }
    case $2 in
      codex|cursor|copilot|gemini|opencode|cline|windsurf|universal) parent=${HOME:?}/.agents/skills ;;
      claude|claude-code) parent=${HOME:?}/.claude/skills ;;
      /*|./*|../*) parent=$2 ;;
      *) echo "Unknown host. For a directory use ./path or an absolute path." >&2; exit 2 ;;
    esac
    dest=$parent/the-orchestrator
    src=$root/skills/the-orchestrator
    if [ "$1" = install ]; then
      if [ -e "$dest" ] || [ -L "$dest" ]; then
        echo "Refusing to overwrite $dest" >&2
        exit 1
      fi
      mkdir -p "$parent"
    elif [ -L "$dest" ] || ! grep -qxF "Managed by orchestrator.sh" "$dest/.orchestrator-install" 2>/dev/null; then
      echo "Only shell-managed, non-linked copies can be moved. Check $dest" >&2
      exit 1
    fi

    # Stage beside the target so the final move stays on one filesystem.
    stage=$(mktemp -d "$parent/.orchestrator.XXXXXXXX")
    backup=
    cleanup() {
      if [ -n "$backup" ] && [ -d "$backup/the-orchestrator" ] && [ ! -e "$dest" ] && [ "$1" != remove ]; then
        mv "$backup/the-orchestrator" "$dest"
      fi
      rm -rf "$stage"
    }
    trap 'cleanup "$1"' EXIT
    trap 'exit 1' HUP INT TERM
    if [ "$1" != remove ]; then
      mkdir "$stage/references"
      for file in SKILL.md LICENSE CREDITS.md references/continuity.md references/delegation.md references/verification.md; do
        [ -s "$src/$file" ] || { echo "Incomplete package: $file" >&2; exit 1; }
        cp "$src/$file" "$stage/$file"
      done
      echo 'Managed by orchestrator.sh' > "$stage/.orchestrator-install"
    fi
    if [ "$1" != install ]; then
      backups=${XDG_STATE_HOME:-${HOME:?}/.local/state}/the-orchestrator
      mkdir -p "$backups"
      backup=$(mktemp -d "$backups/backup.XXXXXXXX")
      mv "$dest" "$backup/the-orchestrator"
      echo "Previous copy saved at $backup/the-orchestrator"
      [ "$1" != remove ] || exit 0
    fi
    [ ! -e "$dest" ] && [ ! -L "$dest" ] || exit 1
    mv "$stage" "$dest"
    echo "Installed $dest. Start a fresh agent session to discover it."
    ;;
  demo)
    [ -d "$root/examples" ] || { echo "Demo requires the full source checkout." >&2; exit 1; }
    case ${2:-overlap} in
      overlap)
        echo "Overlap at http://127.0.0.1:48217/ (Ctrl+C to stop)"
        exec python3 -m http.server 48217 --bind 127.0.0.1 --directory "$root/examples/overlap"
        ;;
      toolbar) ;;
      *) echo "Choose overlap or toolbar" >&2; exit 2 ;;
    esac
    dest=$(mktemp -d "${TMPDIR:-/tmp}/export-toolbar.XXXXXXXX")
    cp -R "$root/examples/export-toolbar/." "$dest/"
    echo "Open $dest/index.html"
    echo "Start your agent in $dest and ask:"
    cat "$root/evals/prompt.txt"
    ;;
  check)
    [ -f "$root/scripts/check.mjs" ] || { echo "Browser checks require the full source checkout." >&2; exit 1; }
    exec node "$root/scripts/check.mjs" "${2:-$root/examples/solution}"
    ;;
  *)
    echo 'Usage: ./orchestrator.sh install|update|remove HOST_OR_PATH | demo [overlap|toolbar] | check [TOOLBAR_DIR]'
    echo "Hosts: codex claude universal cursor copilot gemini opencode cline windsurf"
    [ "${1:-help}" = help ]
    ;;
esac
