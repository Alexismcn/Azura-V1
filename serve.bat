@echo off
REM AZURA Brussels - Local Server Script for Windows
REM Launches the site locally for testing before deployment

echo.
echo 🎵 Lancement du serveur AZURA Brussels...
echo.
echo 📍 Ouvrez votre navigateur et allez à:
echo 👉 http://localhost:8000
echo.
echo Pour arrêter le serveur: Appuyez sur Ctrl+C
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python n'est pas installé.
    echo Téléchargez Python depuis https://python.org
    pause
    exit /b 1
)

REM Launch local server
python -m http.server 8000
