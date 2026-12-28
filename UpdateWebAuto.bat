@echo off
schtasks /create /tn "Torisan Site Auto Publish" /tr "\"%~dp0UpdateWeb.bat\" auto" /sc daily /st 18:30 /f
echo.
echo Done. UpdateWeb.bat will run every day at 18:30 (when the PC is on).
pause
