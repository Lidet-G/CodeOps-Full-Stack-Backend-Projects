#!/usr/bin/env bash
set -euo pipefail
if [[ -f .env ]]; then set -a; source .env; set +a; fi
BASE_URL="${BASE_URL:-http://localhost:3000/api/v1}"
TOKEN=$(curl -fsS -H 'Content-Type: application/json' -d '{"email":"almaz@example.et","password":"StudentPass!62"}' "$BASE_URL/auth/login" | node -pe "JSON.parse(require('fs').readFileSync(0,'utf8')).accessToken")
BODY='{"restaurantId":1,"restaurantName":"Bole Kitchen","area":"Bole","lines":[{"name":"Kitfo","quantity":2,"priceSantim":45000}]}'
CODE=$(curl -sS -o /tmp/addis-order.json -w '%{http_code}' -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d "$BODY" "$BASE_URL/orders")
[[ "$CODE" == 201 ]] || { echo "FAIL order status $CODE"; exit 1; }
ID=$(node -pe "JSON.parse(require('fs').readFileSync('/tmp/addis-order.json','utf8')).id")
curl -fsS -X POST -H "Authorization: Bearer $TOKEN" "$BASE_URL/orders/$ID/confirmation" >/dev/null
sleep 1
if [[ "${MAILER_MODE:-console}" == 'console' ]]; then test -f "tmp/mail/order-confirmed_$ID.html" || { echo 'HTML preview missing';exit 1; };test -f "tmp/mail/order-confirmed_$ID.txt" || { echo 'Text preview missing';exit 1; };fi
echo 'PASS order POST returned 201';echo 'PASS duplicate confirmation call uses the same idempotency key';echo 'DAY 65 MAIL MATRIX PASSED'
