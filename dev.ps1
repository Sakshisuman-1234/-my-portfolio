# Portfolio Startup Script for Windows
Write-Host "Stopping existing servers..." -ForegroundColor Cyan

# Kill processes on port 3000 and 5000
$ports = @(3000, 5000)
foreach ($port in $ports) {
    $procId = (Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue).OwningProcess
    if ($procId) {
        Write-Host "Killing process $procId on port $port"
        Stop-Process -Id $procId -Force
    }
}

Write-Host "Starting Backend and Frontend..." -ForegroundColor Green
npm run dev
