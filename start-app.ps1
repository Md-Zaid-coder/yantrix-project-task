# YANTRIX Startup Script - Improved Version
param(
    [switch]$StopOnly,
    [switch]$NoLogs
)

$ErrorActionPreference = "SilentlyContinue"

# Script directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Join-Path $ScriptDir "backend"
$FrontendDir = Join-Path $ScriptDir "frontend"

# Colors for output
function Write-ColorMessage {
    param($Message, $Color = "White")
    Write-Host $Message -ForegroundColor $Color
}

# Cleanup function
function Stop-YantrixServers {
    Write-ColorMessage "🛑 Stopping YANTRIX servers..." "Yellow"
    
    # Stop PowerShell jobs
    Get-Job | Where-Object { $_.Name -like "*Yantrix*" } | Stop-Job -PassThru | Remove-Job -Force
    
    # Kill Node processes
    Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*YANTRIX*" -or $_.CommandLine -like "*server.js*" } | Stop-Process -Force
    
    # Kill Python HTTP server processes
    Get-Process -Name "python" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*http.server*" } | Stop-Process -Force
    
    Write-ColorMessage "✅ Servers stopped" "Green"
}

# If only stopping, do that and exit
if ($StopOnly) {
    Stop-YantrixServers
    exit
}

# Main startup function
function Start-YantrixServers {
    Write-ColorMessage "🚀 Starting YANTRIX Project Management System..." "Cyan"
    Write-Host ""
    
    # Stop any existing servers first
    Stop-YantrixServers
    
    # Verify directories exist
    if (-not (Test-Path $BackendDir)) {
        Write-ColorMessage "❌ Backend directory not found: $BackendDir" "Red"
        exit 1
    }
    
    if (-not (Test-Path $FrontendDir)) {
        Write-ColorMessage "❌ Frontend directory not found: $FrontendDir" "Red"
        exit 1
    }
    
    # Check and install backend dependencies
    Write-ColorMessage "📦 Checking backend dependencies..." "Yellow"
    Set-Location $BackendDir
    
    if (-not (Test-Path "node_modules")) {
        Write-ColorMessage "⬇️ Installing backend dependencies..." "Yellow"
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-ColorMessage "❌ Failed to install backend dependencies" "Red"
            exit 1
        }
    }
    
    # Start backend server
    Write-ColorMessage "🔧 Starting backend server..." "Yellow"
    $BackendJob = Start-Job -Name "YantrixBackend" -ScriptBlock {
        param($BackendPath)
        Set-Location $BackendPath
        node server.js
    } -ArgumentList $BackendDir
    
    # Wait for backend to initialize
    Write-ColorMessage "⏳ Waiting for backend to initialize..." "Yellow"
    Start-Sleep -Seconds 5
    
    # Test backend connection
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
        Write-ColorMessage "❌ Backend server failed to start or is not responding" "Red"
        Write-ColorMessage "🔍 Checking backend job output..." "Yellow"
        Receive-Job $BackendJob | Write-Host
        exit 1
    }
    
    Write-ColorMessage "✅ Backend server is running on http://localhost:3000" "Green"
    
    # Start frontend server
    Write-ColorMessage "🎨 Starting frontend server..." "Yellow"
    Set-Location $FrontendDir
    
    $FrontendJob = Start-Job -Name "YantrixFrontend" -ScriptBlock {
        param($FrontendPath)
        Set-Location $FrontendPath
        python -m http.server 8080
    } -ArgumentList $FrontendDir
    
    # Wait for frontend to initialize
    Start-Sleep -Seconds 3
    
    # Test frontend connection
    $FrontendOnline = $false
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:8080" -UseBasicParsing -TimeoutSec 5
        if ($response.StatusCode -eq 200) {
            $FrontendOnline = $true
        }
    } catch {
        Write-ColorMessage "❌ Frontend server failed to start" "Red"
        exit 1
    }
    
    if ($FrontendOnline) {
        Write-ColorMessage "✅ Frontend server is running on http://localhost:8080" "Green"
    }
    
    Write-Host ""
    Write-ColorMessage "🎉 YANTRIX servers started successfully!" "Green"
    Write-ColorMessage "===========================================" "Green"
    Write-ColorMessage "Backend:  http://localhost:3000" "Cyan"
    Write-ColorMessage "Frontend: http://localhost:8080" "Cyan"
    Write-ColorMessage "Test:     http://localhost:8080/test-connection.html" "Cyan"
    Write-ColorMessage "===========================================" "Green"
    
    # Open browser
    Write-ColorMessage "🌐 Opening application in browser..." "Yellow"
    Start-Process "http://localhost:8080"
    
    Write-Host ""
    Write-ColorMessage "📝 Application is ready! You can now:" "White"
    Write-ColorMessage "   • Sign up for a new account" "Gray"
    Write-ColorMessage "   • Login with existing credentials" "Gray"
    Write-ColorMessage "   • Create and manage projects" "Gray"
    Write-ColorMessage "   • Use real-time chat" "Gray"
    Write-Host ""
    
    if (-not $NoLogs) {
        Write-ColorMessage "📊 Server logs (Press Ctrl+C to stop monitoring):" "Yellow"
        Write-Host ""
        
        # Show live logs from both servers
        while ($true) {
            $BackendOutput = Receive-Job $BackendJob -Keep | Select-Object -Last 5
            $FrontendOutput = Receive-Job $FrontendJob -Keep | Select-Object -Last 5
            
            if ($BackendOutput) {
                Write-ColorMessage "[BACKEND] " "Blue" -NoNewline
                $BackendOutput | ForEach-Object { Write-Host $_ }
            }
            
            if ($FrontendOutput) {
                Write-ColorMessage "[FRONTEND] " "Magenta" -NoNewline  
                $FrontendOutput | ForEach-Object { Write-Host $_ }
            }
            
            Start-Sleep -Seconds 2
        }
    } else {
        Write-ColorMessage "💡 To stop the servers, run: .\start-app.ps1 -StopOnly" "Yellow"
        Write-ColorMessage "💡 To see logs, run without -NoLogs parameter" "Yellow"
    }
}

# Handle Ctrl+C gracefully
Register-EngineEvent -SourceIdentifier PowerShell.Exiting -Action {
    Stop-YantrixServers
}

# Start the application
try {
    Start-YantrixServers
} catch {
    Write-ColorMessage "❌ An error occurred: $($_.Exception.Message)" "Red"
    Stop-YantrixServers
    exit 1
} finally {
    if (-not $NoLogs) {
        Write-ColorMessage "🛑 Shutting down servers..." "Yellow"
        Stop-YantrixServers
    }
}
