// JLPT N5–N1 全局等级清单、分类与统一数据注册表
// 词库收录自 egg rolls (https://github.com/5mdld/anki-jlpt-decks) v26.12.22，遵循 CC BY-NC 4.0 协议
window.JLPT_DATA_VERSION = "261224m3";
window.JLPT_LEVELS = [
  {
    id: "N5",
    name: "N5 入门",
    vocabCount: 802,
    targetKanji: "~100",
    desc: "由易到难排列的入门高频词 + 40 条核心语法",
    status: "ready",
    hasFreq: false,
    vocabScripts: ["data/n5/vocab.js"],
    grammarScripts: ["data/n5/grammar.js"]
  },
  {
    id: "N4",
    name: "N4 初级",
    vocabCount: 758,
    targetKanji: "~300",
    desc: "日常会话进阶词汇，由易到难排列",
    status: "ready",
    hasFreq: false,
    vocabScripts: ["data/n4/vocab.js"],
    grammarScripts: ["data/n4/grammar.js"]
  },
  {
    id: "N3",
    name: "N3 中级",
    vocabCount: 1953,
    targetKanji: "~650",
    desc: "真题高频 383 · 中频 694 · 低频 876",
    status: "ready",
    hasFreq: true,
    vocabScripts: ["data/n3/vocab.js"],
    grammarScripts: ["data/n3/grammar.js"]
  },
  {
    id: "N2",
    name: "N2 中高级",
    vocabCount: 3756,
    targetKanji: "~1,000",
    desc: "真题高频 815 · 中频 1,325 · 低频 1,616",
    status: "ready",
    hasFreq: true,
    vocabScripts: ["data/n2/vocab.js"],
    grammarScripts: ["data/n2/grammar.js"]
  },
  {
    id: "N1",
    name: "N1 高级",
    vocabCount: 3786,
    targetKanji: "~2,000",
    desc: "真题高频 459 · 中频 1,168 · 低频 2,159",
    status: "ready",
    hasFreq: true,
    vocabScripts: ["data/n1/vocab.js"],
    grammarScripts: ["data/n1/grammar.js"]
  }
];

window.JLPT_CATEGORIES = [
  { id: "all", name: "全部词类" },
  { id: "nouns", name: "名词·数词" },
  { id: "verbs", name: "动词" },
  { id: "i-adj", name: "い形容词" },
  { id: "na-adj", name: "な形容词" },
  { id: "adverbs", name: "副词" },
  { id: "katakana", name: "片假名词" },
  { id: "onomatopoeia", name: "拟声拟态" },
  { id: "idiom", name: "惯用句" },
  { id: "keigo", name: "敬语" },
  { id: "others", name: "接续·其他" }
];

// 统一数据中心（支持任意等级按需注册、内容稳定 ID 去重、预建检索索引）
window.JLPT = {
  vocab: [],
  grammar: [],
  loadedLevels: new Set(),
  _vocabIds: new Set(),
  _grammarIds: new Set(),

  makeStableVocabId(level, kana, kanji) {
    return `${level}:${String(kana).trim()}:${String(kanji || "—").trim()}`;
  },

  makeStableGrammarId(level, pattern) {
    return `${level}:G:${String(pattern).trim()}`;
  },

  // 批量注册完整词库：[kana, kanji, romaji, pos, cn, exJp, exRead, exCn, accent, note, freq, cat]
  registerVocabBulk(level, rows) {
    rows.forEach((row) => {
      const [
        kana,
        kanji,
        romaji,
        pos,
        cn,
        exJp,
        exRead,
        exCn,
        accent = "",
        note = "",
        freq = "",
        cat = "others"
      ] = row;
      const baseId = this.makeStableVocabId(level, kana, kanji);
      // 若同等级存在同音同形不同释义词条，附带词性区分稳定 ID
      const id = this._vocabIds.has(baseId) ? `${baseId}:${pos}` : baseId;
      if (this._vocabIds.has(id)) return;
      this._vocabIds.add(id);
      this.vocab.push({
        id,
        level,
        cat,
        freq,
        kana,
        kanji: kanji || "—",
        romaji: romaji || "",
        pos: pos || "",
        cn,
        exJp: exJp || "",
        exRead: exRead || "",
        exCn: exCn || "",
        accent,
        note,
        _search: `${level} ${freq} ${kana} ${kanji} ${romaji} ${pos} ${cn} ${exJp} ${exCn} ${note}`.toLowerCase()
      });
    });
  },

  // 兼容按分类追加的注册方式
  registerVocab(level, cat, rows) {
    const bulkRows = rows.map((r) => [
      r[0], r[1], r[2], r[3], r[4], r[5], r[6], r[7], r[8] || "", r[9] || "", r[10] || "", cat
    ]);
    this.registerVocabBulk(level, bulkRows);
  },

  registerGrammar(level, rows) {
    rows.forEach((row) => {
      const [pattern, category, meaning, connection, exJp, exRead, exCn, note = ""] = row;
      const id = this.makeStableGrammarId(level, pattern);
      if (this._grammarIds.has(id)) return;
      this._grammarIds.add(id);
      this.grammar.push({
        id,
        level,
        pattern,
        category,
        meaning,
        connection,
        exJp,
        exRead,
        exCn,
        note,
        _search: `${level} ${pattern} ${category} ${meaning} ${connection} ${exJp} ${exCn} ${note}`.toLowerCase()
      });
    });
  }
};
