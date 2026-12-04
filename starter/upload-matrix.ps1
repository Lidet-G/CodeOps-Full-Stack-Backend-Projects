$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Net.Http
$ErrorActionPreference='Stop';$base=if($env:BASE_URL){$env:BASE_URL}else{'http://localhost:3000/api/v1'}
$login=Invoke-RestMethod -Method Post -Uri "$base/auth/login" -ContentType 'application/json' -Body (@{email='staff@example.et';password='StudentPass!62'}|ConvertTo-Json);$token=$login.accessToken
function Upload($path,$file,$type,$expected){$client=[System.Net.Http.HttpClient]::new();$content=[System.Net.Http.MultipartFormDataContent]::new();$bytes=[IO.File]::ReadAllBytes((Join-Path $PSScriptRoot "fixtures\$file"));$part=[System.Net.Http.ByteArrayContent]::new($bytes);$part.Headers.ContentType=[System.Net.Http.Headers.MediaTypeHeaderValue]::Parse($type);$content.Add($part,'image',$file);$client.DefaultRequestHeaders.Authorization=[System.Net.Http.Headers.AuthenticationHeaderValue]::new('Bearer',$token);$response=$client.PostAsync("$base/$path",$content).GetAwaiter().GetResult();$code=[int]$response.StatusCode;$response.Dispose();$client.Dispose();if($code -ne $expected){throw "$file expected $expected but received $code"};Write-Host "PASS $file -> $code"}
function UploadJson($path,$file,$type){$client=[System.Net.Http.HttpClient]::new();$content=[System.Net.Http.MultipartFormDataContent]::new();$bytes=[IO.File]::ReadAllBytes((Join-Path $PSScriptRoot "fixtures\$file"));$part=[System.Net.Http.ByteArrayContent]::new($bytes);$part.Headers.ContentType=[System.Net.Http.Headers.MediaTypeHeaderValue]::Parse($type);$content.Add($part,'image',$file);$client.DefaultRequestHeaders.Authorization=[System.Net.Http.Headers.AuthenticationHeaderValue]::new('Bearer',$token);$response=$client.PostAsync("$base/$path",$content).GetAwaiter().GetResult();$code=[int]$response.StatusCode;$body=$response.Content.ReadAsStringAsync().GetAwaiter().GetResult();$client.Dispose();if($code -ne 201){throw "Expected 201, received $code : $body"};return ($body|ConvertFrom-Json)}
Write-Host '[Day 64] Real image upload, size cap and content signatures'
Upload 'restaurants/1/image' 'tiny.jpg' 'image/jpeg' 201
Upload 'dishes/7/image' 'tiny.png' 'image/png' 201
Upload 'restaurants/1/image' 'large.jpg' 'image/jpeg' 413
Upload 'restaurants/1/image' 'renamed-php.jpg' 'image/jpeg' 422
Upload 'dishes/7/image' 'renamed-pdf.jpg' 'image/jpeg' 422
Write-Host '[Day 64] Replacement removes the previous image pair'
$first=UploadJson 'restaurants/1/image' 'tiny.jpg' 'image/jpeg';$second=UploadJson 'restaurants/1/image' 'tiny.png' 'image/png'
$oldMain=Join-Path (Get-Location) (Join-Path 'uploads' $first.key);$oldThumb=Join-Path (Get-Location) (Join-Path 'uploads' $first.thumbnailKey)
$newMain=Join-Path (Get-Location) (Join-Path 'uploads' $second.key);$newThumb=Join-Path (Get-Location) (Join-Path 'uploads' $second.thumbnailKey)
if((Test-Path $oldMain) -or (Test-Path $oldThumb)){throw 'Previous image pair was not removed'};if(-not(Test-Path $newMain) -or -not(Test-Path $newThumb)){throw 'New image pair is incomplete'}
if($second.mimeType -ne 'image/webp' -or $second.width -gt 1200 -or $second.height -gt 800 -or $second.thumbnailWidth -ne 320 -or $second.thumbnailHeight -ne 240){throw 'Unexpected WebP variant dimensions'}
Write-Host 'PASS old pair deleted, new WebP and thumbnail remain'
if(Get-Command exiftool -ErrorAction SilentlyContinue){$gps=& exiftool -GPS:all -s -s -s $newMain;if($gps){throw 'GPS metadata remained in stored WebP'};Write-Host 'PASS exiftool found no GPS metadata'}
Write-Host 'DAY 64 UPLOAD MATRIX PASSED'
