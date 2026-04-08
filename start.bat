@echo off
cd /d "%~dp0"
start /min cmd /c "npm run dev"
timeout /t 4 /nobreak >nul
start http://localhost:3000
