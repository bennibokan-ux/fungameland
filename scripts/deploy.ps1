# Build the site, commit + push to GitHub, and publish to Cloudflare Pages.
# Usage: .\scripts\deploy.ps1 ["commit message"]   (-SkipGit to only publish)
param([string]$Message = "Update site", [switch]$SkipGit)
. "$PSScriptRoot\_env.ps1"

npm run build
if ($LASTEXITCODE -ne 0) { Fail "Build failed" }

if (-not $SkipGit) {
  git add -A
  git diff --cached --quiet
  if ($LASTEXITCODE -ne 0) { git commit -m $Message | Out-Null }
  git push origin main
  if ($LASTEXITCODE -ne 0) { Fail "git push failed" }
}

npx --yes wrangler pages deploy dist --project-name $ProjectName --branch main --commit-dirty=true
if ($LASTEXITCODE -ne 0) { Fail "Cloudflare deploy failed" }
Write-Host "Published: https://$Domain" -ForegroundColor Green
