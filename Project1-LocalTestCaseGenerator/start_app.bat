@echo off
title BLAST - Local Test Generator
cls
echo ========================================================
echo       🚀 B.L.A.S.T. Local Test Case Generator
echo ========================================================
echo.
echo [1/2] Checking Ollama Connection...

curl -s http://localhost:11434/api/tags > nul
if %errorlevel% neq 0 (
    echo ❌ Error: Ollama is NOT running.
    echo    Please start Ollama Desktop first.
    echo.
    pause
    exit
) else (
    echo ✅ Ollama is Online.
)

echo.
echo [2/2] Launching Local Server...
start powershell -ExecutionPolicy Bypass -File "tools/server.ps1"

echo.
echo ⏳ Waiting for server...
timeout /t 3 > nul

echo 🚀 Opening Browser...
start chrome "http://localhost:8080/index.html"

echo.
echo ✅ Deployed. Keep the PowerShell window open!
pause

