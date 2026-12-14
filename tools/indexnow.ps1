param(
  [string]$Host_ = 'ledleon.com',
  [string]$Key = '507468c27bbe9e5b575a2959789b5404'
)
$ErrorActionPreference = 'Stop'
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0 Safari/537.36'
$sm = (Invoke-WebRequest -Uri "https://$Host_/sitemap-0.xml" -Headers @{ 'User-Agent' = $ua } -UseBasicParsing).Content
$urls = [regex]::Matches($sm, '<loc>([^<]+)</loc>') | ForEach-Object { $_.Groups[1].Value } | Where-Object { $_ -notmatch '/search/' }
Write-Host "submitting $($urls.Count) urls"
$body = @{
  host = $Host_
  key = $Key
  keyLocation = "https://$Host_/$Key.txt"
  urlList = @($urls)
} | ConvertTo-Json -Depth 4 -Compress
$bytes = [System.Text.Encoding]::UTF8.GetBytes($body)
$resp = Invoke-WebRequest -Uri 'https://api.indexnow.org/indexnow' -Method Post -ContentType 'application/json; charset=utf-8' -Body $bytes -Headers @{ 'User-Agent' = $ua } -UseBasicParsing
Write-Host "indexnow status: $([int]$resp.StatusCode) $($resp.ReasonPhrase)"
