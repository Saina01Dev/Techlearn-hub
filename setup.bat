@echo off
REM TechLearn Hub - Project Setup Script for Windows
REM Creates full folder structure for the application

echo Creating directory structure...

REM Create lib directories
mkdir lib >nul 2>&1
mkdir models >nul 2>&1
mkdir hooks >nul 2>&1
mkdir utils >nul 2>&1
mkdir types >nul 2>&1
mkdir constants >nul 2>&1

REM Create auth routes
mkdir "app\(auth)\login" >nul 2>&1
mkdir "app\(auth)\signup" >nul 2>&1
mkdir "app\(auth)\forgot-password" >nul 2>&1
mkdir "app\(auth)\reset-password" >nul 2>&1

REM Create main routes
mkdir "app\(main)\courses" >nul 2>&1
mkdir "app\(main)\learn" >nul 2>&1
mkdir "app\(main)\search" >nul 2>&1
mkdir "app\(main)\dashboard" >nul 2>&1
mkdir "app\(main)\admin" >nul 2>&1

REM Create API routes
mkdir "app\api\auth" >nul 2>&1
mkdir "app\api\courses" >nul 2>&1
mkdir "app\api\lessons" >nul 2>&1
mkdir "app\api\videos" >nul 2>&1
mkdir "app\api\search" >nul 2>&1
mkdir "app\api\user" >nul 2>&1

REM Create components
mkdir "components\navbar" >nul 2>&1
mkdir "components\hero" >nul 2>&1
mkdir "components\course" >nul 2>&1
mkdir "components\lesson" >nul 2>&1
mkdir "components\video" >nul 2>&1
mkdir "components\auth" >nul 2>&1
mkdir "components\dashboard" >nul 2>&1
mkdir "components\common" >nul 2>&1
mkdir "components\ui" >nul 2>&1

echo.
echo ✅ All directories created successfully!
echo.
echo Next steps:
echo 1. Create .env.local file with MongoDB connection string
echo 2. Run: npm install
echo 3. Run: npm run dev
echo.
pause
