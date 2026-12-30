#!/bin/sh
# [QUICK=1] tools/build-site.sh <ngrx/platform checkout> <output folder>
# QUICK=1 builds the website only: the packages and the API data must exist
# from an earlier full build.
# The checkout must be at UPSTREAM_COMMIT, installed, and on a case-sensitive
# disk (signalState and SignalState are two different pages).
set -eu
here=$(cd "$(dirname "$0")/.." && pwd)
platform=$(cd "$1" && pwd)
out=$2

touch "$platform/.case-a"
if [ -e "$platform/.CASE-A" ]; then
  rm "$platform/.case-a"
  echo "The checkout is on a disk that does not tell signalState from SignalState." >&2
  exit 1
fi
rm "$platform/.case-a"

rsync -a --delete --exclude '/src/app/reference/*/' --exclude '/src/app/reference/*.json' \
  --exclude '/src/app/examples/**/*.txt' "$here/projects/www/" "$platform/projects/www/"
cd "$platform"
CI=1 NX_DAEMON=false NX_NO_CLOUD=true NODE_OPTIONS=--max-old-space-size=8192 \
  pnpm nx build www --parallel=4 ${QUICK:+--exclude-task-dependencies}
node "$here/tools/finish-site.mjs" "$platform" "$out"
