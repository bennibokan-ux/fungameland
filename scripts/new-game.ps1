# Creates the skeleton of a new game: public/games/<slug>/ and src/data/games/<slug>.json
# Usage: .\scripts\new-game.ps1 -Slug "my-game" -Title "My Game"
param([Parameter(Mandatory)][string]$Slug, [Parameter(Mandatory)][string]$Title)
. "$PSScriptRoot\_env.ps1"
if ($Slug -notmatch '^[a-z0-9-]+$') { Fail "Slug must be lowercase letters, digits and dashes" }
$dir = "public\games\$Slug"; $json = "src\data\games\$Slug.json"
if ((Test-Path $dir) -or (Test-Path $json)) { Fail "Game '$Slug' already exists" }
New-Item -ItemType Directory -Force $dir | Out-Null
$info = [ordered]@{
  title = $Title; description = "TODO short description (about 150 characters)."; about = "TODO longer description."
  howToPlay = @("TODO step 1"); goal = "TODO what to do to win."
  controls = @(@{ key = "TODO"; action = "TODO" }); tags = @("Arcade"); categories = @("arcade"); date = (Get-Date -Format "yyyy-MM-dd"); aspect = "4 / 3"
}
$info | ConvertTo-Json -Depth 5 | Set-Content $json -Encoding utf8
Write-Host "Created $dir (put play.html + cover.svg there) and $json (fill in the texts)." -ForegroundColor Green
