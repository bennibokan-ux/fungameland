# One-time setup: logs in to GitHub + Cloudflare (browser click only), creates the repo,
# creates the Cloudflare Pages project and attaches the domain. Safe to re-run.
. "$PSScriptRoot\_env.ps1"

# 1) GitHub login (device code; no password is typed into this script)
gh auth status 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Logging in to GitHub: a code will appear, enter it in the browser and press Authorize." -ForegroundColor Cyan
  gh auth login --hostname github.com --git-protocol https --web
  if ($LASTEXITCODE -ne 0) { Fail "GitHub login failed" }
}
gh auth setup-git | Out-Null

# 2) Cloudflare login (OAuth in the browser; token is stored locally by wrangler)
npx --yes wrangler whoami 2>&1 | Out-String | Tee-Object -Variable who | Out-Null
if ($who -notmatch "You are logged in") {
  Write-Host "Logging in to Cloudflare: click Allow in the browser." -ForegroundColor Cyan
  npx --yes wrangler login
  if ($LASTEXITCODE -ne 0) { Fail "Cloudflare login failed" }
}

# 3) Git repo + GitHub repo
if (-not (Test-Path ".git")) { git init -b main | Out-Null }
git config user.name  2>$null | Out-Null; if ($LASTEXITCODE -ne 0 -or -not (git config user.name))  { git config user.name  (gh api user --jq .login) }
if (-not (git config user.email)) { git config user.email ((gh api user --jq .id) + "+" + (gh api user --jq .login) + "@users.noreply.github.com") }
git add -A; git commit -m "Initial commit: Fun Game Land" 2>$null | Out-Null
$login = gh api user --jq .login
gh repo view "$login/$ProjectName" 2>$null | Out-Null
if ($LASTEXITCODE -ne 0) {
  gh repo create "$ProjectName" --public --source . --remote origin --push
  if ($LASTEXITCODE -ne 0) { Fail "Could not create the GitHub repo" }
} else {
  if (-not (git remote)) { git remote add origin "https://github.com/$login/$ProjectName.git" }
  git push -u origin main
}

# 4) Cloudflare Pages project (direct upload) + first deploy
npx --yes wrangler pages project create $ProjectName --production-branch main 2>&1 | Out-Host
& "$PSScriptRoot\deploy.ps1" -SkipGit

# 5) Attach custom domain via the Cloudflare API, using wrangler's OAuth token
$cfg = Join-Path $env:APPDATA "xdg.config\.wrangler\config\default.toml"
if (-not (Test-Path $cfg)) { $cfg = Join-Path $env:USERPROFILE ".wrangler\config\default.toml" }
$token = $null
if (Test-Path $cfg) { $m = Select-String -Path $cfg -Pattern '^oauth_token\s*=\s*"(.+)"' | Select-Object -First 1; if ($m) { $token = $m.Matches[0].Groups[1].Value } }
if ($token) {
  $h = @{ Authorization = "Bearer $token" }
  try {
    $acc = (Invoke-RestMethod -Uri "https://api.cloudflare.com/client/v4/accounts" -Headers $h).result[0].id
    foreach ($d in @($Domain, "www.$Domain")) {
      try {
        Invoke-RestMethod -Method Post -Uri "https://api.cloudflare.com/client/v4/accounts/$acc/pages/projects/$ProjectName/domains" -Headers $h -ContentType "application/json" -Body (@{ name = $d } | ConvertTo-Json) | Out-Null
        Write-Host "Domain attached: $d" -ForegroundColor Green
      } catch { Write-Host "Could not attach $d automatically: $($_.Exception.Message)" -ForegroundColor Yellow }
    }
  } catch { Write-Host "Cloudflare API call failed: $($_.Exception.Message)" -ForegroundColor Yellow }
} else {
  Write-Host "Add the custom domain in the Cloudflare dashboard: Workers & Pages > $ProjectName > Custom domains." -ForegroundColor Yellow
}
Write-Host "Setup finished." -ForegroundColor Green
