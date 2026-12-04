$ErrorActionPreference = 'Stop'
$BaseUrl = if ($env:BASE_URL) { $env:BASE_URL } else { 'http://localhost:3000/api/v1' }
$Email = "day61-$([DateTimeOffset]::UtcNow.ToUnixTimeSeconds())@example.et"
$Password = 'StudentPass!61'

Write-Host '[1/6] Register a new user'
Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/register" -ContentType 'application/json' -Body (@{ email = $Email; password = $Password } | ConvertTo-Json) | Out-Null
Write-Host 'PASS register'

Write-Host '[2/6] Login and capture tokens'
$Login = Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/login" -ContentType 'application/json' -Body (@{ email = $Email; password = $Password } | ConvertTo-Json)
$Access = $Login.accessToken
$Refresh = $Login.refreshToken

Write-Host '[3/6] Public restaurants work without a token'
Invoke-RestMethod -Uri "$BaseUrl/restaurants" | Out-Null
Write-Host 'PASS public restaurants'

Write-Host '[4/6] Protected orders reject missing token and accept valid token'
try { Invoke-RestMethod -Uri "$BaseUrl/orders" -ErrorAction Stop | Out-Null; throw 'Expected 401 without token' } catch { if (-not $_.Exception.Response -or [int]$_.Exception.Response.StatusCode -ne 401) { throw } }
Invoke-RestMethod -Uri "$BaseUrl/orders" -Headers @{ Authorization = "Bearer $Access" } | Out-Null
Write-Host 'PASS protected orders'

Write-Host '[5/6] Tampered payload is rejected'
$Parts = $Access.Split('.')
$Payload = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes('{"sub":999,"email":"attacker@example.et","roles":["staff"]}')).TrimEnd('=').Replace('+','-').Replace('/','_')
$Tampered = "$($Parts[0]).$Payload.$($Parts[2])"
try { Invoke-RestMethod -Uri "$BaseUrl/orders" -Headers @{ Authorization = "Bearer $Tampered" } -ErrorAction Stop | Out-Null; throw 'Expected 401 for tampered token' } catch { if (-not $_.Exception.Response -or [int]$_.Exception.Response.StatusCode -ne 401) { throw } }
Write-Host 'PASS tampered token rejected'

Write-Host '[6/6] Refresh rotates the token pair'
$Pair = Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/refresh" -ContentType 'application/json' -Body (@{ refreshToken = $Refresh } | ConvertTo-Json)
Invoke-RestMethod -Uri "$BaseUrl/orders" -Headers @{ Authorization = "Bearer $($Pair.accessToken)" } | Out-Null
try { Invoke-RestMethod -Method Post -Uri "$BaseUrl/auth/refresh" -ContentType 'application/json' -Body (@{ refreshToken = $Refresh } | ConvertTo-Json) -ErrorAction Stop | Out-Null; throw 'Expected old refresh token to be rejected' } catch { if (-not $_.Exception.Response -or [int]$_.Exception.Response.StatusCode -ne 401) { throw } }
Write-Host 'PASS refresh rotation'
Write-Host 'ALL AUTH FLOW CHECKS PASSED'
