// 完整 46 个平假名 + 片假名（按 4 天计划分组）+ 易混 6 组 + 浊音/半浊音/拗音
window.KANA_DAYS = {
  1: "Day 1：あ行 + か行 + さ行（15 个）",
  2: "Day 2：た行 + な行 + は行（15 个）",
  3: "Day 3：ま行 + や行 + ら行（13 个）",
  4: "Day 4：わ行 + 拨音（3 个）+ 易混巩固"
};

window.KANA_LIST = [
  // ===== Day 1 =====
  { id: "a", day: 1, hira: "あ", kata: "ア", romaji: "a", hiraOrigin: "安", kataOrigin: "阿", tip: "“安”字草书：先写一横一竖，再绕一圈", sampleJp: "あい", sampleCn: "爱" },
  { id: "i", day: 1, hira: "い", kata: "イ", romaji: "i", hiraOrigin: "以", kataOrigin: "伊", tip: "“以”的左右两笔：左长带勾，右短一撇；片假名像单人旁", sampleJp: "いぬ", sampleCn: "狗" },
  { id: "u", day: 1, hira: "う", kata: "ウ", romaji: "u", hiraOrigin: "宇", kataOrigin: "宇", tip: "宝盖头变成一点，下面弯腰（发音时嘴唇不要嘟圆）", sampleJp: "うみ", sampleCn: "大海" },
  { id: "e", day: 1, hira: "え", kata: "エ", romaji: "e", hiraOrigin: "衣", kataOrigin: "江", tip: "上面一点，下面像“元”字连笔；片假名就是“工”", sampleJp: "えき", sampleCn: "车站" },
  { id: "o", day: 1, hira: "お", kata: "オ", romaji: "o", hiraOrigin: "於", kataOrigin: "於", tip: "先写“十”再绕半圈，右上多一点（和 あ 区分）", sampleJp: "おちゃ", sampleCn: "茶" },

  { id: "ka", day: 1, hira: "か", kata: "カ", romaji: "ka", hiraOrigin: "加", kataOrigin: "加", tip: "左边“力”+ 右边一点（原“口”简化）；片假名就是“力”", sampleJp: "かさ", sampleCn: "雨伞" },
  { id: "ki", day: 1, hira: "き", kata: "キ", romaji: "ki", hiraOrigin: "幾", kataOrigin: "幾", tip: "两横 + 斜竖 + 下弧（像钥匙 key，手写上下断开）", sampleJp: "きのう", sampleCn: "昨天" },
  { id: "ku", day: 1, hira: "く", kata: "ク", romaji: "ku", hiraOrigin: "久", kataOrigin: "久", tip: "像小于号 <（哭 ku 的时候撇嘴）", sampleJp: "くるま", sampleCn: "汽车" },
  { id: "ke", day: 1, hira: "け", kata: "ケ", romaji: "ke", hiraOrigin: "計", kataOrigin: "介", tip: "左一竖（言字旁）+ 右边“十”的变体", sampleJp: "けさ", sampleCn: "今天早上" },
  { id: "ko", day: 1, hira: "こ", kata: "コ", romaji: "ko", hiraOrigin: "己", kataOrigin: "己", tip: "像“二”字上下两道微弧；片假名像缺左边的口", sampleJp: "ここ", sampleCn: "这里" },

  { id: "sa", day: 1, hira: "さ", kata: "サ", romaji: "sa", hiraOrigin: "左", kataOrigin: "散", tip: "比 き 少一横：一横 + 斜竖 + 下弧（手写上下断开）", sampleJp: "さくら", sampleCn: "樱花" },
  { id: "shi", day: 1, hira: "し", kata: "シ", romaji: "shi", hiraOrigin: "之", kataOrigin: "之", tip: "一笔竖弯，像一根“吸”管（注意不是小写的 ぃ）", sampleJp: "しろ", sampleCn: "白色" },
  { id: "su", day: 1, hira: "す", kata: "ス", romaji: "su", hiraOrigin: "寸", kataOrigin: "須", tip: "一横 + 竖下打圈再出头；读音偏扁嘴的“斯”而非圆嘴“苏”", sampleJp: "すし", sampleCn: "寿司" },
  { id: "se", day: 1, hira: "せ", kata: "セ", romaji: "se", hiraOrigin: "世", kataOrigin: "世", tip: "“世”字少一竖连笔（一横 + 右小竖 + 左竖弯）", sampleJp: "せかい", sampleCn: "世界" },
  { id: "so", day: 1, hira: "そ", kata: "ソ", romaji: "so", hiraOrigin: "曽", kataOrigin: "曽", tip: "一笔写成，像字母 Z 下面接个 C", sampleJp: "そら", sampleCn: "天空" },

  // ===== Day 2 =====
  { id: "ta", day: 2, hira: "た", kata: "タ", romaji: "ta", hiraOrigin: "太", kataOrigin: "多", tip: "左边“十”+ 右下“二”（读音接近“太”）；片假名是“夕”", sampleJp: "たべる", sampleCn: "吃" },
  { id: "chi", day: 2, hira: "ち", kata: "チ", romaji: "chi", hiraOrigin: "知", kataOrigin: "千", tip: "长得像阿拉伯数字 5（也是“七”反写）；片假名像“千”", sampleJp: "ちかい", sampleCn: "近的" },
  { id: "tsu", day: 2, hira: "つ", kata: "ツ", romaji: "tsu", hiraOrigin: "川", kataOrigin: "川", tip: "一道向右下的圆弧（像海啸浪花 / 弯弓）", sampleJp: "つき", sampleCn: "月亮" },
  { id: "te", day: 2, hira: "て", kata: "テ", romaji: "te", hiraOrigin: "天", kataOrigin: "天", tip: "一横接大 C，像“飞”字没有点", sampleJp: "てがみ", sampleCn: "信件" },
  { id: "to", day: 2, hira: "と", kata: "ト", romaji: "to", hiraOrigin: "止", kataOrigin: "止", tip: "一短斜竖 + 一个 C（像脚趾 toe）；片假名就是“卜”", sampleJp: "ともだち", sampleCn: "朋友" },

  { id: "na", day: 2, hira: "な", kata: "ナ", romaji: "na", hiraOrigin: "奈", kataOrigin: "奈", tip: "左上“十”+ 右上一点 + 下面打个小结", sampleJp: "なまえ", sampleCn: "名字" },
  { id: "ni", day: 2, hira: "に", kata: "ニ", romaji: "ni", hiraOrigin: "仁", kataOrigin: "二", tip: "左一竖（单人旁）+ 右边“二”（就是“仁”）；片假名就是“二”", sampleJp: "にほん", sampleCn: "日本" },
  { id: "nu", day: 2, hira: "ぬ", kata: "ヌ", romaji: "nu", hiraOrigin: "奴", kataOrigin: "奴", tip: "“奴”字草书，比 め 尾巴多打一个结；片假名像“又”", sampleJp: "いぬ", sampleCn: "狗" },
  { id: "ne", day: 2, hira: "ね", kata: "ネ", romaji: "ne", hiraOrigin: "祢", kataOrigin: "祢", tip: "左一竖 + 右边折下来往里打结（对比 わ/れ）", sampleJp: "ねこ", sampleCn: "猫" },
  { id: "no", day: 2, hira: "の", kata: "ノ", romaji: "no", hiraOrigin: "乃", kataOrigin: "乃", tip: "一笔绕个圆，最常见于“某某の店”（也像禁止符 NO）", sampleJp: "のむ", sampleCn: "喝" },

  { id: "ha", day: 2, hira: "は", kata: "ハ", romaji: "ha", hiraOrigin: "波", kataOrigin: "八", tip: "左一竖 + 右边一横 + 竖下打结；片假名就是“八”", sampleJp: "はな", sampleCn: "花" },
  { id: "hi", day: 2, hira: "ひ", kata: "ヒ", romaji: "hi", hiraOrigin: "比", kataOrigin: "比", tip: "一笔大 U 形，像“嘻嘻 hi”咧嘴笑；片假名像“匕”", sampleJp: "ひと", sampleCn: "人" },
  { id: "fu", day: 2, hira: "ふ", kata: "フ", romaji: "fu", hiraOrigin: "不", kataOrigin: "不", tip: "上一点 + 中间弯勾 + 左右各一点（发音不咬唇，轻轻吹气）", sampleJp: "ふゆ", sampleCn: "冬天" },
  { id: "he", day: 2, hira: "へ", kata: "ヘ", romaji: "he", hiraOrigin: "部", kataOrigin: "部", tip: "最简单：平片假名几乎一样，一笔小山坡", sampleJp: "へや", sampleCn: "房间" },
  { id: "ho", day: 2, hira: "ほ", kata: "ホ", romaji: "ho", hiraOrigin: "保", kataOrigin: "保", tip: "比 は 多一横：两横 + 打结，上面不出头（对比 ま）", sampleJp: "ほん", sampleCn: "书" },

  // ===== Day 3 =====
  { id: "ma", day: 3, hira: "ま", kata: "マ", romaji: "ma", hiraOrigin: "末", kataOrigin: "末", tip: "无左竖，两横 + 打结，上面出头（“末”草书）", sampleJp: "まち", sampleCn: "城镇" },
  { id: "mi", day: 3, hira: "み", kata: "ミ", romaji: "mi", hiraOrigin: "美", kataOrigin: "三", tip: "像数字 2 拉长 + 右边一撇；片假名像斜写的“三”", sampleJp: "みず", sampleCn: "水" },
  { id: "mu", day: 3, hira: "む", kata: "ム", romaji: "mu", hiraOrigin: "武", kataOrigin: "牟", tip: "一横 + 竖打结拐出去 + 右上一点（像牛头 哞 mu）", sampleJp: "むずかしい", sampleCn: "难的" },
  { id: "me", day: 3, hira: "め", kata: "メ", romaji: "me", hiraOrigin: "女", kataOrigin: "女", tip: "“女”字草书，结尾不打结（对比 ぬ）", sampleJp: "あめ", sampleCn: "雨" },
  { id: "mo", day: 3, hira: "も", kata: "モ", romaji: "mo", hiraOrigin: "毛", kataOrigin: "毛", tip: "先写竖弯钩再加两横（“毛”字少一撇）", sampleJp: "もの", sampleCn: "东西" },

  { id: "ya", day: 3, hira: "や", kata: "ヤ", romaji: "ya", hiraOrigin: "也", kataOrigin: "也", tip: "“也”字草书：弯弧 + 右上一点 + 左一长竖", sampleJp: "やま", sampleCn: "山" },
  { id: "yu", day: 3, hira: "ゆ", kata: "ユ", romaji: "yu", hiraOrigin: "由", kataOrigin: "由", tip: "像一条向左游的小鱼（读 yu）", sampleJp: "ゆき", sampleCn: "雪" },
  { id: "yo", day: 3, hira: "よ", kata: "ヨ", romaji: "yo", hiraOrigin: "与", kataOrigin: "與", tip: "右一短横 + 一竖下来打结（像“上”字下面打结）", sampleJp: "よる", sampleCn: "夜晚" },

  { id: "ra", day: 3, hira: "ら", kata: "ラ", romaji: "ra", hiraOrigin: "良", kataOrigin: "良", tip: "上面一点 + 下面像数字 5", sampleJp: "らいねん", sampleCn: "明年" },
  { id: "ri", day: 3, hira: "り", kata: "リ", romaji: "ri", hiraOrigin: "利", kataOrigin: "利", tip: "立刀旁 刂，左短右长", sampleJp: "りんご", sampleCn: "苹果" },
  { id: "ru", day: 3, hira: "る", kata: "ル", romaji: "ru", hiraOrigin: "留", kataOrigin: "流", tip: "像数字 3，尾巴往里打个结（对比 ろ）；片假名像“儿”", sampleJp: "くる", sampleCn: "来" },
  { id: "re", day: 3, hira: "れ", kata: "レ", romaji: "re", hiraOrigin: "礼", kataOrigin: "礼", tip: "左一竖 + 右边折下来往外翘（对比 わ/ね）", sampleJp: "れいぞうこ", sampleCn: "冰箱" },
  { id: "ro", day: 3, hira: "ろ", kata: "ロ", romaji: "ro", hiraOrigin: "呂", kataOrigin: "呂", tip: "像数字 3，尾巴不打结（对比 る）；片假名就是“口”", sampleJp: "ろく", sampleCn: "六" },

  // ===== Day 4 =====
  { id: "wa", day: 4, hira: "わ", kata: "ワ", romaji: "wa", hiraOrigin: "和", kataOrigin: "和", tip: "左一竖 + 右边折下来圆弧收尾（像大肚子，对比 れ/ね）", sampleJp: "わたし", sampleCn: "我" },
  { id: "wo", day: 4, hira: "を", kata: "ヲ", romaji: "o (wo)", hiraOrigin: "遠", kataOrigin: "乎", tip: "上面“十”弯下来 + 下面接大 C；现代日语只作宾语助词，读 o", sampleJp: "みずをのむ", sampleCn: "喝水" },
  { id: "n", day: 4, hira: "ん", kata: "ン", romaji: "n", hiraOrigin: "无", kataOrigin: "尓", tip: "像手写字母 h 或 n，一笔写完，作鼻音收尾", sampleJp: "にほん", sampleCn: "日本" }
];

// 最容易写混的 6 组
window.KANA_CONFUSABLE = [
  {
    title: "第 1 组：あ vs お",
    items: [
      { char: "あ", romaji: "a", origin: "安", note: "绕完圆圈就结束，右上没有点" },
      { char: "お", romaji: "o", origin: "於", note: "右上角多了一点（“於”的右边演变）" }
    ]
  },
  {
    title: "第 2 组：さ vs き",
    items: [
      { char: "さ", romaji: "sa", origin: "左", note: "只有【一横】，斜竖 + 下弧" },
      { char: "き", romaji: "ki", origin: "幾", note: "有【两横】，像带齿的钥匙 key" }
    ]
  },
  {
    title: "第 3 组：ぬ vs め",
    items: [
      { char: "ぬ", romaji: "nu", origin: "奴", note: "“奴”笔画更多，所以尾巴【多打一个结】" },
      { char: "め", romaji: "me", origin: "女", note: "“女”更简单，尾巴直接收笔【不打结】" }
    ]
  },
  {
    title: "第 4 组：る vs ろ",
    items: [
      { char: "る", romaji: "ru", origin: "留", note: "像数字 3，结尾往里【打个结】" },
      { char: "ろ", romaji: "ro", origin: "呂", note: "像数字 3，结尾干脆停住【不打结】" }
    ]
  },
  {
    title: "第 5 组：わ vs れ vs ね（三胞胎）",
    items: [
      { char: "わ", romaji: "wa", origin: "和", note: "右边圆润收尾，像【大肚子】" },
      { char: "れ", romaji: "re", origin: "礼", note: "右边往外翘，像【甩出一脚】" },
      { char: "ね", romaji: "ne", origin: "祢", note: "右边往里【打个结】" }
    ]
  },
  {
    title: "第 6 组：は vs ほ vs ま",
    items: [
      { char: "は", romaji: "ha", origin: "波", note: "有左竖 + 【一横】 + 打结" },
      { char: "ほ", romaji: "ho", origin: "保", note: "有左竖 + 【两横】，上方【不出头】" },
      { char: "ま", romaji: "ma", origin: "末", note: "【没有左竖】 + 两横 + 打结，上方【出头】" }
    ]
  }
];

// 浊音 & 半浊音（25 个）
window.KANA_DAKUTEN = [
  { hira: "が", kata: "ガ", romaji: "ga" }, { hira: "ぎ", kata: "ギ", romaji: "gi" }, { hira: "ぐ", kata: "グ", romaji: "gu" }, { hira: "げ", kata: "ゲ", romaji: "ge" }, { hira: "ご", kata: "ゴ", romaji: "go" },
  { hira: "ざ", kata: "ザ", romaji: "za" }, { hira: "じ", kata: "ジ", romaji: "ji" }, { hira: "ず", kata: "ズ", romaji: "zu" }, { hira: "ぜ", kata: "ゼ", romaji: "ze" }, { hira: "ぞ", kata: "ゾ", romaji: "zo" },
  { hira: "だ", kata: "ダ", romaji: "da" }, { hira: "ぢ", kata: "ヂ", romaji: "ji" }, { hira: "づ", kata: "ヅ", romaji: "zu" }, { hira: "で", kata: "デ", romaji: "de" }, { hira: "ど", kata: "ド", romaji: "do" },
  { hira: "ば", kata: "バ", romaji: "ba" }, { hira: "び", kata: "ビ", romaji: "bi" }, { hira: "ぶ", kata: "ブ", romaji: "bu" }, { hira: "べ", kata: "ベ", romaji: "be" }, { hira: "ぼ", kata: "ボ", romaji: "bo" },
  { hira: "ぱ", kata: "パ", romaji: "pa" }, { hira: "ぴ", kata: "ピ", romaji: "pi" }, { hira: "ぷ", kata: "プ", romaji: "pu" }, { hira: "ぺ", kata: "ペ", romaji: "pe" }, { hira: "ぽ", kata: "ポ", romaji: "po" }
];

// 拗音（33 个）
window.KANA_YOON = [
  { hira: "きゃ", kata: "キャ", romaji: "kya" }, { hira: "きゅ", kata: "キュ", romaji: "kyu" }, { hira: "きょ", kata: "キョ", romaji: "kyo" },
  { hira: "しゃ", kata: "シャ", romaji: "sha" }, { hira: "しゅ", kata: "シュ", romaji: "shu" }, { hira: "しょ", kata: "ショ", romaji: "sho" },
  { hira: "ちゃ", kata: "チャ", romaji: "cha" }, { hira: "ちゅ", kata: "チュ", romaji: "chu" }, { hira: "ちょ", kata: "チョ", romaji: "cho" },
  { hira: "にゃ", kata: "ニャ", romaji: "nya" }, { hira: "にゅ", kata: "ニュ", romaji: "nyu" }, { hira: "にょ", kata: "ニョ", romaji: "nyo" },
  { hira: "ひゃ", kata: "ヒャ", romaji: "hya" }, { hira: "ひゅ", kata: "ヒュ", romaji: "hyu" }, { hira: "ひょ", kata: "ヒョ", romaji: "hyo" },
  { hira: "みゃ", kata: "ミャ", romaji: "mya" }, { hira: "みゅ", kata: "ミュ", romaji: "myu" }, { hira: "みょ", kata: "ミョ", romaji: "myo" },
  { hira: "りゃ", kata: "リャ", romaji: "rya" }, { hira: "りゅ", kata: "リュ", romaji: "ryu" }, { hira: "りょ", kata: "リョ", romaji: "ryo" },
  { hira: "ぎゃ", kata: "ギャ", romaji: "gya" }, { hira: "ぎゅ", kata: "ギュ", romaji: "gyu" }, { hira: "ぎょ", kata: "ギョ", romaji: "gyo" },
  { hira: "じゃ", kata: "ジャ", romaji: "ja" },  { hira: "じゅ", kata: "ジュ", romaji: "ju" },  { hira: "じょ", kata: "ジョ", romaji: "jo" },
  { hira: "びゃ", kata: "ビャ", romaji: "bya" }, { hira: "びゅ", kata: "ビュ", romaji: "byu" }, { hira: "びょ", kata: "ビョ", romaji: "byo" },
  { hira: "ぴゃ", kata: "ピャ", romaji: "pya" }, { hira: "ぴゅ", kata: "ピュ", romaji: "pyu" }, { hira: "ぴょ", kata: "ピョ", romaji: "pyo" }
];
