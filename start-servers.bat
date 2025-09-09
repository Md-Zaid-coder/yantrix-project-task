@echo off
echo Starting YANTRIX Project Management System...
echo.

echo Starting Backend Server...
cd /d "%~dp0backend"
start "YANTRIX Backend" cmd /k "npm start"

echo Waiting for backend to initialize...
timeout /t 5 /nobreak >nul

echo Starting Frontend Server...
cd /d "%~dp0frontend"
start "YANTRIX Frontend" cmd /k "python -m http.server 8080"

echo.
echo ====================================
echo YANTRIX Servers Started Successfully!
echo ====================================
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8080
echo.
echo Press any key to open the application in browser...
pause >nul

start http://localhost:8080

echo.
echo To stop the servers, close the terminal windows.
echo Press any key to exit this script...
pause >nul
