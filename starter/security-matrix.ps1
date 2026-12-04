$ErrorActionPreference='Stop';$base=if($env:BASE_URL){$env:BASE_URL}else{'http://localhost:3000/api/v1'}
Write-Host '[Day 63] Security headers and health'
$health=Invoke-WebRequest -UseBasicParsing -Uri "$base/health";if($health.StatusCode -ne 200){throw 'Health endpoint failed'};if(-not $health.Headers['X-Content-Type-Options']){throw 'Helmet header missing'};Write-Host 'PASS health and Helmet headers'
$origin=if($env:CORS_TEST_ORIGIN){$env:CORS_TEST_ORIGIN}else{'http://localhost:3000'}
$pre=Invoke-WebRequest -UseBasicParsing -Method Options -Uri "$base/restaurants" -Headers @{Origin=$origin;'Access-Control-Request-Method'='GET'};if(-not $pre.Headers['Access-Control-Allow-Origin']){throw 'CORS did not return an allow-origin header'};Write-Host 'PASS configured CORS preflight'
Write-Host '[Day 63] Five failed logins then a throttled sixth'
for($i=1;$i -le 5;$i++){try{Invoke-WebRequest -UseBasicParsing -Method Post -Uri "$base/auth/login" -ContentType 'application/json' -Body (@{email='not-a-user@example.et';password='wrong'}|ConvertTo-Json)|Out-Null;throw 'Expected 401'}catch{if([int]$_.Exception.Response.StatusCode -ne 401){throw}}}
try{Invoke-WebRequest -UseBasicParsing -Method Post -Uri "$base/auth/login" -ContentType 'application/json' -Body (@{email='not-a-user@example.et';password='wrong'}|ConvertTo-Json)|Out-Null;throw 'Expected 429'}catch{if([int]$_.Exception.Response.StatusCode -ne 429){throw};if(-not $_.Exception.Response.Headers['Retry-After']){throw 'Retry-After header missing'}}
Write-Host 'PASS auth throttle returns 429 with Retry-After'
Write-Host 'DAY 63 SECURITY MATRIX PASSED'
