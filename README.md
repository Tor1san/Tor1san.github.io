# Torisan 自己紹介サイト

GitHub Pages でそのまま公開できる静的サイトです。

## 情報を編集する

文章・リンク・画像はすべて `data/` フォルダの JSON ファイルで編集します。HTML を触る必要はありません。

| ファイル | 内容 |
|---|---|
| `data/site.json` | サイト名、ロゴ、フッター、トップのキャッチコピー・ボタン（`hero`）、**セクションの並び順と見出し** |
| `data/contact.json` | 出演依頼セクションの文章とボタン |
| `data/profile.json` | 名前、アイコン画像、タグ、ジャンル、自己紹介文、活動歴（facts） |
| `data/links.json` | X / VRChat / Mixcloud / YouTube のリンク |
| `data/avatars.json` | **自動生成**（素材フォルダから） |
| `data/events.json` | **自動生成**（出演イベント.xlsx から）。今日以降の日付は「Next Gig」、過去は「History」に自動で振り分け |

JSON の注意: 文字列は `"` で囲む、項目の間は `,` で区切る、最後の項目の後ろに `,` を付けない。

## 自動で反映されるもの

GitHub に push すると、GitHub Actions が `tools/build.py` を実行してから公開します。

- **出演イベント**: `出演イベント/出演イベント.xlsx` を編集するだけ。シート「Real」は Real タブ、それ以外（「VR」など）は VRC / Stream タブ。列は「日付・イベント名・場所」（任意で「URL」「備考」列も追加可）。
- **アバター写真**: `素材/` に画像を追加するだけ。自動で縮小して並べます。並び順はファイル名順です（順番を変えたいときは `01_`、`02_` のようにファイル名の先頭に番号を付けてください）。ロゴやアイコンなどアバター以外の画像は `tools/build.py` の `AVATAR_EXCLUDE` に書きます。

手元で同じ処理をする場合: `pip install openpyxl pillow` のあと `python tools/build.py`

## 機能（セクション）を追加する
1. `js/sections/新しい名前.js` を作り、`window.Sections.新しい名前 = function (data) { return 要素; }` を書く（既存ファイルを参考に）
2. `index.html` の `<script>` 一覧に 1 行追加
3. `data/site.json` の `sections` に `{ "id": "...", "type": "新しい名前", "title": "見出し", "data": "data/xxx.json" }` を追加

セクションを一時的に隠すには `"hidden": true` を付けます。色は `css/style.css` 冒頭の `:root` で変更できます。

## ローカルで確認する
JSON を読み込むため、`index.html` をダブルクリックで開くと表示されません。次のどちらかで確認してください。
- VS Code の拡張機能「Live Server」で `index.html` を開く
- Python がある場合: このフォルダで `python -m http.server` を実行し、http://localhost:8000 を開く

## GitHub Pages で公開する
リポジトリの Settings → Pages → Source を「GitHub Actions」にします。

## PCの変更を公開する
フォルダ内の **`UpdateWeb.bat` をダブルクリック**すると（`公開する.bat` も同じ。本体は `tools/publish.bat`）、変更（xlsx・素材・data など）をまとめて GitHub にアップロードし、1～2分でサイトに反映されます。
- 事前に [Git for Windows](https://git-scm.com/download/win) のインストールが必要です（初回だけ）
- 初回の実行時は GitHub へのログイン画面が出ます

### 毎日自動で公開する
`UpdateWebAuto.bat` を一度ダブルクリックすると、毎日 18:30（PCが起動しているとき）に `UpdateWeb.bat` が自動で実行されます。止めたいときは `StopAutoPublish.bat` をダブルクリックします（再開は `UpdateWebAuto.bat` をもう一度実行）。
