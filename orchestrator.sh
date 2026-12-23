#!/bin/sh
set -eu
root=$(CDPATH='' cd -P "$(dirname "$0")" && pwd)
case ${1:-help} in
  install)
    case ${2:?Choose codex, claude or a skills directory} in
      codex) parent=${HOME:?}/.agents/skills ;;
      claude) parent=${HOME:?}/.claude/skills ;;
      *) parent=$2 ;;
    esac
    case "$parent" in -*) parent=./$parent ;; esac
    dest=$parent/the-orchestrator
    mkdir -p "$parent"
    mkdir "$dest" || { echo "Refusing to overwrite $dest" >&2; exit 1; }
    cp -R "$root/skills/the-orchestrator/." "$dest/"
    echo "Installed $dest. Start a fresh agent session to discover it."
    ;;
  demo)
    dest=$(mktemp -d "${TMPDIR:-/tmp}/export-toolbar.XXXXXXXX")
    cp -R "$root/examples/export-toolbar/." "$dest/"
    echo "Open $dest/index.html"
    echo "Start your agent in $dest and ask:"
    cat "$root/evals/prompt.txt"
    ;;
  check)
    exec node "$root/scripts/check.mjs" "${2:-$root/examples/solution}"
    ;;
  *)
    echo 'Usage: ./orchestrator.sh install codex|claude|SKILLS_DIR | demo | check [APP_DIR]'
    [ "${1:-help}" = help ]
    ;;
esac
