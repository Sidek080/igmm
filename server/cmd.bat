@echo off
setlocal enabledelayedexpansion

:: Prompt the user for the search term
set /p "search=Enter the string to search for: "

echo.
echo Searching for "%search%" in all files under %cd% ...
echo.

:: Loop through all files recursively and search for the string
for /r %%f in (*) do (
    findstr /i /n /c:"%search%" "%%f" >nul 2>&1
    if not errorlevel 1 (
        echo Found in: %%f
        findstr /i /n /c:"%search%" "%%f"
        echo ----------------------------------------
    )
)

echo.
echo Search complete.
pause
