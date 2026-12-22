#!/usr/bin/env bash
set -euo pipefail

channel="$1"
destination="$2"
case "$channel" in
  rc) npm ci --ignore-scripts ;;
  latest)
    node .github/scripts/check-stable-release.mjs
    npm ci
    ;;
  *) exit 1 ;;
esac

# Match the RC checkout recipe and normalize generated tar member modes.
umask 077
npm run clean
npm run build
npm test
if [[ "$channel" == latest ]]; then
  npm run prepublishOnly --if-present
  node .github/scripts/check-stable-release.mjs
fi
mkdir "$destination"
npm pack --ignore-scripts --pack-destination "$destination"
