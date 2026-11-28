@echo off
title KPOINT COF NEWS - Push to GitHub (kpointcof)
echo =========================================================================
echo   KPOINT COF NEWS // WHITE ^& BLACK MACRO NEWS TERMINAL - GITHUB SYNC
echo   Repository: https://github.com/kazzo-program/kpointcofnews
echo =========================================================================
echo.
cd /d "%~dp0"

git remote remove kpointcof 2>nul
git remote add kpointcof https://github.com/kazzo-program/kpointcofnews.git

echo Pushing to kpointcofnews...
git push -u kpointcof HEAD:main --force
if %ERRORLEVEL% equ 0 (
    echo [OK] Successfully synced to kpointcofnews on GitHub!
) else (
    echo [ERROR] Failed to push to kpointcofnews. Make sure https://github.com/kazzo-program/kpointcofnews exists.
)
echo.
pause
