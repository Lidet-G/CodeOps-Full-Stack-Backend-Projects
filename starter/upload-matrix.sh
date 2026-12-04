#!/usr/bin/env bash
set -euo pipefail
BASE_URL="${BASE_URL:-http://localhost:3000/api/v1}"
TOKEN=$(curl -fsS -H 'Content-Type: application/json' -d '{"email":"restaurant@example.et","password":"StudentPass!62"}' "$BASE_URL/auth/login" | node -pe "JSON.parse(require('fs').readFileSync(0,'utf8')).accessToken")
check(){ local expected="$1";shift;local actual;actual=$(curl -sS -o /tmp/addis-upload-response.json -w '%{http_code}' -H "Authorization: Bearer $TOKEN" "$@");[[ "$actual" == "$expected" ]]||{ echo "FAIL expected $expected got $actual";cat /tmp/addis-upload-response.json;exit 1;};echo "PASS HTTP $actual"; }
check 201 -F "image=@starter/fixtures/tiny.jpg;type=image/jpeg" "$BASE_URL/restaurants/1/image"
check 201 -F "image=@starter/fixtures/tiny.png;type=image/png" "$BASE_URL/dishes/7/image"
check 413 -F "image=@starter/fixtures/large.jpg;type=image/jpeg" "$BASE_URL/restaurants/1/image"
check 422 -F "image=@starter/fixtures/renamed-php.jpg;type=image/jpeg" "$BASE_URL/restaurants/1/image"
check 422 -F "image=@starter/fixtures/renamed-pdf.jpg;type=image/jpeg" "$BASE_URL/dishes/7/image"
echo 'DAY 64 UPLOAD MATRIX PASSED'
