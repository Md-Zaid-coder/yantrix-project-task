# YANTRIX Simple Startup Script
param([switch]$StopOnly)

# Script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Join-Path $ScriptDir "backend"
$FrontendDir = Join-Path $ScriptDir "frontend"

# Cleanup function
function Stop-YantrixServers {
    Write-Host "Stopping YANTRIX servers..." -ForegroundColor Yellow
    
    # Stop PowerShell jobs
    Get-Job | Where-Object { $_.Name -like "*Yantrix*" } | Stop-Job -PassThru | Remove-Job -Force
    
    # Kill Node processes
    Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    
    # Kill Python HTTP server processes
    Get-Process -Name "python" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*http.server*" } | Stop-Process -Force -ErrorAction SilentlyContinue
    
    Write-Host "Servers stopped" -ForegroundColor Green
}

if ($StopOnly) {
    Stop-YantrixServers
    exit
}

# Main function
Write-Host "Starting YANTRIX Project Management System..." -ForegroundColor Cyan
Write-Host ""

# Stop existing servers
Stop-YantrixServers

# Check directories
if (-not (Test-Path $BackendDir)) {
    Write-Host "ERROR: Backend directory not found" -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $FrontendDir)) {
    Write-Host "ERROR: Frontend directory not found" -ForegroundColor Red
    exit 1
}

# Install backend dependencies if needed
Write-Host "Checking backend dependencies..." -ForegroundColor Yellow
Set-Location $BackendDir

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
        exit 1
    }
}

# Start backend server
Write-Host "Starting backend server..." -ForegroundColor Yellow
$BackendJob = Start-Job -Name "YantrixBackend" -ScriptBlock {
    param($BackendPath)
    Set-Location $BackendPath
    node server.js
} -ArgumentList $BackendDir

# Wait for backend
Start-Sleep -Seconds 5

# Test backend
$BackendOnline = $false
for ($i = 0; $i -lt 10; $i++) {
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -TimeoutSec 2
        if ($response.status -eq "OK") {
            $BackendOnline = $true
            break
        }
    } catch {
        Start-Sleep -Seconds 1
    }
}

if (-not $BackendOnline) {
    Write-Host "ERROR: Backend server failed to start" -ForegroundColor Red
    Receive-Job $BackendJob | Write-Host
    exit 1
}

Write-Host "Backend server running at http://localhost:3000" -ForegroundColor Green

# Start frontend server
Write-Host "Starting frontend server..." -ForegroundColor Yellow
Set-Location $FrontendDir

$FrontendJob = Start-Job -Name "YantrixFrontend" -ScriptBlock {
    param($FrontendPath)
    Set-Location $FrontendPath
    python -m http.server 8080
} -ArgumentList $FrontendDir

Start-Sleep -Seconds 3

# Test frontend
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080" -UseBasicParsing -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host "Frontend server running at http://localhost:8080" -ForegroundColor Green
    }
} catch {
    Write-Host "ERROR: Frontend server failed to start" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "YANTRIX STARTED SUCCESSFULLY!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host "Backend:  http://localhost:3000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:8080" -ForegroundColor Cyan
Write-Host "Test:     http://localhost:8080/test-connection.html" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""

# Open browser
Write-Host "Opening browser..." -ForegroundColor Yellow
Start-Process "http://localhost:8080"

Write-Host ""
Write-Host "Application is ready! You can now:" -ForegroundColor White
Write-Host "  * Sign up for a new account" -ForegroundColor Gray
Write-Host "  * Login with existing credentials" -ForegroundColor Gray
Write-Host "  * Create and manage projects" -ForegroundColor Gray
Write-Host "  * Use real-time chat" -ForegroundColor Gray
Write-Host ""
Write-Host "To stop servers: .\start-simple.ps1 -StopOnly" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to exit this script (servers will keep running)"
