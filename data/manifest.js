// JLPT N5–N1 全局等级清单、通用分类与统一数据注册表
window.JLPT_LEVELS = [
  {
    id: "N5",
    name: "N5 入门",
    targetVocab: "700–800",
    targetKanji: "~100",
    targetGrammar: "~70",
    desc: "日常生活最基础表达、五十音与高频基础词句",
    status: "ready",
    legacyVocabScripts: [
      "data-vocab.js",
      "data-vocab-extra1.js",
      "data-vocab-extra2.js",
      "data-vocab-extra3.js"
    ],
    vocabScripts: [],
    grammarScripts: ["data/n5/grammar.js"]
  },
  {
    id: "N4",
    name: "N4 初级",
    targetVocab: "~1,500",
    targetKanji: "~300",
    targetGrammar: "~130",
    desc: "日常会话进阶、基础敬语、可能态/被动态/使役态",
    status: "preview",
    legacyVocabScripts: [],
    vocabScripts: ["data/n4/vocab.js"],
    grammarScripts: ["data/n4/grammar.js"]
  },
  {
    id: "N3",
    name: "N3 中级",
    targetVocab: "~3,000",
    targetKanji: "~650",
    targetGrammar: "~180",
    desc: "日常新闻、校园职场沟通与书面语过渡",
    status: "planned",
    legacyVocabScripts: [],
    vocabScripts: ["data/n3/vocab.js"],
    grammarScripts: ["data/n3/grammar.js"]
  },
  {
    id: "N2",
    name: "N2 中高级",
    targetVocab: "~6,000",
    targetKanji: "~1,000",
    targetGrammar: "~200",
    desc: "新闻报道、商务职场阅读与复杂句型辨析",
    status: "planned",
    legacyVocabScripts: [],
    vocabScripts: ["data/n2/vocab.js"],
    grammarScripts: ["data/n2/grammar.js"]
  },
  {
    id: "N1",
    name: "N1 高级",
    targetVocab: "~10,000",
    targetKanji: "~2,000",
    targetGrammar: "~220",
    desc: "社论评论、文学专业文章与细腻语气分辨",
    status: "planned",
    legacyVocabScripts: [],
    vocabScripts: ["data/n1/vocab.js"],
    grammarScripts: ["data/n1/grammar.js"]
  }
];

window.JLPT_CATEGORIES = [
  { id: "all", name: "全部场景" },
  { id: "greetings", name: "寒暄与日常" },
  { id: "people", name: "人称与家庭" },
  { id: "time", name: "时间与日期" },
  { id: "numbers", name: "数字与量词" },
  { id: "places", name: "地点与交通" },
  { id: "food", name: "饮食与味道" },
  { id: "nature", name: "自然与天气" },
  { id: "objects", name: "日常物品" },
  { id: "body", name: "身体与健康" },
  { id: "position", name: "颜色与方位" },
  { id: "verbs", name: "高频动词" },
  { id: "i-adj", name: "い形容词" },
  { id: "na-adj", name: "な形容词" },
  { id: "adverbs", name: "副词与程度" },
  { id: "katakana", name: "片假名外来词" },
  { id: "question", name: "疑问与连词" },
  { id: "society", name: "工作与社会" }
];

// 统一数据中心（支持任意等级按需注册、内容稳定 ID 去重、预建检索索引）
window.JLPT = {
  vocab: [],
  grammar: [],
  loadedLevels: new Set(),
  _vocabIds: new Set(),
  _grammarIds: new Set(),
  _legacyIdMap: new Map(),

  makeStableVocabId(level, kana, kanji) {
    return `${level}:${String(kana).trim()}:${String(kanji || "—").trim()}`;
  },

  makeStableGrammarId(level, pattern) {
    return `${level}:G:${String(pattern).trim()}`;
  },

  registerVocab(level, cat, rows) {
    rows.forEach((row) => {
      const [kana, kanji, romaji, pos, cn, exJp, exRead, exCn, accent = "", note = ""] = row;
      const id = this.makeStableVocabId(level, kana, kanji);
      if (this._vocabIds.has(id)) return;
      this._vocabIds.add(id);
      this.vocab.push({
        id,
        level,
        cat,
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
        _search: `${level} ${kana} ${kanji} ${romaji} ${pos} ${cn} ${exJp} ${exCn} ${note}`.toLowerCase()
      });
    });
  },

  ingestLegacyN5Vocab() {
    const list = window.VOCAB_LIST || [];
    list.forEach((item) => {
      const id = this.makeStableVocabId("N5", item.kana, item.kanji);
      if (item.id) this._legacyIdMap.set(item.id, id);
      if (this._vocabIds.has(id)) return;
      this._vocabIds.add(id);
      this.vocab.push({
        id,
        legacyId: item.id || "",
        level: "N5",
        cat: item.cat,
        kana: item.kana,
        kanji: item.kanji || "—",
        romaji: item.romaji || "",
        pos: item.pos || "",
        cn: item.cn,
        exJp: item.exJp || "",
        exRead: item.exRead || "",
        exCn: item.exCn || "",
        accent: item.accent || "",
        note: item.note || "",
        _search: `n5 ${item.kana} ${item.kanji} ${item.romaji} ${item.pos} ${item.cn} ${item.exJp} ${item.exCn}`.toLowerCase()
      });
    });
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
