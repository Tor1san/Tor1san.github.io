@echo off
chcp 65001 >nul
schtasks /create /tn "Torisan Site Auto Publish" /tr "\"%~dp0tools\publish.bat\" auto" /sc weekly /d SUN /st 19:00 /f
schtasks /delete /tn "Torisan サイト自動公開" /f >nul 2>nul
echo.
echo Done. The site will be updated every Sunday 19:00 (when the PC is on).
pause
