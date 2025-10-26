@echo off
echo ================================================
echo  Iniciando Ace Ride - Red Social de Motociclistas
echo ================================================
echo.

cd /d "%~dp0"

REM Detener procesos de Node que puedan estar corriendo
echo Deteniendo procesos anteriores...
FOR /F "tokens=5" %%a IN ('netstat -aon ^| findstr :8081') DO taskkill /F /PID %%a 2>nul
FOR /F "tokens=5" %%a IN ('netstat -aon ^| findstr :8082') DO taskkill /F /PID %%a 2>nul

timeout /t 2 /nobreak >nul

echo Iniciando servidor...
echo.

npx expo start --clear --port 8082
