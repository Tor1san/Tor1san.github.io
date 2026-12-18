@echo off
chcp 65001 >nul
rem ==== サイト公開の本体（「手動で更新する.bat」「公開する.bat」とタスクスケジューラから呼ばれます）====
rem 引数 auto のときは最後に止まらない
set "AUTO=%~1"
cd /d "%~dp0.."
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
)
git config user.name >nul 2>nul || git config user.name "Tor1san"
git config user.email >nul 2>nul || git config user.email "370605338+Tor1san@users.noreply.github.com"
git config core.quotepath false
git remote set-url origin https://Tor1san@github.com/Tor1san/Tor1san.github.io.git
git config credential.https://github.com.username Tor1san

rem 前回途中で止まった処理があれば取り消す
if exist ".git\rebase-merge" git rebase --abort
if exist ".git\rebase-apply" git rebase --abort

rem 1) PCの変更を記録
git add -A
git diff --cached --quiet || git commit -q -m "サイト更新 %date% %time:~0,5%"

rem 2) GitHub側の更新を取り込む（同じファイルが両方で変わっていたらPC側を優先）
echo 最新の状態を取得しています...
git pull -q --rebase -X theirs origin main || goto :error

rem 3) アップロード
set "AHEAD=0"
for /f %%n in ('git rev-list --count origin/main..HEAD') do set "AHEAD=%%n"
if "%AHEAD%"=="0" (
  echo.
  echo 変更はありませんでした。サイトは最新です。
  goto :end
)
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
