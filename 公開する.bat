@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==============================
echo   Torisan サイトを公開します
echo ==============================

where git >nul 2>nul
if errorlevel 1 (
  echo.
  echo [エラー] Git が見つかりません。
  echo https://git-scm.com/download/win から Git for Windows をインストールしてから、もう一度実行してください。
  pause
  exit /b 1
)

rem ---- 初回だけ: このフォルダを GitHub のリポジトリとつなぐ ----
if not exist ".git" (
  echo 初回設定をしています...
  git init -q -b main
  git remote add origin https://github.com/Tor1san/Tor1san.github.io.git
  git fetch -q origin main || goto :error
  git reset -q origin/main
  git checkout -q -- .github
  for %%f in (candy dress sailor usagi vamp devicute) do if exist "images\avatars\%%f.webp" del "images\avatars\%%f.webp"
)
git config user.name >nul 2>nul || git config user.name "Tor1san"
git config user.email >nul 2>nul || git config user.email "370605338+Tor1san@users.noreply.github.com"
git config core.quotepath false

echo 最新の状態を取得しています...
git pull -q --rebase --autostash origin main || goto :error

git add -A
git diff --cached --quiet && (
  echo.
  echo 変更はありませんでした。
  pause
  exit /b 0
)
git commit -q -m "サイト更新 %date% %time:~0,5%" || goto :error

echo アップロードしています...（初回は GitHub へのログイン画面が出ます）
git push -q origin main || goto :error

echo.
echo 完了しました！ 1～2分後に https://tor1san.github.io/ に反映されます。
pause
exit /b 0

:error
echo.
echo [エラー] 失敗しました。上のメッセージを確認してください。
pause
exit /b 1
