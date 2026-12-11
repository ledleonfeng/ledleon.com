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
$client = [System.Net.Http.HttpClient]::new()
$client.DefaultRequestHeaders.Add('User-Agent', $ua)
$content = [System.Net.Http.StringContent]::new($body, [System.Text.Encoding]::UTF8, 'application/json; charset=utf-8')
$resp = $client.PostAsync('https://api.indexnow.org/indexnow', $content).Result
Write-Host "indexnow status: $([int]$resp.StatusCode) $($resp.ReasonPhrase)"
