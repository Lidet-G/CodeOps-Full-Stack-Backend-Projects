param(
  [Parameter(Mandatory = $true)]
  [string]$LogFile
)

if (-not (Test-Path $LogFile)) {
  Write-Error "Log file not found: $LogFile"
  exit 2
}

$content = Get-Content $LogFile -Raw
$secrets = @('0912345678', 'day60-demo-key', 'Bearer demo-secret-token')
$found = @($secrets | Where-Object { $content.Contains($_) })
if ($found.Count -gt 0) {
  Write-Host "FAIL: unredacted test values found: $($found -join ', ')" -ForegroundColor Red
  exit 1
}
Write-Host "PASS: no test phone number, API key or bearer token found." -ForegroundColor Green
