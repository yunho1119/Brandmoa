# BrandMoa Project QR Code Auto Generator

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting BrandMoa on port 8081..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan

cd C:\cursor_1\brandmoa

Write-Host "Checking port 8081..." -ForegroundColor Yellow
$processes = Get-NetTCPConnection -LocalPort 8081 -ErrorAction SilentlyContinue
if ($processes) {
    Write-Host "Port 8081 in use - killing process..." -ForegroundColor Red
    $processes | ForEach-Object {
        Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue
    }
    Write-Host "Process killed" -ForegroundColor Green
    Start-Sleep -Seconds 2
}

Write-Host "Starting Expo server on port 8081..." -ForegroundColor Green
Write-Host "QR code will be ready in ~30 seconds..." -ForegroundColor Yellow
Write-Host "Browser: http://localhost:8081" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

Start-Sleep -Seconds 3
Start-Process "http://localhost:8081"

npx expo start --port 8081

Read-Host "Press Enter to exit"
