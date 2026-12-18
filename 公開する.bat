@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem 「公開する.bat auto」で実行すると最後に止まらない（タスクスケジューラ用）
set "AUTO=%~1"
echo ==============================
echo   Torisan サイトを公開します
echo ==============================

where git >nul 2>nul
if errorlevel 1 (
  echo.
  echo [エラー] Git が見つかりません。
  echo https://git-scm.com/download/win から Git for Windows をインストールしてから、もう一度実行してください。
  goto :fail
)

rem ---- 初回だけ: このフォルダを GitHub のリポジトリとつなぐ ----
if not exist ".git" (
  echo 初回設定をしています...
  git init -q -b main
  git remote add origin https://Tor1san@github.com/Tor1san/Tor1san.github.io.git
  git fetch -q origin main || goto :error
  git reset -q origin/main
  git checkout -q -- .github
  for %%f in (candy dress sailor usagi vamp devicute) do if exist "images\avatars\%%f.webp" del "images\avatars\%%f.webp"
)
git config user.name >nul 2>nul || git config user.name "Tor1san"
git config user.email >nul 2>nul || git config user.email "370605338+Tor1san@users.noreply.github.com"
git config core.quotepath false
rem GitHub アカウント Tor1san でアップロードする（PCに別アカウントのログインが残っていても使い分け）
git remote set-url origin https://Tor1san@github.com/Tor1san/Tor1san.github.io.git
git config credential.https://github.com.username Tor1san

echo 最新の状態を取得しています...
git pull -q --rebase --autostash origin main || goto :error

git add -A
git diff --cached --quiet && (
  echo.
  echo 変更はありませんでした。
  goto :end
)
git commit -q -m "サイト更新 %date% %time:~0,5%" || goto :error

echo アップロードしています...（初回は GitHub へのログイン画面が出ます）
git push -q origin HEAD:main || goto :error

echo.
echo 完了しました！ 1～2分後に https://tor1san.github.io/ に反映されます。
goto :end

:error
echo.
echo [エラー] 失敗しました。上のメッセージを確認してください。
:fail
if /i not "%AUTO%"=="auto" pause
exit /b 1

:end
if /i not "%AUTO%"=="auto" pause
exit /b 0
