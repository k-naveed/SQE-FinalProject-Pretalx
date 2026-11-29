#!/usr/bin/env bash
# Capture comparable Lighthouse HTML reports for the speaker and organiser flows.
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:8000}"
OUTPUT="reports/lighthouse/after"
ORG_BASE_URL="${BASE_URL/127.0.0.1/localhost}"
mkdir -p "$OUTPUT"

CHROME_PATH="$(node -e "console.log(require('@playwright/test').chromium.executablePath())")"
COMMON_ARGS=(--chrome-path="$CHROME_PATH" --chrome-flags="--headless --no-sandbox --disable-dev-shm-usage" --output=html --quiet)

npx --yes lighthouse@13.5.0 "$BASE_URL/sqe-conf/submit/" "${COMMON_ARGS[@]}" --output-path="$OUTPUT/speaker-after.html"

COOKIE="$(node scripts/get_organiser_session.mjs)"
test -n "$COOKIE"
echo "::add-mask::$COOKIE"

npx --yes lighthouse@13.5.0 "$ORG_BASE_URL/orga/event/sqe-conf/submissions/" \
  --extra-headers="{\"Cookie\":\"pretalx_session=$COOKIE\"}" \
  "${COMMON_ARGS[@]}" \
  --output-path="$OUTPUT/organiser-after.html"
