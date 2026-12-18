@echo off
chcp 65001 >nul
rem 毎週日曜 19:00 に「公開する.bat」を自動実行するタスクを登録します（PCが起動している場合のみ実行）
set "TASK=Torisan サイト自動公開"
schtasks /create /tn "%TASK%" /tr "\"%~dp0公開する.bat\" auto" /sc weekly /d SUN /st 19:00 /f
if errorlevel 1 (
  echo [エラー] 登録に失敗しました。
) else (
  echo.
  echo 登録しました。毎週日曜 19:00 にサイトを自動更新します。
  echo 解除したいときは「タスク スケジューラ」から「%TASK%」を削除してください。
)
pause
