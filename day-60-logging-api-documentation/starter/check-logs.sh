#!/usr/bin/env bash
# Run this against a saved log file: ./starter/check-logs.sh app.log
set -euo pipefail
LOG_FILE="${1:-}"
if [[ -z "$LOG_FILE" || ! -f "$LOG_FILE" ]]; then
  echo "Usage: ./starter/check-logs.sh <log-file>" >&2
  exit 2
fi
if grep -E '0912345678|day60-demo-key|Bearer[[:space:]]+demo-secret-token' "$LOG_FILE"; then
  echo "FAIL: an unredacted test secret or phone number was found." >&2
  exit 1
fi
echo "PASS: no test phone number, API key or bearer token found in $LOG_FILE"
