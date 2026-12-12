#!/bin/sh
set -eu

# Resolve the project directory so this works from any working directory.
project_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$project_dir"

case "${1:-}" in
  up)
    docker compose up -d --force-recreate --wait --wait-timeout 180
    printf '\nSite ready: http://localhost:4321\n'
    ;;
  down)
    docker compose down
    printf '\nSite stopped. Dependencies are kept for the next start.\n'
    ;;
  logs)
    docker compose logs -f web
    ;;
  status)
    docker compose ps -a
    ;;
  *)
    printf 'Usage: %s {up|down|logs|status}\n' "$0" >&2
    exit 1
    ;;
esac
