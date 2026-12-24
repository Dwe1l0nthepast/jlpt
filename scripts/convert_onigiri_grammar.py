"""
将 Anki 牌组「おにぎり文法」(JLPT_N1N5.apkg) 转换为网站分等级语法库 data/n5~n1/grammar.js。
用法：python scripts/convert_onigiri_grammar.py JLPT_N1N5.apkg
"""

import json
import os
import re
import sqlite3
import sys
import tempfile
import zipfile
from collections import defaultdict

TAG_RE = re.compile(r"<[^>]+>")


def clean_text(s: str, keep_br_as=" / ") -> str:
    if not s:
        return ""
    s = re.sub(r"<br\s*/?>", keep_br_as, s, flags=re.IGNORECASE)
    s = TAG_RE.sub("", s)
    s = s.replace("&nbsp;", " ").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
    s = re.sub(r"\s+", " ", s).strip()
    if keep_br_as.strip():
        sep = keep_br_as.strip()
        s = re.sub(rf"(\s*{re.escape(sep)}\s*)+", keep_br_as, s).strip(f" {sep}")
    return s


def extract_sort_num(source_url: str, fallback: int) -> int:
    m = re.search(r"/(\d+)\.php", source_url or "")
    return int(m.group(1)) if m else fallback


def main():
    if len(sys.argv) < 2:
        print("用法: python scripts/convert_onigiri_grammar.py <JLPT_N1N5.apkg>")
        sys.exit(1)

    apkg_path = sys.argv[1]
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    by_level = defaultdict(list)

    with zipfile.ZipFile(apkg_path) as z:
        db_name = "collection.anki21" if "collection.anki21" in z.namelist() else "collection.anki2"
        with tempfile.TemporaryDirectory() as td:
            z.extract(db_name, td)
            conn = sqlite3.connect(os.path.join(td, db_name))
            try:
                cur = conn.cursor()
                models_raw, decks_raw = cur.execute("SELECT models, decks FROM col").fetchone()
                models = json.loads(models_raw)
                decks = json.loads(decks_raw)
                deck_map = {int(did): d["name"] for did, d in decks.items()}
                model_fields = {int(mid): [f["name"] for f in m["flds"]] for mid, m in models.items()}

                card_deck = {}
                for nid, did in cur.execute("SELECT nid, did FROM cards").fetchall():
                    card_deck.setdefault(nid, deck_map.get(did, ""))

                for idx, (nid, mid, flds, tags) in enumerate(
                    cur.execute("SELECT id, mid, flds, tags FROM notes").fetchall()
                ):
                    rec = dict(zip(model_fields.get(mid, []), flds.split("\x1f")))
                    level = clean_text(rec.get("Level", ""), "")
                    if level not in ("N5", "N4", "N3", "N2", "N1"):
                        dname = card_deck.get(nid, "")
                        for lv in ("N5", "N4", "N3", "N2", "N1"):
                            if lv in dname:
                                level = lv
                                break
                    if level not in ("N5", "N4", "N3", "N2", "N1"):
                        continue

                    pattern = clean_text(rec.get("Grammar", ""), " / ")
                    if not pattern:
                        continue
                    category = clean_text(rec.get("Classification", ""), "") or "核心语法"
                    freq = clean_text(rec.get("Frequency", ""), "")
                    connection = clean_text(rec.get("Usage", ""), " ／ ")
                    meaning = clean_text(rec.get("Description_CN", ""), " ")
                    jp_desc = clean_text(rec.get("Description", ""), " ")

                    examples = []
                    for n in range(1, 6):
                        ex_jp = clean_text(rec.get(f"Example{n}", ""), " ")
                        ex_cn = clean_text(rec.get(f"Chinese{n}", ""), " ")
                        if ex_jp:
                            examples.append([ex_jp, ex_cn])

                    sort_num = extract_sort_num(rec.get("Source", ""), 100000 + idx)
                    # [pattern, category, meaning, connection, examples, freq, jpDesc]
                    by_level[level].append((
                        sort_num,
                        [pattern, category, meaning, connection, examples, freq, jp_desc]
                    ))
            finally:
                conn.close()

    total = 0
    for level in ("N5", "N4", "N3", "N2", "N1"):
        items = by_level[level]
        items.sort(key=lambda x: x[0])
        rows = [row for _, row in items]
        total += len(rows)

        out_dir = os.path.join(base_dir, "data", level.lower())
        os.makedirs(out_dir, exist_ok=True)
        out_path = os.path.join(out_dir, "grammar.js")

        header = (
            f"// JLPT {level} 完整语法库（共 {len(rows)} 条）\n"
            f"// 来源：Anki 共享牌组「おにぎり文法」(JLPT N1-N5)\n"
            f"// 字段：[pattern, category, meaning, connection, examples([jp, cn][]), freq, jpDesc]\n"
            f'window.JLPT.registerGrammarBulk("{level}", [\n'
        )
        with open(out_path, "w", encoding="utf-8", newline="\n") as out:
            out.write(header)
            for i, row in enumerate(rows):
                comma = "," if i < len(rows) - 1 else ""
                out.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + comma + "\n")
            out.write("]);\n")

        size_kb = os.path.getsize(out_path) / 1024
        print(f"Generated data/{level.lower()}/grammar.js: {len(rows)} items ({size_kb:.1f} KB)")

    print(f"Total grammar items generated: {total}")


if __name__ == "__main__":
    main()
