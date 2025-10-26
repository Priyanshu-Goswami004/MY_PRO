# ChainGuardian AI - Start All Services

Write-Host "🚀 Starting ChainGuardian AI System..." -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""

# Start Blockchain
Write-Host "📦 Starting Blockchain..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\Users\ACER\Downloads\MY_PRO\blockchain; npx hardhat node"
Start-Sleep -Seconds 5

# Start Backend
Write-Host "⚙️  Starting Backend API..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\Users\ACER\Downloads\MY_PRO\backend; .\venv\Scripts\Activate.ps1; uvicorn app.main:app --reload"
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "🎨 Starting Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\Users\ACER\Downloads\MY_PRO\frontend; npm start"

Write-Host ""
Write-Host "=======================================" -ForegroundColor Green
Write-Host "✅ All Services Started!" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Access Points:" -ForegroundColor Cyan
Write-Host "   Blockchain: http://localhost:8545"
Write-Host "   Backend:    http://localhost:8000"
Write-Host "   Frontend:   http://localhost:3000"
Write-Host ""
Write-Host "Press Ctrl+C in each terminal to stop services" -ForegroundColor Yellow