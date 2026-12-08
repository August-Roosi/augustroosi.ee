#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if ! git diff --quiet HEAD --; then
  echo 'Commit tracked changes before deploying so prelive has a reproducible revision.' >&2
  exit 1
fi
revision=$(git rev-parse HEAD)
release="${revision}-$(date -u +%Y%m%dT%H%M%SZ)"
base=/srv/augustroosi-prelive/company
build_dir=$(mktemp -d)
trap 'rm -rf "$build_dir"' EXIT
git archive "$revision" | tar -x -C "$build_dir"
(cd "$build_dir" && npm ci --no-audit --no-fund && npm run build:prelive)
printf '{"environment":"prelive","revision":"%s"}\n' "$revision" > "$build_dir/dist/deployment.json"
ssh -o BatchMode=yes -o ConnectTimeout=10 pisuhand "mkdir -p '$base/releases/$release'"
rsync -az "$build_dir/dist/" "pisuhand:$base/releases/$release/"
ssh -o BatchMode=yes -o ConnectTimeout=10 pisuhand "ln -s 'releases/$release' '$base/.current-$release' && mv -Tf '$base/.current-$release' '$base/current' && tailscale serve --bg --yes --https=8443 '$base/current'"
printf '\nPrelive: https://pisuhand.tail92e670.ts.net:8443\nReviewed revision: %s\n' "$revision"
