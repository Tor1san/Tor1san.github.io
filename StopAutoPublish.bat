@echo off
schtasks /change /tn "Torisan Site Auto Publish" /disable
echo.
echo Auto publish has been stopped. Run UpdateWebAuto.bat again to restart it.
pause
