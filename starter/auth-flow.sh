#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${BASE_URL:-http://localhost:3000/api/v1}"
EMAIL="day61-$(date +%s)@example.et"
PASSWORD='StudentPass!61'

echo '[1/6] Register a new user'
curl -fsS -X POST "$BASE_URL/auth/register" -H 'Content-Type: application/json' -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}" >/dev/null
echo 'PASS register'

echo '[2/6] Login and capture tokens'
LOGIN=$(curl -fsS -X POST "$BASE_URL/auth/login" -H 'Content-Type: application/json' -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")
ACCESS=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).accessToken))' <<< "$LOGIN")
REFRESH=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).refreshToken))' <<< "$LOGIN")

echo '[3/6] Public restaurants work without a token'
curl -fsS "$BASE_URL/restaurants" >/dev/null
echo 'PASS public restaurants'

echo '[4/6] Protected orders reject missing token and accept valid token'
CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE_URL/orders")
[ "$CODE" = '401' ] || { echo "Expected 401, got $CODE"; exit 1; }
curl -fsS "$BASE_URL/orders" -H "Authorization: Bearer $ACCESS" >/dev/null
echo 'PASS protected orders'

echo '[5/6] Tampered payload is rejected'
TAMPERED=$(node -e 'const t=process.argv[1].split(".");t[1]=Buffer.from(JSON.stringify({sub:999,email:"attacker@example.et",roles:["staff"]})).toString("base64url");console.log(t.join("."))' "$ACCESS")
CODE=$(curl -s -o /dev/null -w '%{http_code}' "$BASE_URL/orders" -H "Authorization: Bearer $TAMPERED")
[ "$CODE" = '401' ] || { echo "Expected tampered token 401, got $CODE"; exit 1; }
echo 'PASS tampered token rejected'

echo '[6/6] Refresh rotates the token pair'
PAIR=$(curl -fsS -X POST "$BASE_URL/auth/refresh" -H 'Content-Type: application/json' -d "{\"refreshToken\":\"$REFRESH\"}")
NEW_ACCESS=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).accessToken))' <<< "$PAIR")
curl -fsS "$BASE_URL/orders" -H "Authorization: Bearer $NEW_ACCESS" >/dev/null
OLD_CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST "$BASE_URL/auth/refresh" -H 'Content-Type: application/json' -d "{\"refreshToken\":\"$REFRESH\"}")
[ "$OLD_CODE" = '401' ] || { echo "Expected old refresh token 401, got $OLD_CODE"; exit 1; }
echo 'PASS refresh rotation'
echo 'ALL AUTH FLOW CHECKS PASSED'
