@echo off
REM Softy Crunch - install dependencies, build, then start the dev server.
cd /d "%~dp0"
if not exist logs mkdir logs
echo [env] > logs\env.log
where node >> logs\env.log 2>&1
node -v >> logs\env.log 2>&1
call npm -v >> logs\env.log 2>&1

echo Installing dependencies...
call npm install > logs\install.log 2>&1
echo INSTALL_EXIT=%ERRORLEVEL% >> logs\install.log

echo Building for production...
call npm run build > logs\build.log 2>&1
echo BUILD_EXIT=%ERRORLEVEL% >> logs\build.log

echo Starting dev server at http://localhost:5173 (keep this window open)
call npm run dev -- --port 5173 --strictPort > logs\dev.log 2>&1
