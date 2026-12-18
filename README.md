# Torisan 自己紹介サイト

GitHub Pages でそのまま公開できる静的サイトです（ビルド不要）。

## 情報を編集する

文章・リンク・画像はすべて `data/` フォルダの JSON ファイルで編集します。HTML を触る必要はありません。

| ファイル | 内容 |
|---|---|
| `data/site.json` | サイト名、ロゴ、フッター、**セクションの並び順** |
| `data/profile.json` | 名前、アイコン画像、タグ、ジャンル、自己紹介文、活動歴（facts） |
| `data/links.json` | X / VRChat / Mixcloud / YouTube のリンク |
| `data/avatars.json` | アバター写真（`name` は画像の代替テキスト、`image` は画像パス） |
| `data/events.json` | 出演イベント。`category` を `"real"` か `"vrc"` にすると自動でタブに振り分け（日付の新しい順に自動で並びます） |

JSON の注意: 文字列は `"` で囲む、項目の間は `,` で区切る、最後の項目の後ろに `,` を付けない。

### イベントを追加する例
```json
{ "category": "real", "date": "2027-01-20", "name": "イベント名", "venue": "会場", "url": "https://...", "note": "" }
```

### アバターを追加する
1. 画像を `images/avatars/` に置く（元画像は `素材/` に保管。サイズが大きい画像は 1000px 程度に縮小、WebP/JPG 推奨）
2. `data/avatars.json` に 1 件追加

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
リポジトリの Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `(root)` にします。
