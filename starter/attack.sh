#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${BASE_URL:-http://localhost:3000/api/v1}"
ORIGIN="${CORS_TEST_ORIGIN:-http://localhost:3000}"
fail(){ echo "FAIL: $1"; exit 1; }
# 1 X-Powered-By must be absent.
H=$(curl -sSI "$BASE_URL/health"); ! grep -qi '^X-Powered-By:' <<<"$H" || fail 'X-Powered-By leaked'; echo '1 PASS helmet hides X-Powered-By'
# 2 HSTS must be present.
grep -qi '^Strict-Transport-Security:' <<<"$H" || fail 'HSTS missing'; echo '2 PASS HSTS header'
# 3 Allowed CORS origin receives explicit allow-origin.
C=$(curl -sSI -H "Origin: $ORIGIN" -H 'Access-Control-Request-Method: GET' -X OPTIONS "$BASE_URL/restaurants"); grep -qi "^Access-Control-Allow-Origin: $ORIGIN" <<<"$C" || fail 'allowed CORS origin not reflected'; echo '3 PASS allowed CORS origin'
# 4 Unlisted origin must not receive allow-origin.
C=$(curl -sSI -H 'Origin: https://attacker.invalid' -H 'Access-Control-Request-Method: GET' -X OPTIONS "$BASE_URL/restaurants"); ! grep -qi '^Access-Control-Allow-Origin:' <<<"$C" || fail 'unlisted origin allowed'; echo '4 PASS unlisted CORS origin denied'
# 5 and 6 strict auth throttle: five invalid attempts then a 429.
for n in 1 2 3 4 5; do curl -sS -o /dev/null -w '%{http_code}\n' -H 'Content-Type: application/json' -d '{"email":"no-user@example.et","password":"wrong"}' "$BASE_URL/auth/login" | grep -q '^401$' || fail 'unexpected login status'; done
R=$(curl -sS -D - -o /dev/null -H 'Content-Type: application/json' -d '{"email":"no-user@example.et","password":"wrong"}' "$BASE_URL/auth/login"); grep -q '429' <<<"$R" || fail 'auth throttle did not return 429'; grep -qi '^Retry-After:' <<<"$R" || fail 'Retry-After missing'; grep -qi '^X-Request-Id:' <<<"$R" || fail 'request id missing'; echo '5 PASS auth rate limit 429'; echo '6 PASS Retry-After and request id headers'
# 7 registration mass assignment is rejected.
R=$(curl -sS -o /dev/null -w '%{http_code}' -H 'Content-Type: application/json' -d '{"email":"role-attack@example.et","password":"StudentPass!62","roles":["admin"]}' "$BASE_URL/auth/register"); [[ "$R" == 400 ]] || fail 'roles mass assignment accepted'; echo '7 PASS role mass assignment rejected'
# 8 oversized JSON is rejected before controller execution.
R=$(node -e "process.stdout.write(JSON.stringify({email:'large@example.et',password:'x'.repeat(1100000)}))" | curl -sS -o /dev/null -w '%{http_code}' -H 'Content-Type: application/json' --data-binary @- "$BASE_URL/auth/register"); [[ "$R" == 413 ]] || fail "oversized body returned $R"; echo '8 PASS 1 MB body limit'
# 9 DTO whitelist rejects unexpected create fields.
R=$(curl -sS -o /dev/null -w '%{http_code}' -H 'Content-Type: application/json' -d '{"email":"dto-attack@example.et","password":"StudentPass!62","isAdmin":true}' "$BASE_URL/auth/register"); [[ "$R" == 400 ]] || fail 'unexpected field accepted'; echo '9 PASS unexpected fields rejected'
# 10 A protected-route auth error must not disclose a stack trace.
E=$(curl -sS -H 'Authorization: Bearer not-a-valid-token' "$BASE_URL/orders"); ! grep -qi 'stack trace\|node_modules\|\.ts:' <<<"$E" || fail 'stack trace or internal path leaked'; echo '10 PASS safe error response has no stack trace'
echo 'DAY 63 TEN ATTACKS PASSED'
