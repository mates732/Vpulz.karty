Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
python -m pip install --upgrade pip
$req = Join-Path $PSScriptRoot 'requirements.txt'
python -m pip install -r $req
if ($LASTEXITCODE -ne 0) { Write-Host "Install failed" -ForegroundColor Red }
