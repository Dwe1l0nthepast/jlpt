(() => {
  const PROGRESS_KEY_V2 = "jlpt_progress_v2";
  const LEGACY_KANA_KEY = "n5_mastered_kana_v1";
  const LEGACY_VOCAB_KEY = "n5_mastered_vocab_v1";

  const loadedScripts = new Set();
  const levelPromises = new Map();

  // ==================== 进度存储（稳定 ID + 错题数 + 预留复习时间） ====================
  function createEmptyProgress() {
    return {
      version: 2,
      updatedAt: Date.now(),
      kana: {},
      vocab: {},
      grammar: {}
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY_V2);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          version: 2,
          updatedAt: parsed.updatedAt || Date.now(),
          kana: parsed.kana || {},
          vocab: parsed.vocab || {},
          grammar: parsed.grammar || {}
        };
      }
    } catch {
      // fall through
    }
    return createEmptyProgress();
  }

  const progress = loadProgress();

  function saveProgress() {
    progress.updatedAt = Date.now();
    try {
      localStorage.setItem(PROGRESS_KEY_V2, JSON.stringify(progress));
    } catch {
      // ignore quota error
    }
  }

  function migrateLegacyProgressOnce() {
    let changed = false;
    try {
      const oldKanaRaw = localStorage.getItem(LEGACY_KANA_KEY);
      if (oldKanaRaw) {
        const arr = JSON.parse(oldKanaRaw);
        arr.forEach((id) => {
          if (!progress.kana[id]) {
            progress.kana[id] = { status: "mastered", wrongCount: 0, updatedAt: Date.now() };
            changed = true;
          }
        });
      }
    } catch {
      // ignore malformed legacy data
    }
    if (changed) saveProgress();
  }

  function isMastered(bucket, id) {
    return progress[bucket]?.[id]?.status === "mastered";
  }

  function setMastered(bucket, id, flag) {
    const existing = progress[bucket][id] || { status: "learning", wrongCount: 0, updatedAt: Date.now() };
    existing.status = flag ? "mastered" : "learning";
    existing.updatedAt = Date.now();
    // 预留艾宾浩斯复习时间戳（掌握后默认 3 天后复查）
    existing.nextReview = flag ? Date.now() + 3 * 86400000 : Date.now();
    progress[bucket][id] = existing;
    saveProgress();
  }

  function recordWrong(bucket, id) {
    const existing = progress[bucket][id] || { status: "learning", wrongCount: 0, updatedAt: Date.now() };
    existing.wrongCount = (existing.wrongCount || 0) + 1;
    existing.updatedAt = Date.now();
    existing.nextReview = Date.now();
    progress[bucket][id] = existing;
    saveProgress();
  }

  function getWrongCount(bucket, id) {
    return progress[bucket]?.[id]?.wrongCount || 0;
  }

  // ==================== 全局应用状态 ====================
  const state = {
    activeTab: "overview",
    speechRate: 1.0,

    // 五十音
    kanaView: "basic",
    kanaDay: "all",
    kanaSearch: "",
    showKatakana: true,
    maskKanaChar: false,
    maskKanaRomaji: false,

    // 单词库
    vocabLevel: "N5",
    vocabCategory: "all",
    vocabFreq: "all",
    vocabSearch: "",
    vocabStatus: "all",
    vocabPage: 1,
    vocabPageSize: 50,
    showExamples: true,
    maskVocabKana: false,
    maskVocabMeaning: false,
    showRomaji: true,

    // 语法库
    grammarLevel: "N5",
    grammarCategory: "all",
    grammarSearch: "",
    grammarStatus: "all",
    grammarPage: 1,
    grammarPageSize: 50,
    maskGrammarMeaning: false,

    // 测验
    quiz: {
      mode: "kana-to-romaji",
      level: "N5",
      scope: "all",
      questions: [],
      index: 0,
      score: 0,
      answered: false
    }
  };

  // ==================== 工具函数 ====================
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function debounce(fn, wait = 150) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastBanner");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ==================== 动态按需脚本加载（兼容 file:// 双击打开 + 防缓存版本号） ====================
  function loadScriptOnce(src) {
    if (loadedScripts.has(src)) return Promise.resolve();
    const ver = window.JLPT_DATA_VERSION ? `?v=${encodeURIComponent(window.JLPT_DATA_VERSION)}` : "";
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `${src}${ver}`;
      s.async = false;
      s.onload = () => {
        loadedScripts.add(src);
        resolve();
      };
      s.onerror = () => reject(new Error(`加载脚本失败: ${src}`));
      document.head.appendChild(s);
    });
  }

  async function ensureLevelLoaded(levelId) {
    if (levelId === "ALL") {
      await Promise.all(window.JLPT_LEVELS.map((lv) => ensureLevelLoaded(lv.id)));
      return;
    }
    if (window.JLPT.loadedLevels.has(levelId)) return;
    if (levelPromises.has(levelId)) return levelPromises.get(levelId);

    const cfg = window.JLPT_LEVELS.find((l) => l.id === levelId);
    if (!cfg) return;

    const p = (async () => {
      for (const src of cfg.vocabScripts || []) {
        await loadScriptOnce(src);
      }
      for (const src of cfg.grammarScripts || []) {
        await loadScriptOnce(src);
      }
      window.JLPT.loadedLevels.add(levelId);
    })();

    levelPromises.set(levelId, p);
    try {
      await p;
    } finally {
      levelPromises.delete(levelId);
    }
  }

  // ==================== 日语语音朗读（无日语系统语音包时自动切在线真·日语语音） ====================
  let jpVoice = null;
  let currentAudio = null;
  const isAndroid = /Android/i.test(navigator.userAgent || "");

  function pickJapaneseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const jaVoices = voices.filter((v) => v.lang && /^ja([-_]|$)/i.test(v.lang));
    if (jaVoices.length === 0) {
      jpVoice = null;
      return null;
    }
    const preferred = jaVoices.find((v) =>
      /Google|Kyoko|O-ren|Otoya|Haruka|Nanami|Ayumi|Ichiro|Sayaka|Mizuki|Takumi|Japanese|日本語/i.test(v.name)
    );
    jpVoice = preferred || (isAndroid ? null : jaVoices[0]);
    return jpVoice;
  }

  if ("speechSynthesis" in window) {
    pickJapaneseVoice();
    window.speechSynthesis.onvoiceschanged = pickJapaneseVoice;
  }

  function playOnlineJapanese(text) {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    const clean = String(text || "").trim();
    if (!clean) return;
    const spd = state.speechRate < 1.0 ? 2 : 3;
    const encoded = encodeURIComponent(clean);
    const primaryUrl = `https://fanyi.baidu.com/gettts?lan=jp&spd=${spd}&source=web&text=${encoded}`;
    const fallbackUrl = `https://dict.youdao.com/dictvoice?le=jap&audio=${encoded}`;

    const audio = new Audio(primaryUrl);
    currentAudio = audio;
    let triedFallback = false;

    audio.onerror = () => {
      if (!triedFallback) {
        triedFallback = true;
        audio.src = fallbackUrl;
        audio.play().catch(() => showToast("在线日语语音加载失败，请检查网络"));
      } else {
        showToast("在线日语语音加载失败，请检查网络");
      }
    };

    audio.play().catch(() => {
      if (!triedFallback) {
        triedFallback = true;
        audio.src = fallbackUrl;
        audio.play().catch(() => showToast("语音播放被拦截，请再点一次喇叭"));
      }
    });
  }

  function speakJapanese(text) {
    const clean = String(text || "").trim();
    if (!clean) return;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      pickJapaneseVoice();
    }
    // 仅在确认存在真·日语系统语音包时调用本地合成，否则一律走在线日语语音，绝不回退读成汉语
    if (jpVoice && "speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = "ja-JP";
      utter.rate = state.speechRate;
      utter.voice = jpVoice;
      window.speechSynthesis.speak(utter);
      return;
    }
    playOnlineJapanese(clean);
  }

  // ==================== 导出 / 导入学习进度 ====================
  function exportBackup() {
    const payload = {
      app: "JLPT-N5-N1-Notebook",
      exportedAt: new Date().toISOString(),
      progress
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `jlpt-study-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("已导出学习进度备份文件！");
  }

  function importBackupFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || "{}"));
        const src = data.progress || data;
        if (!src || typeof src !== "object" || (!src.kana && !src.vocab && !src.grammar)) {
          throw new Error("无效的备份格式");
        }
        ["kana", "vocab", "grammar"].forEach((bucket) => {
          if (src[bucket] && typeof src[bucket] === "object") {
            Object.entries(src[bucket]).forEach(([id, rec]) => {
              const cur = progress[bucket][id];
              if (!cur || (rec.updatedAt || 0) >= (cur.updatedAt || 0)) {
                progress[bucket][id] = rec;
              }
            });
          }
        });
        saveProgress();
        refreshAllViews();
        showToast("学习进度已成功恢复并合并！");
      } catch (err) {
        showToast("导入失败：文件格式不正确");
      }
    };
    reader.readAsText(file);
  }

  // ==================== 导航与统计看板 ====================
  async function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    if (tabId === "vocab") {
      await ensureLevelLoaded(state.vocabLevel);
      renderVocabLevelBar();
      renderVocabCategories();
      renderVocabTable();
    } else if (tabId === "grammar") {
      await ensureLevelLoaded(state.grammarLevel);
      renderGrammarLevelBar();
      renderGrammarCategoryOptions();
      renderGrammarTable();
    } else if (tabId === "quiz" && state.quiz.questions.length === 0) {
      updateQuizControls();
      await startQuiz();
    }
    updateStats();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateStats() {
    const kanaTotal = window.KANA_LIST.length;
    const kanaDone = window.KANA_LIST.filter((k) => isMastered("kana", k.id)).length;

    const allVocabCatalogTotal = window.JLPT_LEVELS.reduce((sum, lv) => sum + (lv.vocabCount || 0), 0);
    const vocabDone = Object.values(progress.vocab).filter((r) => r.status === "mastered").length;

    const allGrammarCatalogTotal = window.JLPT_LEVELS.reduce((sum, lv) => sum + (lv.grammarCount || 0), 0);
    const grammarDone = Object.values(progress.grammar).filter((r) => r.status === "mastered").length;

    const wrongTotal = Object.values(progress.vocab).filter((r) => (r.wrongCount || 0) > 0).length;

    document.getElementById("statTotalVocab").textContent = allVocabCatalogTotal.toLocaleString();
    document.getElementById("statVocabMastered").textContent = `已掌握 ${vocabDone} 个`;
    document.getElementById("statLoadedGrammar").textContent = allGrammarCatalogTotal.toLocaleString();
    document.getElementById("statGrammarMastered").textContent = `已掌握 ${grammarDone} 条`;
    document.getElementById("statKanaProgress").textContent = `${kanaDone} / ${kanaTotal}`;
    document.getElementById("statWrongCount").textContent = wrongTotal;

    document.getElementById("overviewKanaText").textContent = `${kanaDone} / ${kanaTotal}`;
    document.getElementById("overviewKanaBar").style.width = `${(kanaDone / Math.max(1, kanaTotal)) * 100}%`;

    document.getElementById("overviewVocabText").textContent = `${vocabDone} / ${allVocabCatalogTotal}`;
    document.getElementById("overviewVocabBar").style.width = `${(vocabDone / Math.max(1, allVocabCatalogTotal)) * 100}%`;

    // 当前单词页统计
    const curVocab = getFilteredLevelVocab();
    const curVocabDone = curVocab.filter((v) => isMastered("vocab", v.id)).length;
    document.getElementById("vocabProgressPill").textContent = `已掌握 ${curVocabDone} / ${curVocab.length}`;

    // 当前语法页统计
    const curGrammar = getFilteredLevelGrammar();
    const curGrammarDone = curGrammar.filter((g) => isMastered("grammar", g.id)).length;
    document.getElementById("grammarProgressPill").textContent = `已掌握 ${curGrammarDone} / ${curGrammar.length}`;

    renderOverviewLevelsGrid();
  }

  function renderOverviewLevelsGrid() {
    const grid = document.getElementById("overviewLevelsGrid");
    grid.innerHTML = window.JLPT_LEVELS.map((lv) => {
      const prefix = `${lv.id}:`;
      const lvDone = Object.entries(progress.vocab).filter(
        ([id, rec]) => id.startsWith(prefix) && rec.status === "mastered"
      ).length;
      const total = lv.vocabCount || 0;
      const pct = total > 0 ? Math.round((lvDone / total) * 100) : 0;

      return `
        <article class="level-card" data-open-level="${lv.id}">
          <div class="level-card-top">
            <span class="level-badge level-${lv.id}">${lv.name}</span>
            <span class="level-status-tag ready">${total.toLocaleString()} 词 · ${lv.grammarCount} 语法</span>
          </div>
          <div class="level-card-meta">
            ${escapeHtml(lv.desc)}<br/>
            已掌握：<strong>${lvDone}</strong> / ${total.toLocaleString()}（${pct}%）
          </div>
          <div class="level-mini-bar">
            <div class="level-mini-fill" style="width:${pct}%"></div>
          </div>
        </article>
      `;
    }).join("");
  }

  // ==================== 五十音渲染 ====================
  function renderKanaTable() {
    const tbody = document.getElementById("kanaTableBody");
    const table = document.getElementById("kanaTable");
    table.classList.toggle("hide-kata", !state.showKatakana);

    const q = state.kanaSearch.trim().toLowerCase();
    const list = window.KANA_LIST.filter((item) => {
      if (state.kanaDay !== "all" && String(item.day) !== String(state.kanaDay)) return false;
      if (!q) return true;
      return (
        item.hira.includes(q) ||
        item.kata.includes(q) ||
        item.romaji.toLowerCase().includes(q) ||
        item.hiraOrigin.includes(q) ||
        item.kataOrigin.includes(q) ||
        item.tip.toLowerCase().includes(q) ||
        item.sampleJp.includes(q) ||
        item.sampleCn.includes(q)
      );
    });

    const rowsHtml = [];
    let lastDay = null;

    list.forEach((item) => {
      if (state.kanaDay === "all" && item.day !== lastDay) {
        lastDay = item.day;
        rowsHtml.push(`<tr class="day-divider"><td colspan="8">${escapeHtml(window.KANA_DAYS[item.day])}</td></tr>`);
      }

      const mastered = isMastered("kana", item.id);
      const maskCharClass = state.maskKanaChar ? "is-masked" : "";
      const maskRomajiClass = state.maskKanaRomaji ? "is-masked" : "";

      rowsHtml.push(`
        <tr class="${mastered ? "row-mastered" : ""}">
          <td class="col-check">
            <input type="checkbox" class="master-checkbox" data-kana-id="${item.id}" ${mastered ? "checked" : ""} aria-label="标记 ${item.hira} 已掌握" />
          </td>
          <td class="col-hira ${maskCharClass}" data-reveal-cell><span class="kana-glyph maskable">${item.hira}</span></td>
          <td class="kata-col ${maskCharClass}" data-reveal-cell><span class="kata-glyph maskable">${item.kata}</span></td>
          <td class="col-romaji ${maskRomajiClass}" data-reveal-cell><span class="romaji-badge maskable">${escapeHtml(item.romaji)}</span></td>
          <td class="col-origin">
            <span class="origin-char">${escapeHtml(item.hiraOrigin)}</span>
            <span class="origin-sub">片：${escapeHtml(item.kataOrigin)}</span>
          </td>
          <td class="col-tip">${escapeHtml(item.tip)}</td>
          <td class="col-sample">
            <div class="sample-word">
              <span class="sample-jp" data-speak="${escapeHtml(item.sampleJp)}" title="点击朗读">${escapeHtml(item.sampleJp)}</span>
              <span class="sample-cn">${escapeHtml(item.sampleCn)}</span>
            </div>
          </td>
          <td class="col-audio"><button class="speak-btn" data-speak="${item.hira}" title="朗读 ${item.hira}">🔊</button></td>
        </tr>
      `);
    });

    tbody.innerHTML =
      rowsHtml.length > 0
        ? rowsHtml.join("")
        : `<tr><td colspan="8" style="text-align:center;padding:2rem;color:#686258;">没有找到匹配的假名</td></tr>`;
  }

  function renderConfusableAndExtended() {
    document.getElementById("confusableGrid").innerHTML = window.KANA_CONFUSABLE.map(
      (group) => `
      <article class="confusable-card">
        <div class="confusable-head">
          <span class="confusable-title">${escapeHtml(group.title)}</span>
          <span style="font-size:0.78rem;color:#686258;">点假名听发音</span>
        </div>
        <div class="confusable-items">
          ${group.items
            .map(
              (it) => `
            <div class="confusable-item">
              <div class="confusable-char" data-speak="${it.char}" title="点击发音">${it.char}</div>
              <div class="confusable-info">
                <strong>${it.romaji} · 字源「${it.origin}」</strong>
                <p>${escapeHtml(it.note)}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </article>
    `
    ).join("");

    document.getElementById("dakutenGrid").innerHTML = window.KANA_DAKUTEN.map(
      (it) => `
      <div class="mini-kana-card" data-speak="${it.hira}" title="点击听发音">
        <div><span class="mini-kana-main">${it.hira}</span><span class="mini-kana-kata">${it.kata}</span></div>
        <div class="mini-kana-romaji">${it.romaji}</div>
      </div>
    `
    ).join("");

    document.getElementById("yoonGrid").innerHTML = window.KANA_YOON.map(
      (it) => `
      <div class="mini-kana-card" data-speak="${it.hira}" title="点击听发音">
        <div><span class="mini-kana-main">${it.hira}</span><span class="mini-kana-kata">${it.kata}</span></div>
        <div class="mini-kana-romaji">${it.romaji}</div>
      </div>
    `
    ).join("");
  }

  // ==================== 分级单词库渲染 ====================
  function getFilteredLevelVocab() {
    if (state.vocabLevel === "ALL") return window.JLPT.vocab;
    return window.JLPT.vocab.filter((v) => v.level === state.vocabLevel);
  }

  function renderVocabLevelBar() {
    const bar = document.getElementById("vocabLevelBar");
    const buttons = [
      `<span class="level-bar-label">选择等级：</span>`,
      `<button class="level-pill ${state.vocabLevel === "ALL" ? "active" : ""}" data-vlevel="ALL">全部（11,055）</button>`,
      ...window.JLPT_LEVELS.map((lv) => {
        return `<button class="level-pill ${state.vocabLevel === lv.id ? "active" : ""}" data-vlevel="${lv.id}">${lv.id}（${lv.vocabCount}）</button>`;
      })
    ];
    bar.innerHTML = buttons.join("");

    // 考频下拉框仅在 N3 / N2 / N1 / ALL 时显示
    const freqEl = document.getElementById("vocabFreqFilter");
    const lvCfg = window.JLPT_LEVELS.find((l) => l.id === state.vocabLevel);
    const showFreq = state.vocabLevel === "ALL" || Boolean(lvCfg?.hasFreq);
    freqEl.classList.toggle("hidden", !showFreq);
    if (!showFreq) {
      state.vocabFreq = "all";
      freqEl.value = "all";
    }
  }

  function renderVocabCategories() {
    const bar = document.getElementById("vocabCategoryBar");
    const baseList = getFilteredLevelVocab();
    const counts = new Map();
    baseList.forEach((v) => counts.set(v.cat, (counts.get(v.cat) || 0) + 1));

    const visibleCats = window.JLPT_CATEGORIES.filter((c) => c.id === "all" || (counts.get(c.id) || 0) > 0);
    if (state.vocabCategory !== "all" && !counts.get(state.vocabCategory)) {
      state.vocabCategory = "all";
    }

    bar.innerHTML = visibleCats
      .map((cat) => {
        const count = cat.id === "all" ? baseList.length : counts.get(cat.id) || 0;
        return `
        <button class="filter-pill ${state.vocabCategory === cat.id ? "active" : ""}" data-cat="${cat.id}">
          ${escapeHtml(cat.name)}（${count}）
        </button>
      `;
      })
      .join("");
  }

  function renderVocabTable() {
    const tbody = document.getElementById("vocabTableBody");
    const table = document.getElementById("vocabTable");
    const empty = document.getElementById("vocabEmptyState");
    const pager = document.getElementById("vocabPagination");

    table.classList.toggle("hide-examples", !state.showExamples);
    table.classList.toggle("hide-romaji", !state.showRomaji);

    const q = state.vocabSearch.trim().toLowerCase();
    const baseList = getFilteredLevelVocab();
    const list = baseList.filter((item) => {
      if (state.vocabCategory !== "all" && item.cat !== state.vocabCategory) return false;
      if (state.vocabFreq !== "all" && item.freq !== state.vocabFreq) return false;
      const mastered = isMastered("vocab", item.id);
      if (state.vocabStatus === "mastered" && !mastered) return false;
      if (state.vocabStatus === "unmastered" && mastered) return false;
      if (state.vocabStatus === "wrong" && getWrongCount("vocab", item.id) === 0) return false;
      if (!q) return true;
      return item._search.includes(q);
    });

    if (list.length === 0) {
      tbody.innerHTML = "";
      pager.classList.add("hidden");
      empty.classList.remove("hidden");
      if (baseList.length === 0 && state.vocabLevel !== "ALL") {
        empty.innerHTML = `<strong>${state.vocabLevel} 词库已预留好接口</strong><br/>随时可在 <code>data/${state.vocabLevel.toLowerCase()}/vocab.js</code> 中按模板追加词条，或告诉我直接帮你填充 ${state.vocabLevel} 词库！`;
      } else if (state.vocabStatus === "wrong") {
        empty.textContent = "目前还没有错题记录，去「随堂测验」刷一轮，答错的词会自动收录到这里。";
      } else {
        empty.textContent = "没有找到匹配的单词，试试换个关键词、分类或等级吧。";
      }
      return;
    }

    empty.classList.add("hidden");
    const pageSize = state.vocabPageSize === "all" ? list.length : state.vocabPageSize;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (state.vocabPage > totalPages) state.vocabPage = totalPages;
    const startIdx = (state.vocabPage - 1) * pageSize;
    const pageItems = list.slice(startIdx, startIdx + pageSize);

    const maskKanaClass = state.maskVocabKana ? "is-masked" : "";
    const maskMeaningClass = state.maskVocabMeaning ? "is-masked" : "";

    tbody.innerHTML = pageItems
      .map((item) => {
        const mastered = isMastered("vocab", item.id);
        const wrongCount = getWrongCount("vocab", item.id);
        const speakWord = item.kana.split("/")[0].trim();
        return `
        <tr class="${mastered ? "row-mastered" : ""}">
          <td class="col-check">
            <input type="checkbox" class="master-checkbox" data-vocab-id="${escapeHtml(item.id)}" ${mastered ? "checked" : ""} aria-label="标记 ${escapeHtml(item.kana)} 已掌握" />
          </td>
          <td class="col-level">
            <span class="level-badge level-${item.level}">${item.level}</span>
            ${item.freq ? `<br/><span class="freq-badge freq-${item.freq}">${item.freq}</span>` : ""}
          </td>
          <td class="col-word ${maskKanaClass}" data-reveal-cell>
            <div class="word-cell-flex">
              <div class="maskable">
                <div class="word-head-row">
                  <span class="word-kana">${escapeHtml(item.kana)}</span>
                  ${item.accent ? `<span class="accent-chip" title="东京音声调核">${escapeHtml(item.accent)}</span>` : ""}
                  ${wrongCount > 0 ? `<span class="wrong-tag" title="测验答错次数">错 ${wrongCount}</span>` : ""}
                </div>
                <span class="word-romaji">${escapeHtml(item.romaji)}</span>
              </div>
              <button class="speak-btn speak-word-btn" data-speak="${escapeHtml(speakWord)}" title="朗读单词">🔊</button>
            </div>
          </td>
          <td class="col-kanji">${item.kanji && item.kanji !== "—" ? `<span class="word-kanji">${escapeHtml(item.kanji)}</span>` : ""}</td>
          <td class="col-pos"><span class="pos-tag">${escapeHtml(item.pos)}</span></td>
          <td class="col-meaning ${maskMeaningClass}" data-reveal-cell>
            <div class="maskable">
              <span class="meaning-text">${escapeHtml(item.cn)}</span>
              ${item.note ? `<div class="item-note">💡 ${escapeHtml(item.note)}</div>` : ""}
            </div>
          </td>
          <td class="example-col">
            <div class="example-box">
              <div>
                <div class="example-jp">${escapeHtml(item.exJp)}</div>
                <div class="example-reading">${escapeHtml(item.exRead)}</div>
                <div class="example-cn">${escapeHtml(item.exCn)}</div>
              </div>
              <button class="speak-btn" data-speak="${escapeHtml(item.exJp)}" title="朗读例句">🔊</button>
            </div>
          </td>
        </tr>
      `;
      })
      .join("");

    pager.classList.remove("hidden");
    const endIdx = Math.min(startIdx + pageItems.length, list.length);
    pager.innerHTML = `
      <div>当前显示第 <strong>${startIdx + 1} – ${endIdx}</strong> 条，共 <strong>${list.length}</strong> 个匹配单词</div>
      <div class="pagination-actions">
        <button class="page-btn" data-page-act="prev" ${state.vocabPage <= 1 ? "disabled" : ""}>← 上一页</button>
        <span>第 ${state.vocabPage} / ${totalPages} 页</span>
        <button class="page-btn" data-page-act="next" ${state.vocabPage >= totalPages ? "disabled" : ""}>下一页 →</button>
        <button class="page-btn ${state.vocabPageSize === 50 ? "active" : ""}" data-page-size="50">每页 50</button>
        <button class="page-btn ${state.vocabPageSize === "all" ? "active" : ""}" data-page-size="all">显示全部</button>
      </div>
    `;
  }

  // ==================== 分级语法库渲染 ====================
  function getFilteredLevelGrammar() {
    if (state.grammarLevel === "ALL") return window.JLPT.grammar;
    return window.JLPT.grammar.filter((g) => g.level === state.grammarLevel);
  }

  function renderGrammarLevelBar() {
    const bar = document.getElementById("grammarLevelBar");
    const totalG = window.JLPT_LEVELS.reduce((s, lv) => s + (lv.grammarCount || 0), 0);
    const buttons = [
      `<span class="level-bar-label">选择等级：</span>`,
      `<button class="level-pill ${state.grammarLevel === "ALL" ? "active" : ""}" data-glevel="ALL">全部（${totalG}）</button>`,
      ...window.JLPT_LEVELS.map((lv) => {
        return `<button class="level-pill ${state.grammarLevel === lv.id ? "active" : ""}" data-glevel="${lv.id}">${lv.id}（${lv.grammarCount}）</button>`;
      })
    ];
    bar.innerHTML = buttons.join("");
  }

  function renderGrammarCategoryOptions() {
    const sel = document.getElementById("grammarCatFilter");
    const cats = [...new Set(getFilteredLevelGrammar().map((g) => g.category))];
    if (state.grammarCategory !== "all" && !cats.includes(state.grammarCategory)) {
      state.grammarCategory = "all";
    }
    sel.innerHTML = [
      `<option value="all">全部语法分类（${getFilteredLevelGrammar().length}）</option>`,
      ...cats.map((c) => `<option value="${escapeHtml(c)}" ${state.grammarCategory === c ? "selected" : ""}>${escapeHtml(c)}</option>`)
    ].join("");
  }

  function renderGrammarTable() {
    const tbody = document.getElementById("grammarTableBody");
    const empty = document.getElementById("grammarEmptyState");
    const pager = document.getElementById("grammarPagination");
    const q = state.grammarSearch.trim().toLowerCase();
    const baseList = getFilteredLevelGrammar();

    const list = baseList.filter((item) => {
      if (state.grammarCategory !== "all" && item.category !== state.grammarCategory) return false;
      const mastered = isMastered("grammar", item.id);
      if (state.grammarStatus === "mastered" && !mastered) return false;
      if (state.grammarStatus === "unmastered" && mastered) return false;
      if (!q) return true;
      return item._search.includes(q);
    });

    if (list.length === 0) {
      tbody.innerHTML = "";
      pager.classList.add("hidden");
      empty.classList.remove("hidden");
      empty.textContent = "没有找到匹配的语法条目，试试换个关键词或分类吧。";
      return;
    }

    empty.classList.add("hidden");
    const pageSize = state.grammarPageSize === "all" ? list.length : state.grammarPageSize;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (state.grammarPage > totalPages) state.grammarPage = totalPages;
    const startIdx = (state.grammarPage - 1) * pageSize;
    const pageItems = list.slice(startIdx, startIdx + pageSize);

    const maskClass = state.maskGrammarMeaning ? "is-masked" : "";

    tbody.innerHTML = pageItems
      .map((item) => {
        const mastered = isMastered("grammar", item.id);
        const exList = item.examples && item.examples.length > 0 ? item.examples : [[item.exJp, item.exCn]];
        const [mainJp, mainCn] = exList[0] || ["", ""];
        const extraEx = exList.slice(1);
        const moreHtml =
          extraEx.length > 0
            ? `
          <details class="more-examples">
            <summary>更多例句（+${extraEx.length}）</summary>
            <div class="more-examples-list">
              ${extraEx
                .map(
                  ([ej, ec]) => `
                <div class="more-example-item">
                  <div>
                    <div class="example-jp">${escapeHtml(ej)}</div>
                    <div class="example-cn">${escapeHtml(ec)}</div>
                  </div>
                  <button class="speak-btn" data-speak="${escapeHtml(ej)}" title="朗读例句">🔊</button>
                </div>
              `
                )
                .join("")}
            </div>
          </details>
        `
            : "";

        return `
        <tr class="${mastered ? "row-mastered" : ""}">
          <td class="col-check">
            <input type="checkbox" class="master-checkbox" data-grammar-id="${escapeHtml(item.id)}" ${mastered ? "checked" : ""} aria-label="标记 ${escapeHtml(item.pattern)} 已掌握" />
          </td>
          <td class="col-level">
            <span class="level-badge level-${item.level}">${item.level}</span>
            ${item.freq ? `<br/><span class="star-freq" title="考频星级">${escapeHtml(item.freq)}</span>` : ""}
          </td>
          <td class="col-pattern">
            <div>
              <span class="grammar-pattern">${escapeHtml(item.pattern)}</span>
              <span class="grammar-cat-tag">${escapeHtml(item.category)}</span>
            </div>
            ${item.connection ? `<div class="grammar-conn">接续：${escapeHtml(item.connection)}</div>` : ""}
          </td>
          <td class="col-gmeaning ${maskClass}" data-reveal-cell>
            <div class="maskable">
              <span class="meaning-text">${escapeHtml(item.meaning)}</span>
              ${item.note ? `<div class="item-note">💡 ${escapeHtml(item.note)}</div>` : ""}
            </div>
          </td>
          <td class="col-gexample">
            <div class="example-box">
              <div>
                <div class="example-jp">${escapeHtml(mainJp)}</div>
                ${item.exRead ? `<div class="example-reading">${escapeHtml(item.exRead)}</div>` : ""}
                <div class="example-cn">${escapeHtml(mainCn)}</div>
              </div>
              <button class="speak-btn" data-speak="${escapeHtml(mainJp)}" title="朗读例句">🔊</button>
            </div>
            ${moreHtml}
          </td>
        </tr>
      `;
      })
      .join("");

    pager.classList.remove("hidden");
    const endIdx = Math.min(startIdx + pageItems.length, list.length);
    pager.innerHTML = `
      <div>当前显示第 <strong>${startIdx + 1} – ${endIdx}</strong> 条，共 <strong>${list.length}</strong> 条匹配语法</div>
      <div class="pagination-actions">
        <button class="page-btn" data-gpage-act="prev" ${state.grammarPage <= 1 ? "disabled" : ""}>← 上一页</button>
        <span>第 ${state.grammarPage} / ${totalPages} 页</span>
        <button class="page-btn" data-gpage-act="next" ${state.grammarPage >= totalPages ? "disabled" : ""}>下一页 →</button>
        <button class="page-btn ${state.grammarPageSize === 50 ? "active" : ""}" data-gpage-size="50">每页 50</button>
        <button class="page-btn ${state.grammarPageSize === "all" ? "active" : ""}" data-gpage-size="all">显示全部</button>
      </div>
    `;
  }

  // ==================== 随堂测验（支持分等级 + 错题本） ====================
  function initQuizLevelOptions() {
    const levelEl = document.getElementById("quizLevel");
    levelEl.innerHTML = [
      ...window.JLPT_LEVELS.map((lv) => `<option value="${lv.id}">等级：${lv.id}</option>`),
      `<option value="ALL">全部已加载等级</option>`
    ].join("");
  }

  function updateQuizControls() {
    const mode = document.getElementById("quizMode").value;
    const levelEl = document.getElementById("quizLevel");
    const scopeEl = document.getElementById("quizScope");
    const prevScope = scopeEl.value;
    const isKana = mode === "kana-to-romaji" || mode === "romaji-to-kana";

    levelEl.classList.toggle("hidden", isKana);

    if (isKana) {
      scopeEl.innerHTML = `
        <option value="all">全部假名（46）</option>
        <option value="day1">仅 Day 1 假名</option>
        <option value="day2">仅 Day 2 假名</option>
        <option value="day3">仅 Day 3 假名</option>
        <option value="day4">仅 Day 4 假名</option>
      `;
    } else {
      const lv = levelEl.value;
      const lvPool = lv === "ALL" ? window.JLPT.vocab : window.JLPT.vocab.filter((v) => v.level === lv);
      const catsInPool = new Set(lvPool.map((v) => v.cat));
      const catOpts = window.JLPT_CATEGORIES.filter((c) => c.id !== "all" && catsInPool.has(c.id))
        .map((c) => `<option value="cat:${c.id}">场景：${escapeHtml(c.name)}</option>`)
        .join("");
      const wrongNum = lvPool.filter((v) => getWrongCount("vocab", v.id) > 0).length;
      scopeEl.innerHTML = `
        <option value="all">全部单词（${lvPool.length}）</option>
        <option value="unmastered">仅抽查未掌握</option>
        <option value="wrong">仅抽查错题本（${wrongNum}）</option>
        ${catOpts}
      `;
    }

    if ([...scopeEl.options].some((o) => o.value === prevScope)) {
      scopeEl.value = prevScope;
    }
  }

  async function startQuiz() {
    const mode = document.getElementById("quizMode").value;
    const isKanaQuiz = mode === "kana-to-romaji" || mode === "romaji-to-kana";
    const level = document.getElementById("quizLevel").value;

    if (!isKanaQuiz) {
      await ensureLevelLoaded(level);
      updateQuizControls();
    }

    const scope = document.getElementById("quizScope").value;
    state.quiz.mode = mode;
    state.quiz.level = level;
    state.quiz.scope = scope;
    state.quiz.index = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;

    if (isKanaQuiz) {
      const pool = window.KANA_LIST.filter((k) => {
        if (scope === "day1") return k.day === 1;
        if (scope === "day2") return k.day === 2;
        if (scope === "day3") return k.day === 3;
        if (scope === "day4") return k.day === 4;
        return true;
      });
      const chosen = shuffle(pool).slice(0, Math.min(10, pool.length));
      state.quiz.questions = chosen.map((item) => {
        const distractors = shuffle(window.KANA_LIST.filter((d) => d.id !== item.id)).slice(0, 3);
        const options = shuffle([item, ...distractors]);
        if (mode === "kana-to-romaji") {
          return {
            bucket: "kana",
            itemId: item.id,
            prompt: item.hira,
            sub: `片假名：${item.kata}`,
            speak: item.hira,
            correctVal: item.romaji,
            options: options.map((o) => ({ label: o.romaji, val: o.romaji })),
            hint: `字源「${item.hiraOrigin}」· ${item.tip}（例词：${item.sampleJp} = ${item.sampleCn}）`
          };
        }
        return {
          bucket: "kana",
          itemId: item.id,
          prompt: item.romaji,
          sub: "请选择对应的平假名",
          speak: item.hira,
          correctVal: item.hira,
          options: options.map((o) => ({ label: o.hira, val: o.hira })),
          hint: `字源「${item.hiraOrigin}」· ${item.tip}`
        };
      });
    } else {
      const levelPool = level === "ALL" ? window.JLPT.vocab : window.JLPT.vocab.filter((v) => v.level === level);
      let pool = levelPool;
      if (scope === "unmastered") {
        pool = levelPool.filter((v) => !isMastered("vocab", v.id));
        if (pool.length === 0) pool = levelPool;
      } else if (scope === "wrong") {
        pool = levelPool.filter((v) => getWrongCount("vocab", v.id) > 0);
        if (pool.length === 0) {
          showToast("当前范围暂无错题，已自动切换为全词库抽查。");
          pool = levelPool;
        }
      } else if (scope.startsWith("cat:")) {
        const catId = scope.slice(4);
        pool = levelPool.filter((v) => v.cat === catId);
      }

      const distractorPool = window.JLPT.vocab;
      const chosen = shuffle(pool).slice(0, Math.min(10, pool.length));
      state.quiz.questions = chosen.map((item) => {
        const distractors = shuffle(distractorPool.filter((d) => d.id !== item.id && d.cn !== item.cn)).slice(0, 3);
        const options = shuffle([item, ...distractors]);
        const wordSpeak = item.kana.split("/")[0].trim();
        if (mode === "vocab-to-cn") {
          return {
            bucket: "vocab",
            itemId: item.id,
            prompt: item.kana,
            sub: `[${item.level}] ${item.kanji !== "—" ? `汉字：${item.kanji} · ` : ""}${item.romaji}`,
            speak: wordSpeak,
            correctVal: item.cn,
            options: options.map((o) => ({ label: o.cn, val: o.cn })),
            hint: `例句：${item.exJp}（${item.exCn}）`
          };
        }
        return {
          bucket: "vocab",
          itemId: item.id,
          prompt: item.cn,
          sub: `[${item.level}] 词性：${item.pos}`,
          speak: wordSpeak,
          correctVal: item.kana,
          options: options.map((o) => ({
            label: o.kanji !== "—" ? `${o.kana}（${o.kanji}）` : o.kana,
            val: o.kana
          })),
          hint: `读音：${item.romaji} · 例句：${item.exJp}`
        };
      });
    }

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const qState = state.quiz;
    const total = qState.questions.length;
    const progressEl = document.getElementById("quizProgress");
    const scoreEl = document.getElementById("quizScore");
    const promptEl = document.getElementById("quizPrompt");
    const subEl = document.getElementById("quizSubprompt");
    const speakBtn = document.getElementById("quizSpeakBtn");
    const optsEl = document.getElementById("quizOptions");
    const fbEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("quizNextBtn");

    scoreEl.textContent = `得分：${qState.score}`;

    if (total === 0) {
      progressEl.textContent = "暂无可测题目";
      promptEl.textContent = "—";
      subEl.textContent = "当前等级尚未填充词条，请先选择 N5 或 N4。";
      speakBtn.classList.add("hidden");
      optsEl.innerHTML = "";
      fbEl.classList.add("hidden");
      nextBtn.classList.add("hidden");
      return;
    }

    if (qState.index >= total) {
      progressEl.textContent = "本轮完成！";
      promptEl.textContent = `${qState.score} / ${total}`;
      subEl.textContent =
        qState.score === total
          ? "全对！掌握得非常稳！"
          : qState.score >= Math.ceil(total * 0.7)
          ? "很不错，答错的题已自动收进错题本。"
          : "刚开始忘很正常，错题已自动收录，多刷两轮就顺了！";
      speakBtn.classList.add("hidden");
      optsEl.innerHTML = "";
      fbEl.classList.add("hidden");
      nextBtn.classList.add("hidden");
      updateStats();
      return;
    }

    const q = qState.questions[qState.index];
    qState.answered = false;
    progressEl.textContent = `第 ${qState.index + 1} / ${total} 题`;
    promptEl.textContent = q.prompt;
    subEl.textContent = q.sub;
    speakBtn.classList.remove("hidden");
    speakBtn.dataset.speak = q.speak;

    fbEl.classList.add("hidden");
    nextBtn.classList.add("hidden");

    optsEl.innerHTML = q.options
      .map((opt) => `<button class="quiz-opt" data-val="${escapeHtml(opt.val)}">${escapeHtml(opt.label)}</button>`)
      .join("");
  }

  function handleQuizAnswer(btn) {
    const qState = state.quiz;
    if (qState.answered) return;
    qState.answered = true;

    const q = qState.questions[qState.index];
    const picked = btn.dataset.val;
    const isCorrect = picked === q.correctVal;

    if (isCorrect) {
      qState.score += 1;
    } else {
      recordWrong(q.bucket, q.itemId);
      updateStats();
    }

    document.querySelectorAll(".quiz-opt").forEach((b) => {
      b.disabled = true;
      if (b.dataset.val === q.correctVal) {
        b.classList.add("correct");
      } else if (b === btn && !isCorrect) {
        b.classList.add("wrong");
      }
    });

    document.getElementById("quizScore").textContent = `得分：${qState.score}`;
    const fbEl = document.getElementById("quizFeedback");
    fbEl.innerHTML = `${
      isCorrect
        ? "✅ <strong>答对了！</strong>"
        : `❌ <strong>正确答案：${escapeHtml(q.correctVal)}</strong>（已加入错题本）`
    }<br/>${escapeHtml(q.hint)}`;
    fbEl.classList.remove("hidden");
    document.getElementById("quizNextBtn").classList.remove("hidden");
  }

  function refreshAllViews() {
    renderKanaTable();
    renderVocabLevelBar();
    renderVocabCategories();
    renderVocabTable();
    renderGrammarLevelBar();
    renderGrammarCategoryOptions();
    renderGrammarTable();
    updateStats();
  }

  // ==================== 事件绑定 ====================
  function bindEvents() {
    // 顶部导航
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("brandHome").addEventListener("click", () => switchTab("overview"));
    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jump));
    });

    // 夜间模式切换
    const themeBtn = document.getElementById("themeToggle");
    const syncThemeBtn = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      if (themeBtn) {
        themeBtn.textContent = dark ? "☀️" : "🌙";
        themeBtn.title = dark ? "切换日间模式" : "切换夜间模式";
      }
      const meta = document.getElementById("metaThemeColor");
      if (meta) meta.content = dark ? "#15171a" : "#f8f5ee";
    };
    syncThemeBtn();
    themeBtn?.addEventListener("click", () => {
      const nextDark = document.documentElement.dataset.theme !== "dark";
      if (nextDark) document.documentElement.dataset.theme = "dark";
      else delete document.documentElement.dataset.theme;
      try {
        localStorage.setItem("jlpt_theme", nextDark ? "dark" : "light");
      } catch {}
      syncThemeBtn();
    });

    // 语速与进度备份
    document.getElementById("speedToggle").addEventListener("click", (e) => {
      state.speechRate = state.speechRate === 1.0 ? 0.75 : 1.0;
      e.currentTarget.textContent = state.speechRate === 1.0 ? "🔊 1x" : "🔊 0.75x";
      showToast(state.speechRate === 1.0 ? "已切换为正常语速 (1x)" : "已切换为慢速朗读 (0.75x)");
    });
    document.getElementById("exportBackupBtn").addEventListener("click", exportBackup);
    document.getElementById("importBackupBtn").addEventListener("click", () => {
      document.getElementById("importBackupInput").click();
    });
    document.getElementById("importBackupInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) importBackupFile(file);
      e.target.value = "";
    });

    // 总览等级卡片点击直达
    document.getElementById("overviewLevelsGrid").addEventListener("click", async (e) => {
      const card = e.target.closest("[data-open-level]");
      if (!card) return;
      state.vocabLevel = card.dataset.openLevel;
      state.vocabCategory = "all";
      state.vocabPage = 1;
      await switchTab("vocab");
    });

    // 五十音事件
    document.getElementById("kanaSubtabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".subtab-btn");
      if (!btn) return;
      state.kanaView = btn.dataset.kanaview;
      document.querySelectorAll("#kanaSubtabs .subtab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      ["basic", "confusable", "extended"].forEach((v) => {
        document.getElementById(`kana-view-${v}`).classList.toggle("hidden", v !== state.kanaView);
      });
    });
    document.getElementById("kanaDayFilters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.kanaDay = btn.dataset.day;
      document.querySelectorAll("#kanaDayFilters .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderKanaTable();
    });
    document.getElementById("toggleKatakana").addEventListener("change", (e) => {
      state.showKatakana = e.target.checked;
      renderKanaTable();
    });
    document.getElementById("maskKanaChar").addEventListener("change", (e) => {
      state.maskKanaChar = e.target.checked;
      renderKanaTable();
    });
    document.getElementById("maskKanaRomaji").addEventListener("change", (e) => {
      state.maskKanaRomaji = e.target.checked;
      renderKanaTable();
    });
    document.getElementById("kanaSearch").addEventListener(
      "input",
      debounce((e) => {
        state.kanaSearch = e.target.value;
        renderKanaTable();
      })
    );

    // 单词库事件
    document.getElementById("vocabLevelBar").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-vlevel]");
      if (!btn) return;
      state.vocabLevel = btn.dataset.vlevel;
      state.vocabCategory = "all";
      state.vocabFreq = "all";
      document.getElementById("vocabFreqFilter").value = "all";
      state.vocabPage = 1;
      if (!window.JLPT.loadedLevels.has(state.vocabLevel)) {
        showToast(`正在加载 ${state.vocabLevel === "ALL" ? "全等级" : state.vocabLevel} 词库...`);
      }
      await ensureLevelLoaded(state.vocabLevel);
      renderVocabLevelBar();
      renderVocabCategories();
      renderVocabTable();
      updateStats();
    });
    document.getElementById("vocabFreqFilter").addEventListener("change", (e) => {
      state.vocabFreq = e.target.value;
      state.vocabPage = 1;
      renderVocabTable();
    });
    document.getElementById("vocabCategoryBar").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.vocabCategory = btn.dataset.cat;
      state.vocabPage = 1;
      renderVocabCategories();
      renderVocabTable();
    });
    document.getElementById("vocabSearch").addEventListener(
      "input",
      debounce((e) => {
        state.vocabSearch = e.target.value;
        state.vocabPage = 1;
        renderVocabTable();
      })
    );
    document.getElementById("vocabStatusFilter").addEventListener("change", (e) => {
      state.vocabStatus = e.target.value;
      state.vocabPage = 1;
      renderVocabTable();
    });
    document.getElementById("vocabPagination").addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-page-act]");
      if (actBtn) {
        if (actBtn.dataset.pageAct === "prev" && state.vocabPage > 1) state.vocabPage -= 1;
        if (actBtn.dataset.pageAct === "next") state.vocabPage += 1;
        renderVocabTable();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const sizeBtn = e.target.closest("[data-page-size]");
      if (sizeBtn) {
        state.vocabPageSize = sizeBtn.dataset.pageSize === "all" ? "all" : Number(sizeBtn.dataset.pageSize);
        state.vocabPage = 1;
        renderVocabTable();
      }
    });
    document.getElementById("toggleExamples").addEventListener("change", (e) => {
      state.showExamples = e.target.checked;
      renderVocabTable();
    });
    document.getElementById("maskVocabKana").addEventListener("change", (e) => {
      state.maskVocabKana = e.target.checked;
      renderVocabTable();
    });
    document.getElementById("maskVocabMeaning").addEventListener("change", (e) => {
      state.maskVocabMeaning = e.target.checked;
      renderVocabTable();
    });
    document.getElementById("toggleRomaji").addEventListener("change", (e) => {
      state.showRomaji = e.target.checked;
      renderVocabTable();
    });

    // 语法库事件
    document.getElementById("grammarLevelBar").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-glevel]");
      if (!btn) return;
      state.grammarLevel = btn.dataset.glevel;
      state.grammarCategory = "all";
      state.grammarPage = 1;
      if (!window.JLPT.loadedLevels.has(state.grammarLevel)) {
        showToast(`正在加载 ${state.grammarLevel === "ALL" ? "全等级" : state.grammarLevel} 语法库...`);
      }
      await ensureLevelLoaded(state.grammarLevel);
      renderGrammarLevelBar();
      renderGrammarCategoryOptions();
      renderGrammarTable();
      updateStats();
    });
    document.getElementById("grammarSearch").addEventListener(
      "input",
      debounce((e) => {
        state.grammarSearch = e.target.value;
        state.grammarPage = 1;
        renderGrammarTable();
      })
    );
    document.getElementById("grammarCatFilter").addEventListener("change", (e) => {
      state.grammarCategory = e.target.value;
      state.grammarPage = 1;
      renderGrammarTable();
    });
    document.getElementById("grammarStatusFilter").addEventListener("change", (e) => {
      state.grammarStatus = e.target.value;
      state.grammarPage = 1;
      renderGrammarTable();
    });
    document.getElementById("grammarPagination").addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-gpage-act]");
      if (actBtn) {
        if (actBtn.dataset.gpageAct === "prev" && state.grammarPage > 1) state.grammarPage -= 1;
        if (actBtn.dataset.gpageAct === "next") state.grammarPage += 1;
        renderGrammarTable();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const sizeBtn = e.target.closest("[data-gpage-size]");
      if (sizeBtn) {
        state.grammarPageSize = sizeBtn.dataset.gpageSize === "all" ? "all" : Number(sizeBtn.dataset.gpageSize);
        state.grammarPage = 1;
        renderGrammarTable();
      }
    });
    document.getElementById("maskGrammarMeaning").addEventListener("change", (e) => {
      state.maskGrammarMeaning = e.target.checked;
      renderGrammarTable();
    });

    // 测验事件
    document.getElementById("quizMode").addEventListener("change", async () => {
      updateQuizControls();
      await startQuiz();
    });
    document.getElementById("quizLevel").addEventListener("change", async () => {
      await ensureLevelLoaded(document.getElementById("quizLevel").value);
      updateQuizControls();
      await startQuiz();
    });
    document.getElementById("quizScope").addEventListener("change", () => startQuiz());
    document.getElementById("quizRestartBtn").addEventListener("click", () => startQuiz());
    document.getElementById("quizOptions").addEventListener("click", (e) => {
      const opt = e.target.closest(".quiz-opt");
      if (opt) handleQuizAnswer(opt);
    });
    document.getElementById("quizNextBtn").addEventListener("click", () => {
      state.quiz.index += 1;
      renderQuizQuestion();
    });

    // 全局委托：发音、遮挡点开、掌握勾选
    document.body.addEventListener("click", (e) => {
      const speakEl = e.target.closest("[data-speak]");
      if (speakEl) {
        speakJapanese(speakEl.dataset.speak);
        return;
      }
      const revealCell = e.target.closest("[data-reveal-cell]");
      if (revealCell && revealCell.classList.contains("is-masked")) {
        revealCell.classList.toggle("revealed");
      }
    });

    document.body.addEventListener("change", (e) => {
      const cb = e.target;
      if (cb.dataset.kanaId) {
        setMastered("kana", cb.dataset.kanaId, cb.checked);
        cb.closest("tr")?.classList.toggle("row-mastered", cb.checked);
        updateStats();
      } else if (cb.dataset.vocabId) {
        setMastered("vocab", cb.dataset.vocabId, cb.checked);
        cb.closest("tr")?.classList.toggle("row-mastered", cb.checked);
        updateStats();
      } else if (cb.dataset.grammarId) {
        setMastered("grammar", cb.dataset.grammarId, cb.checked);
        cb.closest("tr")?.classList.toggle("row-mastered", cb.checked);
        updateStats();
      }
    });
  }

  // ==================== 启动初始化 ====================
  async function init() {
    initQuizLevelOptions();
    bindEvents();
    migrateLegacyProgressOnce();
    renderKanaTable();
    renderConfusableAndExtended();

    // 首屏仅按需加载 N5（802 词 + 40 核心语法，约 170 KB），秒速打开
    try {
      await ensureLevelLoaded("N5");
    } catch (err) {
      showToast("部分数据加载失败，请检查文件完整性");
    }

    refreshAllViews();
    updateQuizControls();
  }

  init();
})();
