@echo off
taskkill /f /im node.exe >nul 2>&1
echo LTX Studio ferme.
timeout /t 2 /nobreak >nul
