@echo off
setlocal
cd /d "%~dp0"
title Chikuu Birthday Website

echo Starting the birthday website...
where py >nul 2>nul
if %errorlevel%==0 (
    start "Birthday Website Server" cmd /k "cd /d "%~dp0" && py -3 server.py"
) else (
    start "Birthday Website Server" cmd /k "cd /d "%~dp0" && python server.py"
)

timeout /t 2 /nobreak >nul

start "" "http://127.0.0.1:8000"

if not exist "%~dp0cloudflared.exe" (
    echo.
    echo Downloading the public-link tool (first run only)...
    powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe' -OutFile '%~dp0cloudflared.exe'"
)

if not exist "%~dp0cloudflared.exe" (
    echo.
    echo cloudflared.exe could not be downloaded.
    echo Check your internet connection and run this file again.
    pause
    exit /b 1
)

echo.
echo Creating the temporary public website link...
echo Copy the HTTPS link that appears below and send it to your friend.
echo Keep both command windows open until you stop using the website.
echo.
"%~dp0cloudflared.exe" tunnel --url http://127.0.0.1:8000

pause
