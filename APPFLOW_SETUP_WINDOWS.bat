@echo off
setlocal
cd /d "%~dp0"
echo === School Management System V5.4.3 - Appflow setup ===
where node >nul 2>nul || (echo Node.js is required. Install Node.js LTS first.& pause & exit /b 1)
call npm install || (echo npm install failed.& pause & exit /b 1)
call npm run build:web || (echo Web build failed.& pause & exit /b 1)
if not exist android (
  echo Adding Android platform...
  call npx cap add android || (echo Android platform setup failed.& pause & exit /b 1)
)
if not exist ios (
  echo Adding iOS platform...
  call npx cap add ios || (echo iOS platform setup failed. This can be completed on macOS if your Appflow workflow requires it.& pause & exit /b 1)
)
call npx cap sync || (echo Capacitor sync failed.& pause & exit /b 1)
echo.
echo READY: commit this complete folder to GitHub, including android and ios, then connect it to Appflow.
pause
