"""
将 eggrolls-JLPT10k (deck-source/notes.csv) 转换为网站分等级词库 data/n5~n1/vocab.js。
词库来源：egg rolls (https://github.com/5mdld/anki-jlpt-decks)，遵循 CC BY-NC 4.0 协议。
用法：python scripts/convert_eggrolls.py anki-jlpt-decks-26.12.22_5/deck-source/notes.csv
"""

import json
import os
import re
import sys
from collections import defaultdict

# 假名 -> 罗马音（Hepburn）
DIGRAPHS = {
    "きゃ": "kya", "きゅ": "kyu", "きょ": "kyo",
    "しゃ": "sha", "しゅ": "shu", "しょ": "sho",
    "ちゃ": "cha", "ちゅ": "chu", "ちょ": "cho",
    "にゃ": "nya", "にゅ": "nyu", "にょ": "nyo",
    "ひゃ": "hya", "ひゅ": "hyu", "ひょ": "hyo",
    "みゃ": "mya", "みゅ": "myu", "みょ": "myo",
    "りゃ": "rya", "りゅ": "ryu", "りょ": "ryo",
    "ぎゃ": "gya", "ぎゅ": "gyu", "ぎょ": "gyo",
    "じゃ": "ja",  "じゅ": "ju",  "じょ": "jo",
    "びゃ": "bya", "びゅ": "byu", "びょ": "byo",
    "ぴゃ": "pya", "ぴゅ": "pyu", "ぴょ": "pyo",
    "ふぁ": "fa",  "ふぃ": "fi",  "ふぇ": "fe", "ふぉ": "fo",
    "てぃ": "ti",  "でぃ": "di",  "とぅ": "tu", "どぅ": "du",
    "うぃ": "wi",  "うぇ": "we",  "うぉ": "wo",
    "ゔぁ": "va",  "ゔぃ": "vi",  "ゔぇ": "ve", "ゔぉ": "vo",
    "しぇ": "she", "じぇ": "je",  "ちぇ": "che",
    "つぁ": "tsa", "つぃ": "tsi", "つぇ": "tse", "つぉ": "tso",
    "くぁ": "kwa", "ぐぁ": "gwa", "てゅ": "tyu", "でゅ": "dyu",
}

MONOGRAPHS = {
    "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o",
    "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko",
    "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so",
    "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to",
    "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no",
    "は": "ha", "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho",
    "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo",
    "や": "ya", "ゆ": "yu", "よ": "yo",
    "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro",
    "わ": "wa", "ゐ": "wi", "ゑ": "we", "を": "o", "ん": "n",
    "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
    "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
    "だ": "da", "ぢ": "ji", "づ": "zu", "で": "de", "ど": "do",
    "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
    "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po",
    "ゔ": "vu",
    "ぁ": "a", "ぃ": "i", "ぅ": "u", "ぇ": "e", "ぉ": "o",
    "ゃ": "ya", "ゅ": "yu", "ょ": "yo", "ゎ": "wa",
}


def kata_to_hira(text: str) -> str:
    res = []
    for ch in text:
        code = ord(ch)
        if 0x30A1 <= code <= 0x30F6:
            res.append(chr(code - 0x60))
        else:
            res.append(ch)
    return "".join(res)


def kana_to_romaji(text: str) -> str:
    hira = kata_to_hira(text)
    out = []
    i = 0
    n = len(hira)
    while i < n:
        ch = hira[i]
        if ch == "っ":
            # 促音双写下一个辅音
            nxt = ""
            if i + 2 < n and hira[i + 1 : i + 3] in DIGRAPHS:
                nxt = DIGRAPHS[hira[i + 1 : i + 3]]
            elif i + 1 < n and hira[i + 1] in MONOGRAPHS:
                nxt = MONOGRAPHS[hira[i + 1]]
            if nxt:
                out.append("t" if nxt.startswith("ch") else nxt[0])
            i += 1
            continue
        if ch == "ー":
            # 长音延展前一个元音
            if out and out[-1] and out[-1][-1] in "aeiou":
                out.append(out[-1][-1])
            i += 1
            continue
        if i + 1 < n and hira[i : i + 2] in DIGRAPHS:
            out.append(DIGRAPHS[hira[i : i + 2]])
            i += 2
            continue
        if ch in MONOGRAPHS:
            out.append(MONOGRAPHS[ch])
            i += 1
            continue
        if ch in ("・", "／", "/"):
            out.append(" / ")
        elif ch in (" ", "　", "〜", "～", "-"):
            out.append(" ")
        elif ch.isascii():
            out.append(ch)
        i += 1
    return re.sub(r"\s+", " ", "".join(out)).strip()


TAG_RE = re.compile(r"<[^>]+>")
# 将「妹[いもうと]は 高校[こうこう]に」转换为纯假名读音「いもうとは こうこうに」
FURIGANA_RE = re.compile(r"([^\s\[\]ぁ-ゖァ-ヺー、。！？「」『』（）()・，．,.0-9a-zA-Z〜～]+)\[([^\]]+)\]")


def strip_html(s: str) -> str:
    s = TAG_RE.sub("", s)
    s = s.replace("&nbsp;", " ").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
    return re.sub(r"\s+", " ", s).strip()


def furigana_to_reading(furigana_html: str) -> str:
    clean = strip_html(furigana_html)
    reading = FURIGANA_RE.sub(r"\2", clean)
    # 兜底清理可能残留的数字+汉字注音如 5分[ごふん]
    reading = re.sub(r"([0-9０-９A-Za-z]+[^\s\[\]]*)\[([^\]]+)\]", r"\2", reading)
    reading = reading.replace("[", "").replace("]", "")
    return re.sub(r"\s+", " ", reading).strip()


def classify_category(pos: str, tags_str: str) -> str:
    if "カタカナ語" in tags_str:
        return "katakana"
    if "オノマトペ" in tags_str:
        return "onomatopoeia"
    if "慣用句" in tags_str:
        return "idiom"
    if "敬語" in tags_str:
        return "keigo"
    if any(k in pos for k in ("動", "自", "他")):
        return "verbs"
    if "イ形" in pos:
        return "i-adj"
    if "ナ形" in pos:
        return "na-adj"
    if "副" in pos:
        return "adverbs"
    if "名" in pos or "代" in pos or "数" in pos:
        return "nouns"
    return "others"


def parse_level_and_freq(deck: str):
    level = "N5"
    for lv in ("N5", "N4", "N3", "N2", "N1"):
        if f"-{lv}" in deck:
            level = lv
            break
    freq = ""
    if "1-高频" in deck:
        freq = "高频"
    elif "2-中频" in deck:
        freq = "中频"
    elif "3-低频" in deck:
        freq = "低频"
    return level, freq


def parse_sort_key(freq: str, sort_raw: str):
    freq_order = {"": 0, "高频": 1, "中频": 2, "低频": 3}.get(freq, 9)
    try:
        num = float(sort_raw)
    except ValueError:
        num = 999999.0
    return (freq_order, num)


def main():
    if len(sys.argv) < 2:
        print("用法: python scripts/convert_eggrolls.py <notes.csv>")
        sys.exit(1)

    csv_path = sys.argv[1]
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    by_level = defaultdict(list)

    with open(csv_path, encoding="utf-8") as f:
        for line in f:
            if line.startswith("#") or not line.strip():
                continue
            p = line.rstrip("\r\n").split("\t")
            if len(p) < 39:
                continue

            deck = p[1].strip()
            level, freq = parse_level_and_freq(deck)
            word = strip_html(p[3])
            accent = strip_html(p[4])
            pos = strip_html(p[5])
            kana = strip_html(p[6])
            cn = strip_html(p[7])
            note_parts = []
            raw_note = strip_html(p[9])
            if raw_note:
                note_parts.append(raw_note)

            # 优先取例句 1（若槽位 1 是普通例句）
            ex_jp = strip_html(p[12])
            ex_read = furigana_to_reading(p[13]) if p[13].strip() else ""
            ex_cn = strip_html(p[14])

            # 如果槽位 2/3/4 是关联词(関)或反义词(対)，合并进辨析备注里（避免和例句 1 重复）
            rel_items = []
            for base_idx in (17, 23, 29):
                slot_type = p[base_idx].strip()
                slot_jp = strip_html(p[base_idx + 1])
                slot_cn = strip_html(p[base_idx + 3])
                if slot_type in ("関", "対") and slot_jp and slot_jp != ex_jp:
                    label = "反义" if slot_type == "対" else "关联"
                    rel_items.append(f"{label}：{slot_jp}（{slot_cn}）" if slot_cn else f"{label}：{slot_jp}")
            if rel_items:
                note_parts.append("；".join(rel_items[:2]))

            note = " ｜ ".join(note_parts)
            kanji = word if word != kana else "—"
            romaji = kana_to_romaji(kana)
            cat = classify_category(pos, p[38])
            sort_key = parse_sort_key(freq, p[35].strip())

            # 紧凑元组：[kana, kanji, romaji, pos, cn, exJp, exRead, exCn, accent, note, freq, cat]
            by_level[level].append((
                sort_key,
                [kana, kanji, romaji, pos, cn, ex_jp, ex_read, ex_cn, accent, note, freq, cat]
            ))

    for level in ("N5", "N4", "N3", "N2", "N1"):
        items = by_level[level]
        items.sort(key=lambda x: x[0])
        rows = [row for _, row in items]

        out_dir = os.path.join(base_dir, "data", level.lower())
        os.makedirs(out_dir, exist_ok=True)
        out_path = os.path.join(out_dir, "vocab.js")

        header = (
            f"// JLPT {level} 完整词库（共 {len(rows)} 词）\n"
            f"// 数据来源：egg rolls (https://github.com/5mdld/anki-jlpt-decks) v26.12.22，遵循 CC BY-NC 4.0 协议（非商业学习使用）\n"
            f"// 字段：[kana, kanji, romaji, pos, cn, exJp, exRead, exCn, accent, note, freq, cat]\n"
            f'window.JLPT.registerVocabBulk("{level}", [\n'
        )
        with open(out_path, "w", encoding="utf-8", newline="\n") as out:
            out.write(header)
            for idx, row in enumerate(rows):
                comma = "," if idx < len(rows) - 1 else ""
                out.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + comma + "\n")
            out.write("]);\n")

        size_kb = os.path.getsize(out_path) / 1024
        print(f"Generated data/{level.lower()}/vocab.js: {len(rows)} words ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
