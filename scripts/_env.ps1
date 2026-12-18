# Shared helpers: refresh PATH (fresh installs) and move to project root.
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
$ProjectName = "fungameland"
$Domain = "bennybossgames.com"
function Fail($msg) { Write-Host "ERROR: $msg" -ForegroundColor Red; exit 1 }
