#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000/api/v1}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BODY_FILE="$(mktemp)"
trap 'rm -f "$BODY_FILE"' EXIT
FAILURES=0

run_case() {
  local number="$1"
  local expected="$2"
  local method="$3"
  local path="$4"
  local file="$5"
  local code

  code="$(curl -sS -o "$BODY_FILE" -w '%{http_code}' \
    -X "$method" "$BASE_URL$path" \
    -H 'Content-Type: application/json' \
    -H 'x-request-id: day58-run-all' \
    --data-binary "@$ROOT_DIR/starter/bad-requests/$file")"

  local message
  message="$(node -e "const fs=require('fs');const x=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));const keys=['statusCode','message','path','timestamp','requestId'];for(const k of keys){if(!(k in x))throw new Error('Missing error field: '+k)}if('stack' in x)throw new Error('Stack trace exposed');console.log(Array.isArray(x.message)?x.message.join('; '):x.message);" "$BODY_FILE")"

  if [[ "$code" == "$expected" ]]; then
    printf '%02d | expected %-3s | got %-3s | PASS | %s\n' "$number" "$expected" "$code" "$message"
  else
    printf '%02d | expected %-3s | got %-3s | FAIL | %s\n' "$number" "$expected" "$code" "$message"
    FAILURES=$((FAILURES + 1))
  fi
}

run_case 1 400 POST /orders 01-invalid-phone.json
run_case 2 400 POST /payments/validate-amount 02-fractional-santim.json
run_case 3 400 POST /payments/validate-amount 03-negative-santim.json
run_case 4 400 POST /orders 04-empty-lines.json
run_case 5 400 POST /orders 05-missing-dish-id.json
run_case 6 400 POST /orders 06-unknown-property.json
run_case 7 400 POST /orders 07-scheduled-without-time.json
run_case 8 400 POST /orders 08-scheduled-in-the-past.json
run_case 9 404 POST /orders 09-restaurant-not-found.json
run_case 10 409 POST /orders 10-restaurant-closed.json
run_case 11 422 POST /orders 11-dish-not-on-menu.json
run_case 12 409 PATCH /orders/3/status 12-invalid-status-transition.json

printf '\nForced TypeError (expected generic 500): '
code="$(curl -sS -o "$BODY_FILE" -w '%{http_code}' "$BASE_URL/orders/boom" -H 'x-request-id: day58-forced-error')"
message="$(node -e "const fs=require('fs');const x=JSON.parse(fs.readFileSync(process.argv[1],'utf8'));const keys=['statusCode','message','path','timestamp','requestId'];for(const k of keys){if(!(k in x))throw new Error('Missing error field: '+k)}if(x.message!=='Internal server error')throw new Error('Unexpected 500 message');if('stack' in x)throw new Error('Stack trace exposed');console.log(x.message);" "$BODY_FILE")"
if [[ "$code" == "500" ]]; then
  printf 'got %-3s | PASS | %s\n' "$code" "$message"
else
  printf 'got %-3s | FAIL | %s\n' "$code" "$message"
  FAILURES=$((FAILURES + 1))
fi

if [[ "$FAILURES" -gt 0 ]]; then
  printf '\n%d check(s) failed. Fix them before submitting.\n' "$FAILURES"
  exit 1
fi
printf '\nAll 12 bad requests and the forced 500 check passed.\n'
