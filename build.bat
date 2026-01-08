@echo off
echo ========================================
echo Stand Strong - Build Script for Windows
echo ========================================
echo.

REM Clean previous builds
echo Cleaning previous builds...
if exist dist-chrome rmdir /s /q dist-chrome
if exist dist-firefox rmdir /s /q dist-firefox
echo.

REM ========================================
REM Build Chrome version
REM ========================================
echo Building Chrome version...
mkdir dist-chrome

REM Copy manifest
copy manifest-chromium.json dist-chrome\manifest.json >nul

REM Copy background.js
copy background.js dist-chrome\background.js >nul

REM Copy folders
xcopy /E /I /Y /Q content dist-chrome\content >nul
xcopy /E /I /Y /Q data dist-chrome\data >nul
xcopy /E /I /Y /Q ui dist-chrome\ui >nul
xcopy /E /I /Y /Q utils dist-chrome\utils >nul

REM Copy icons if they exist
echo Copying icons...
if exist icons\ (
    if not exist dist-chrome\icons mkdir dist-chrome\icons
    copy /Y icons\*.* dist-chrome\icons\ >nul 2>&1
    if errorlevel 1 (
        echo   [WARNING] Failed to copy icons
    ) else (
        echo   [OK] Icons copied
    )
) else (
    echo   [SKIP] No icons folder found
)

REM Copy assets if they exist
echo Copying assets...
if exist assets\ (
    if not exist dist-chrome\assets mkdir dist-chrome\assets
    copy /Y assets\*.* dist-chrome\assets\ >nul 2>&1
    if errorlevel 1 (
        echo   [WARNING] Failed to copy assets
    ) else (
        echo   [OK] Assets copied (logo, cross, etc.)
    )
) else (
    echo   [SKIP] No assets folder found
)

echo   Chrome version built successfully!
echo.

REM ========================================
REM Build Firefox version
REM ========================================
echo Building Firefox version...
mkdir dist-firefox

REM Copy manifest
copy manifest-firefox.json dist-firefox\manifest.json >nul

REM Copy background.js
copy background.js dist-firefox\background.js >nul

REM Copy folders
xcopy /E /I /Y /Q content dist-firefox\content >nul
xcopy /E /I /Y /Q data dist-firefox\data >nul
xcopy /E /I /Y /Q ui dist-firefox\ui >nul
xcopy /E /I /Y /Q utils dist-firefox\utils >nul

REM Copy icons if they exist
echo Copying icons...
if exist icons\ (
    if not exist dist-firefox\icons mkdir dist-firefox\icons
    copy /Y icons\*.* dist-firefox\icons\ >nul 2>&1
    if errorlevel 1 (
        echo   [WARNING] Failed to copy icons
    ) else (
        echo   [OK] Icons copied
    )
) else (
    echo   [SKIP] No icons folder found
)

REM Copy assets if they exist
echo Copying assets...
if exist assets\ (
    if not exist dist-firefox\assets mkdir dist-firefox\assets
    copy /Y assets\*.* dist-firefox\assets\ >nul 2>&1
    if errorlevel 1 (
        echo   [WARNING] Failed to copy assets
    ) else (
        echo   [OK] Assets copied (logo, cross, etc.)
    )
) else (
    echo   [SKIP] No assets folder found
)

echo   Firefox version built successfully!
echo.

REM ========================================
REM Verify the builds
REM ========================================
echo Verifying builds...
echo.

if exist dist-chrome\manifest.json (
    echo [OK] Chrome manifest exists
) else (
    echo [ERROR] Chrome manifest missing!
)

if exist dist-chrome\background.js (
    echo [OK] Chrome background.js exists
) else (
    echo [ERROR] Chrome background.js missing!
)

if exist dist-firefox\manifest.json (
    echo [OK] Firefox manifest exists
) else (
    echo [ERROR] Firefox manifest missing!
)

if exist dist-firefox\background.js (
    echo [OK] Firefox background.js exists
) else (
    echo [ERROR] Firefox background.js missing!
)

if exist dist-chrome\assets\icon16.png (
    echo [OK] Chrome icons exist
) else if exist dist-chrome\icons\icon16.png (
    echo [OK] Chrome icons exist
) else (
    echo [INFO] Chrome icons not found - extension will work but no icon
)

if exist dist-chrome\assets\logo.png (
    echo [OK] Chrome assets exist (logo, cross)
) else (
    echo [INFO] Chrome assets not found - blocked.html images won't show
)

if exist dist-firefox\assets\icon16.png (
    echo [OK] Firefox icons exist
) else if exist dist-firefox\icons\icon16.png (
    echo [OK] Firefox icons exist
) else (
    echo [INFO] Firefox icons not found - extension will work but no icon
)

if exist dist-firefox\assets\logo.png (
    echo [OK] Firefox assets exist (logo, cross)
) else (
    echo [INFO] Firefox assets not found - blocked.html images won't show
)

echo.
echo ========================================
echo BUILD COMPLETE!
echo ========================================
echo.
echo Chrome/Brave/Edge/Opera: Load from dist-chrome\
echo Firefox: Load from dist-firefox\
echo.
echo To load in Chrome:
echo 1. Go to chrome://extensions/
echo 2. Enable Developer mode
echo 3. Click "Load unpacked"
echo 4. Select dist-chrome folder
echo.
echo To load in Firefox:
echo 1. Go to about:debugging#/runtime/this-firefox
echo 2. Click "Load Temporary Add-on"
echo 3. Select manifest.json in dist-firefox folder
echo.
echo ========================================
pause