@echo off
chcp 65001 >nul
rem 今すぐ手動でサイトを更新します（中身は「公開する.bat」と同じ処理です）
call "%~dp0公開する.bat"
