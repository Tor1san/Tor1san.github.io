"""
出演イベント.xlsx と 素材フォルダから、サイト用のデータを自動生成するスクリプト。
GitHub に push すると GitHub Actions がこれを実行して公開します（手動実行: python tools/build.py）。

  - 出演イベント/出演イベント.xlsx  → data/events.json
      シート名「Real」→ Real タブ、それ以外（「VR」など）→ VRC / Stream タブ
      列: 日付 / イベント名 / 場所（任意で URL / 備考 列も使えます）
  - 素材/ の画像 → images/avatars/*.webp と data/avatars.json
      下の AVATAR_EXCLUDE に書いたファイル（ロゴ・アイコン）以外がアバター写真になり、ファイル名順に並びます
"""
import hashlib, json, re
from datetime import date, datetime
from pathlib import Path

from openpyxl import load_workbook
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

# ===== 設定 =====
EVENTS_XLSX = ROOT / "出演イベント" / "出演イベント.xlsx"
REAL_SHEETS = ["Real"]                       # この名前のシートは Real タブ
CATEGORIES = [{"key": "real", "label": "Real"}, {"key": "vrc", "label": "VRC / Stream"}]

AVATAR_DIR = ROOT / "素材"
AVATAR_EXCLUDE = ["torisan_pink_aqua.png", "square_milfy.png"]   # アバター写真ではない画像
AVATAR_OUT = ROOT / "images" / "avatars"
IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp"}
# =================

COLS = {"date": ["日付", "date"], "name": ["イベント名", "イベント", "name"],
        "venue": ["場所", "会場", "venue"], "url": ["url", "リンク"], "note": ["備考", "メモ", "note"]}


def to_date(v):
    if isinstance(v, (datetime, date)):
        return v.strftime("%Y-%m-%d")
    s = str(v or "").strip()
    m = re.match(r"(\d{4})[/\-.年](\d{1,2})[/\-.月](\d{1,2})", s)
    return f"{int(m[1]):04d}-{int(m[2]):02d}-{int(m[3]):02d}" if m else s


def build_events():
    wb = load_workbook(EVENTS_XLSX, data_only=True)
    events = []
    for ws in wb.worksheets:
        cat = "real" if ws.title.strip() in REAL_SHEETS else "vrc"
        rows = list(ws.iter_rows(values_only=True))
        if not rows:
            continue
        header = [str(c or "").strip().lower() for c in rows[0]]
        idx = {k: next((header.index(a.lower()) for a in names if a.lower() in header), None)
               for k, names in COLS.items()}
        for r in rows[1:]:
            get = lambda k: (r[idx[k]] if idx[k] is not None and idx[k] < len(r) else None)
            if not get("name"):
                continue
            events.append({"category": cat, "date": to_date(get("date")),
                           "name": str(get("name")).strip(), "venue": str(get("venue") or "").strip(),
                           "url": str(get("url") or "").strip(), "note": str(get("note") or "").strip()})
    events.sort(key=lambda e: e["date"], reverse=True)
    write_json("data/events.json", {"categories": CATEGORIES, "events": events})
    print(f"events: {len(events)} 件")


def build_avatars():
    files = [p for p in AVATAR_DIR.iterdir()
             if p.suffix.lower() in IMAGE_EXT and p.name not in AVATAR_EXCLUDE]
    # ファイル名順に並べる（大文字小文字は区別せず、数字は数値として比較: img2 < img10）
    files.sort(key=lambda p: [int(t) if t.isdigit() else t.casefold() for t in re.split(r"(\d+)", p.name)])
    AVATAR_OUT.mkdir(parents=True, exist_ok=True)
    avatars = []
    for old in AVATAR_OUT.glob("*.webp"):
        old.unlink()
    for p in files:
        out = AVATAR_OUT / (hashlib.md5(p.read_bytes()).hexdigest()[:12] + ".webp")  # 中身が変わると名前も変わる（古い画像のキャッシュ対策）
        im = Image.open(p)
        im.thumbnail((900, 1600))
        im.convert("RGB").save(out, quality=85)
        avatars.append({"name": p.stem, "image": out.relative_to(ROOT).as_posix()})
    write_json("data/avatars.json", avatars)
    print(f"avatars: {len(avatars)} 枚")


def write_json(rel, data):
    (ROOT / rel).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    build_events()
    build_avatars()
