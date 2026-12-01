@echo off
cd /d "%~dp0"
if not exist logs mkdir logs
call npm run build > logs\build.log 2>&1
echo BUILD_EXIT=%ERRORLEVEL% >> logs\build.log
