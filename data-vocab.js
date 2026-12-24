// JLPT N5 核心高频词汇库（12 大场景，共 200+ 精选必考词，每个词附带自然例句与假名读音）
window.VOCAB_CATEGORIES = [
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
  { id: "question", name: "疑问与连词" }
];

window.VOCAB_LIST = [
  // ==================== 1. 寒暄与日常 ====================
  {
    id: "v001", cat: "greetings", kana: "おはよう", kanji: "—", romaji: "ohayou", pos: "寒暄", cn: "早上好（礼貌：おはようございます）",
    exJp: "おはようございます。きょうもいい天気ですね。",
    exRead: "おはようございます。きょうもいい てんきですね。",
    exCn: "早上好，今天也是好天气呢。"
  },
  {
    id: "v002", cat: "greetings", kana: "こんにちは", kanji: "—", romaji: "konnichiwa", pos: "寒暄", cn: "你好（白天用）",
    exJp: "こんにちは、はじめまして。",
    exRead: "こんにちは、はじめまして。",
    exCn: "你好，初次见面。"
  },
  {
    id: "v003", cat: "greetings", kana: "こんばんは", kanji: "—", romaji: "konbanwa", pos: "寒暄", cn: "晚上好",
    exJp: "こんばんは。もうご飯を食べましたか。",
    exRead: "こんばんは。もう ごはんを たべましたか。",
    exCn: "晚上好，已经吃过晚饭了吗？"
  },
  {
    id: "v004", cat: "greetings", kana: "ありがとう", kanji: "—", romaji: "arigatou", pos: "寒暄", cn: "谢谢（礼貌：ありがとうございます）",
    exJp: "手伝ってくれて、ありがとうございます。",
    exRead: "てつだってくれて、ありがとうございます。",
    exCn: "谢谢你帮我。"
  },
  {
    id: "v005", cat: "greetings", kana: "すみません", kanji: "—", romaji: "sumimasen", pos: "寒暄", cn: "不好意思 / 请问 / 对不起",
    exJp: "すみません、駅はどこですか。",
    exRead: "すみません、えきは どこですか。",
    exCn: "不好意思，请问车站在哪里？"
  },
  {
    id: "v006", cat: "greetings", kana: "ごめんなさい", kanji: "—", romaji: "gomennasai", pos: "寒暄", cn: "对不起（较真诚的道歉）",
    exJp: "遅れてごめんなさい。",
    exRead: "おくれて ごめんなさい。",
    exCn: "对不起，我迟到了。"
  },
  {
    id: "v007", cat: "greetings", kana: "おやすみなさい", kanji: "—", romaji: "oyasuminasai", pos: "寒暄", cn: "晚安",
    exJp: "じゃあ、また明日。おやすみなさい。",
    exRead: "じゃあ、また あした。おやすみなさい。",
    exCn: "那明天见。晚安。"
  },
  {
    id: "v008", cat: "greetings", kana: "さようなら", kanji: "—", romaji: "sayounara", pos: "寒暄", cn: "再见",
    exJp: "先生、さようなら。",
    exRead: "せんせい、さようなら。",
    exCn: "老师，再见。"
  },
  {
    id: "v009", cat: "greetings", kana: "はい", kanji: "—", romaji: "hai", pos: "感叹", cn: "是的 / 好的",
    exJp: "はい、わかりました。",
    exRead: "はい、わかりました。",
    exCn: "好的，我明白了。"
  },
  {
    id: "v010", cat: "greetings", kana: "いいえ", kanji: "—", romaji: "iie", pos: "感叹", cn: "不 / 不是 / 不用谢",
    exJp: "いいえ、どういたしまして。",
    exRead: "いいえ、どういたしまして。",
    exCn: "不客气。"
  },
  {
    id: "v011", cat: "greetings", kana: "おねがいします", kanji: "お願いします", romaji: "onegaishimasu", pos: "寒暄", cn: "拜托了 / 请给我……",
    exJp: "コーヒーを一つお願いします。",
    exRead: "コーヒーを ひとつ おねがいします。",
    exCn: "请给我来一杯咖啡。"
  },
  {
    id: "v012", cat: "greetings", kana: "いただきます", kanji: "—", romaji: "itadakimasu", pos: "寒暄", cn: "我开动了（餐前）",
    exJp: "おいしそう！いただきます。",
    exRead: "おいしそう！いただきます。",
    exCn: "看起来好好吃！我开动了。"
  },
  {
    id: "v013", cat: "greetings", kana: "ごちそうさま", kanji: "—", romaji: "gochisousama", pos: "寒暄", cn: "多谢款待（餐后）",
    exJp: "とてもおいしかったです。ごちそうさまでした。",
    exRead: "とても おいしかったです。ごちそうさまでした。",
    exCn: "非常好吃，多谢款待。"
  },
  {
    id: "v014", cat: "greetings", kana: "だいじょうぶ", kanji: "大丈夫", romaji: "daijoubu", pos: "な形", cn: "没关系 / 不要紧",
    exJp: "大丈夫ですか。少し休みましょう。",
    exRead: "だいじょうぶですか。すこし やすみましょう。",
    exCn: "你没事吧？稍微休息一下吧。"
  },

  // ==================== 2. 人称与家庭 ====================
  {
    id: "v015", cat: "people", kana: "わたし", kanji: "私", romaji: "watashi", pos: "代词", cn: "我",
    exJp: "わたしは学生です。",
    exRead: "わたしは がくせいです。",
    exCn: "我是学生。"
  },
  {
    id: "v016", cat: "people", kana: "あなた", kanji: "—", romaji: "anata", pos: "代词", cn: "你（日常多直呼对方姓氏+さん）",
    exJp: "あなたの名前は何ですか。",
    exRead: "あなたの なまえは なんですか。",
    exCn: "你的名字是什么？"
  },
  {
    id: "v017", cat: "people", kana: "ひと", kanji: "人", romaji: "hito", pos: "名词", cn: "人",
    exJp: "あの人はとても親切です。",
    exRead: "あの ひとは とても しんせつです。",
    exCn: "那个人非常热心。"
  },
  {
    id: "v018", cat: "people", kana: "ともだち", kanji: "友達", romaji: "tomodachi", pos: "名词", cn: "朋友",
    exJp: "きのう友達と映画を見ました。",
    exRead: "きのう ともだちと えいがを みました。",
    exCn: "昨天和朋友一起看了电影。"
  },
  {
    id: "v019", cat: "people", kana: "せんせい", kanji: "先生", romaji: "sensei", pos: "名词", cn: "老师 / 医生",
    exJp: "田中先生は日本語を教えます。",
    exRead: "たなか せんせいは にほんごを おしえます。",
    exCn: "田中老师教日语。"
  },
  {
    id: "v020", cat: "people", kana: "がくせい", kanji: "学生", romaji: "gakusei", pos: "名词", cn: "学生",
    exJp: "大学の学生です。",
    exRead: "だいがくの がくせいです。",
    exCn: "是大学生。"
  },
  {
    id: "v021", cat: "people", kana: "かいしゃいん", kanji: "会社員", romaji: "kaishain", pos: "名词", cn: "公司职员",
    exJp: "兄は東京で会社員をしています。",
    exRead: "あには とうきょうで かいしゃいんを しています。",
    exCn: "哥哥在东京当公司职员。"
  },
  {
    id: "v022", cat: "people", kana: "かぞく", kanji: "家族", romaji: "kazoku", pos: "名词", cn: "家人 / 家庭",
    exJp: "週末は家族と公園へ行きます。",
    exRead: "しゅうまつは かぞくと こうえんへ いきます。",
    exCn: "周末和家人一起去公园。"
  },
  {
    id: "v023", cat: "people", kana: "ちち", kanji: "父", romaji: "chichi", pos: "名词", cn: "（我的）父亲",
    exJp: "父は毎朝新聞を読みます。",
    exRead: "ちちは まいあさ しんぶんを よみます。",
    exCn: "我爸爸每天早上看报纸。"
  },
  {
    id: "v024", cat: "people", kana: "はは", kanji: "母", romaji: "haha", pos: "名词", cn: "（我的）母亲",
    exJp: "母は料理が上手です。",
    exRead: "ははは りょうりが じょうずです。",
    exCn: "我妈妈很擅长做菜。"
  },
  {
    id: "v025", cat: "people", kana: "おとうさん", kanji: "お父さん", romaji: "otousan", pos: "名词", cn: "爸爸（称呼或指别人父亲）",
    exJp: "お父さんはお元気ですか。",
    exRead: "おとうさんは おげんきですか。",
    exCn: "您父亲身体好吗？"
  },
  {
    id: "v026", cat: "people", kana: "おかあさん", kanji: "お母さん", romaji: "okaasan", pos: "名词", cn: "妈妈（称呼或指别人母亲）",
    exJp: "お母さんに手紙を書きました。",
    exRead: "おかあさんに てがみを かきました。",
    exCn: "给妈妈写了信。"
  },
  {
    id: "v027", cat: "people", kana: "あに", kanji: "兄", romaji: "ani", pos: "名词", cn: "（我的）哥哥",
    exJp: "兄は背が高いです。",
    exRead: "あには せが たかいです。",
    exCn: "我哥哥个子很高。"
  },
  {
    id: "v028", cat: "people", kana: "あね", kanji: "姉", romaji: "ane", pos: "名词", cn: "（我的）姐姐",
    exJp: "姉は音楽が好きです。",
    exRead: "あねは おんがくが すきです。",
    exCn: "我姐姐喜欢音乐。"
  },
  {
    id: "v029", cat: "people", kana: "おとうと", kanji: "弟", romaji: "otouto", pos: "名词", cn: "弟弟",
    exJp: "弟は毎日サッカーをします。",
    exRead: "おとうとは まいにち サッカーを します。",
    exCn: "弟弟每天踢足球。"
  },
  {
    id: "v030", cat: "people", kana: "いもうと", kanji: "妹", romaji: "imouto", pos: "名词", cn: "妹妹",
    exJp: "妹は今年十歳です。",
    exRead: "いもうとは ことし じゅっさいです。",
    exCn: "妹妹今年十岁。"
  },
  {
    id: "v031", cat: "people", kana: "こども", kanji: "子供", romaji: "kodomo", pos: "名词", cn: "孩子",
    exJp: "公園で子供が遊んでいます。",
    exRead: "こうえんで こどもが あそんでいます。",
    exCn: "孩子们在公园里玩耍。"
  },
  {
    id: "v032", cat: "people", kana: "なまえ", kanji: "名前", romaji: "namae", pos: "名词", cn: "名字",
    exJp: "ここに名前を書いてください。",
    exRead: "ここに なまえを かいてください。",
    exCn: "请在这里写上名字。"
  },

  // ==================== 3. 时间与日期 ====================
  {
    id: "v033", cat: "time", kana: "いま", kanji: "今", romaji: "ima", pos: "名词", cn: "现在",
    exJp: "今、何時ですか。",
    exRead: "いま、なんじですか。",
    exCn: "现在几点了？"
  },
  {
    id: "v034", cat: "time", kana: "きょう", kanji: "今日", romaji: "kyou", pos: "名词", cn: "今天",
    exJp: "今日はとても寒いです。",
    exRead: "きょうは とても さむいです。",
    exCn: "今天非常冷。"
  },
  {
    id: "v035", cat: "time", kana: "あした", kanji: "明日", romaji: "ashita", pos: "名词", cn: "明天",
    exJp: "明日、日本語の試験があります。",
    exRead: "あした、にほんごの しけんが あります。",
    exCn: "明天有日语考试。"
  },
  {
    id: "v036", cat: "time", kana: "きのう", kanji: "昨日", romaji: "kinou", pos: "名词", cn: "昨天",
    exJp: "きのう早く寝ました。",
    exRead: "きのう はやく ねました。",
    exCn: "昨天很早就睡了。"
  },
  {
    id: "v037", cat: "time", kana: "まいにち", kanji: "毎日", romaji: "mainichi", pos: "名词", cn: "每天",
    exJp: "毎日三十分、日本語を勉強します。",
    exRead: "まいにち さんじゅっぷん、にほんごを べんきょうします。",
    exCn: "每天学三十分钟日语。"
  },
  {
    id: "v038", cat: "time", kana: "あさ", kanji: "朝", romaji: "asa", pos: "名词", cn: "早上",
    exJp: "朝、七時に起きます。",
    exRead: "あさ、しちじに おきます。",
    exCn: "早上七点起床。"
  },
  {
    id: "v039", cat: "time", kana: "ひる", kanji: "昼", romaji: "hiru", pos: "名词", cn: "中午 / 白天",
    exJp: "昼ごはんを食べに行きましょう。",
    exRead: "ひるごはんを たべに いきましょう。",
    exCn: "我们去吃午饭吧。"
  },
  {
    id: "v040", cat: "time", kana: "よる", kanji: "夜", romaji: "yoru", pos: "名词", cn: "晚上 / 夜晚",
    exJp: "夜は家で本を読みます。",
    exRead: "よるは いえで ほんを よみます。",
    exCn: "晚上在家看书。"
  },
  {
    id: "v041", cat: "time", kana: "こんしゅう", kanji: "今週", romaji: "konshuu", pos: "名词", cn: "这周 / 本周",
    exJp: "今週は仕事が忙しいです。",
    exRead: "こんしゅうは しごとが いそがしいです。",
    exCn: "这周工作很忙。"
  },
  {
    id: "v042", cat: "time", kana: "らいしゅう", kanji: "来週", romaji: "raishuu", pos: "名词", cn: "下周",
    exJp: "来週、京都へ旅行に行きます。",
    exRead: "らいしゅう、きょうとへ りょこうに いきます。",
    exCn: "下周去京都旅行。"
  },
  {
    id: "v043", cat: "time", kana: "せんしゅう", kanji: "先週", romaji: "senshuu", pos: "名词", cn: "上周",
    exJp: "先週、新しい靴を買いました。",
    exRead: "せんしゅう、あたらしい くつを かいました。",
    exCn: "上周买了新鞋子。"
  },
  {
    id: "v044", cat: "time", kana: "ことし", kanji: "今年", romaji: "kotoshi", pos: "名词", cn: "今年",
    exJp: "今年、N5に合格したいです。",
    exRead: "ことし、エヌごに ごうかくしたいです。",
    exCn: "今年想通过 N5 考试。"
  },
  {
    id: "v045", cat: "time", kana: "らいねん", kanji: "来年", romaji: "rainen", pos: "名词", cn: "明年",
    exJp: "来年、日本へ行きたいです。",
    exRead: "らいねん、にほんへ いきたいです。",
    exCn: "明年想去日本。"
  },
  {
    id: "v046", cat: "time", kana: "きょねん", kanji: "去年", romaji: "kyonen", pos: "名词", cn: "去年",
    exJp: "去年から日本語を習っています。",
    exRead: "きょねんから にほんごを ならっています。",
    exCn: "从去年开始一直在学日语。"
  },
  {
    id: "v047", cat: "time", kana: "じかん", kanji: "時間", romaji: "jikan", pos: "名词", cn: "时间",
    exJp: "少し時間がありますか。",
    exRead: "すこし じかんが ありますか。",
    exCn: "你有一点时间吗？"
  },
  {
    id: "v048", cat: "time", kana: "しゅうまつ", kanji: "週末", romaji: "shuumatsu", pos: "名词", cn: "周末",
    exJp: "週末は何をしますか。",
    exRead: "しゅうまつは なにを しますか。",
    exCn: "周末打算做什么？"
  },
  {
    id: "v049", cat: "time", kana: "やすみ", kanji: "休み", romaji: "yasumi", pos: "名词", cn: "休息 / 假期",
    exJp: "明日は学校の休みです。",
    exRead: "あしたは がっこうの やすみです。",
    exCn: "明天学校放假。"
  },

  // ==================== 4. 数字与量词 ====================
  {
    id: "v050", cat: "numbers", kana: "いち", kanji: "一", romaji: "ichi", pos: "数词", cn: "一（一个：ひとつ）",
    exJp: "りんごを一つください。",
    exRead: "りんごを ひとつ ください。",
    exCn: "请给我一个苹果。"
  },
  {
    id: "v051", cat: "numbers", kana: "に", kanji: "二", romaji: "ni", pos: "数词", cn: "二（两个：ふたつ）",
    exJp: "部屋に机が二つあります。",
    exRead: "へやに つくえが ふたつ あります。",
    exCn: "房间里有两张桌子。"
  },
  {
    id: "v052", cat: "numbers", kana: "さん", kanji: "三", romaji: "san", pos: "数词", cn: "三（三个：みっつ）",
    exJp: "三時に会いましょう。",
    exRead: "さんじに あいましょう。",
    exCn: "我们三点见面吧。"
  },
  {
    id: "v053", cat: "numbers", kana: "よん / し", kanji: "四", romaji: "yon / shi", pos: "数词", cn: "四（四个：よっつ）",
    exJp: "家族は四人です。",
    exRead: "かぞくは よにんです。",
    exCn: "家里有四口人。"
  },
  {
    id: "v054", cat: "numbers", kana: "ご", kanji: "五", romaji: "go", pos: "数词", cn: "五（五个：いつつ）",
    exJp: "あと五分で着きます。",
    exRead: "あと ごふんで つきます。",
    exCn: "再过五分钟就到了。"
  },
  {
    id: "v055", cat: "numbers", kana: "ろく", kanji: "六", romaji: "roku", pos: "数词", cn: "六（六个：むっつ）",
    exJp: "六時に仕事が終わります。",
    exRead: "ろくじに しごとが おわります。",
    exCn: "六点下班。"
  },
  {
    id: "v056", cat: "numbers", kana: "なな / しち", kanji: "七", romaji: "nana / shichi", pos: "数词", cn: "七（七个：ななつ）",
    exJp: "一週間は七日です。",
    exRead: "いっしゅうかんは なのかです。",
    exCn: "一周有七天。"
  },
  {
    id: "v057", cat: "numbers", kana: "はち", kanji: "八", romaji: "hachi", pos: "数词", cn: "八（八个：やっつ）",
    exJp: "八月に海へ行きます。",
    exRead: "はちがつに うみへ いきます。",
    exCn: "八月去海边。"
  },
  {
    id: "v058", cat: "numbers", kana: "きゅう / く", kanji: "九", romaji: "kyuu / ku", pos: "数词", cn: "九（九个：ここのつ）",
    exJp: "九時に授業が始まります。",
    exRead: "くじに じゅぎょうが はじまります。",
    exCn: "九点开始上课。"
  },
  {
    id: "v059", cat: "numbers", kana: "じゅう", kanji: "十", romaji: "juu", pos: "数词", cn: "十（十个：とお）",
    exJp: "ここから駅まで十分かかります。",
    exRead: "ここから えきまで じゅっぷん かかります。",
    exCn: "从这里到车站需要十分钟。"
  },
  {
    id: "v060", cat: "numbers", kana: "ひゃく", kanji: "百", romaji: "hyaku", pos: "数词", cn: "百",
    exJp: "この水は百円です。",
    exRead: "この みずは ひゃくえんです。",
    exCn: "这瓶水一百日元。"
  },
  {
    id: "v061", cat: "numbers", kana: "せん", kanji: "千", romaji: "sen", pos: "数词", cn: "千",
    exJp: "この傘は千円でした。",
    exRead: "この かさは せんえんでした。",
    exCn: "这把伞花了一千日元。"
  },
  {
    id: "v062", cat: "numbers", kana: "まん", kanji: "万", romaji: "man", pos: "数词", cn: "万",
    exJp: "一万円を持っています。",
    exRead: "いちまんえんを もっています。",
    exCn: "我带着一万日元。"
  },
  {
    id: "v063", cat: "numbers", kana: "はん", kanji: "半", romaji: "han", pos: "名词", cn: "半（如八点半：はちじはん）",
    exJp: "八時半に家を出ます。",
    exRead: "はちじはんに いえを でます。",
    exCn: "八点半出门。"
  },

  // ==================== 5. 地点与交通 ====================
  {
    id: "v064", cat: "places", kana: "いえ / うち", kanji: "家", romaji: "ie / uchi", pos: "名词", cn: "家 / 房子",
    exJp: "うちは駅の近くにあります。",
    exRead: "うちは えきの ちかくに あります。",
    exCn: "我家在车站附近。"
  },
  {
    id: "v065", cat: "places", kana: "へや", kanji: "部屋", romaji: "heya", pos: "名词", cn: "房间",
    exJp: "わたしの部屋は広くて明るいです。",
    exRead: "わたしの へやは ひろくて あかるいです。",
    exCn: "我的房间又宽敞又明亮。"
  },
  {
    id: "v066", cat: "places", kana: "がっこう", kanji: "学校", romaji: "gakkou", pos: "名词", cn: "学校",
    exJp: "自転車で学校へ行きます。",
    exRead: "じてんしゃで がっこうへ いきます。",
    exCn: "骑自行车去学校。"
  },
  {
    id: "v067", cat: "places", kana: "かいしゃ", kanji: "会社", romaji: "kaisha", pos: "名词", cn: "公司",
    exJp: "会社まで電車で三十分です。",
    exRead: "かいしゃまで でんしゃで さんじゅっぷんです。",
    exCn: "坐电车到公司要三十分钟。"
  },
  {
    id: "v068", cat: "places", kana: "えき", kanji: "駅", romaji: "eki", pos: "名词", cn: "车站",
    exJp: "駅の前で待ち合わせましょう。",
    exRead: "えきの まえで まちあわせましょう。",
    exCn: "我们在车站前面碰头吧。"
  },
  {
    id: "v069", cat: "places", kana: "みせ", kanji: "店", romaji: "mise", pos: "名词", cn: "商店 / 店铺",
    exJp: "この店のラーメンはおいしいです。",
    exRead: "この みせの ラーメンは おいしいです。",
    exCn: "这家店的拉面很好吃。"
  },
  {
    id: "v070", cat: "places", kana: "びょういん", kanji: "病院", romaji: "byouin", pos: "名词", cn: "医院",
    exJp: "頭が痛いので、病院へ行きます。",
    exRead: "あたまが いたいので、びょういんへ いきます。",
    exCn: "因为头疼，所以要去医院。"
  },
  {
    id: "v071", cat: "places", kana: "ぎんこう", kanji: "銀行", romaji: "ginkou", pos: "名词", cn: "银行",
    exJp: "郵便局の隣に銀行があります。",
    exRead: "ゆうびんきょくの となりに ぎんこうが あります。",
    exCn: "邮局旁边有一家银行。"
  },
  {
    id: "v072", cat: "places", kana: "としょかん", kanji: "図書館", romaji: "toshokan", pos: "名词", cn: "图书馆",
    exJp: "図書館で本を借りました。",
    exRead: "としょかんで ほんを かりました。",
    exCn: "在图书馆借了书。"
  },
  {
    id: "v073", cat: "places", kana: "こうえん", kanji: "公園", romaji: "kouen", pos: "名词", cn: "公园",
    exJp: "春の公園は桜がきれいです。",
    exRead: "はるの こうえんは さくらが きれいです。",
    exCn: "春天公园里的樱花很美。"
  },
  {
    id: "v074", cat: "places", kana: "くに", kanji: "国", romaji: "kuni", pos: "名词", cn: "国家 / 故乡",
    exJp: "お国はどちらですか。",
    exRead: "おくには どちらですか。",
    exCn: "请问您是哪国人？"
  },
  {
    id: "v075", cat: "places", kana: "まち", kanji: "町", romaji: "machi", pos: "名词", cn: "城镇 / 街道",
    exJp: "ここはとても静かな町です。",
    exRead: "ここは とても しずかな まちです。",
    exCn: "这里是个非常安静的小镇。"
  },
  {
    id: "v076", cat: "places", kana: "でんしゃ", kanji: "電車", romaji: "densha", pos: "名词", cn: "电车 / 地铁",
    exJp: "次の電車に乗ります。",
    exRead: "つぎの でんしゃに のります。",
    exCn: "坐下一班电车。"
  },
  {
    id: "v077", cat: "places", kana: "くるま", kanji: "車", romaji: "kuruma", pos: "名词", cn: "汽车",
    exJp: "父の車で空港へ行きました。",
    exRead: "ちちの くるまで くうこうへ いきました。",
    exCn: "坐爸爸的车去了机场。"
  },
  {
    id: "v078", cat: "places", kana: "じてんしゃ", kanji: "自転車", romaji: "jitensha", pos: "名词", cn: "自行车",
    exJp: "自転車をここに止めてもいいですか。",
    exRead: "じてんしゃを ここに とめてもいいですか。",
    exCn: "可以把自行车停在这里吗？"
  },
  {
    id: "v079", cat: "places", kana: "ひこうき", kanji: "飛行機", romaji: "hikouki", pos: "名词", cn: "飞机",
    exJp: "飛行機で日本へ行きます。",
    exRead: "ひこうきで にほんへ いきます。",
    exCn: "坐飞机去日本。"
  },
  {
    id: "v080", cat: "places", kana: "みち", kanji: "道", romaji: "michi", pos: "名词", cn: "道路 / 路",
    exJp: "この道をまっすぐ行ってください。",
    exRead: "この みちを まっすぐ いってください。",
    exCn: "请沿着这条路一直往前走。"
  },

  // ==================== 6. 饮食与味道 ====================
  {
    id: "v081", cat: "food", kana: "みず", kanji: "水", romaji: "mizu", pos: "名词", cn: "水（冷水）",
    exJp: "冷たい水をください。",
    exRead: "つめたい みずを ください。",
    exCn: "请给我一杯冰水。"
  },
  {
    id: "v082", cat: "food", kana: "おちゃ", kanji: "お茶", romaji: "ocha", pos: "名词", cn: "茶",
    exJp: "熱いお茶を飲みましょう。",
    exRead: "あつい おちゃを のみましょう。",
    exCn: "我们喝杯热茶吧。"
  },
  {
    id: "v083", cat: "food", kana: "コーヒー", kanji: "—", romaji: "koohii", pos: "名词", cn: "咖啡",
    exJp: "毎朝コーヒーを飲みます。",
    exRead: "まいあさ コーヒーを のみます。",
    exCn: "每天早上喝咖啡。"
  },
  {
    id: "v084", cat: "food", kana: "ごはん", kanji: "ご飯", romaji: "gohan", pos: "名词", cn: "米饭 / 饭",
    exJp: "朝ご飯を食べましたか。",
    exRead: "あさごはんを たべましたか。",
    exCn: "吃早饭了吗？"
  },
  {
    id: "v085", cat: "food", kana: "パン", kanji: "—", romaji: "pan", pos: "名词", cn: "面包",
    exJp: "朝はパンと卵を食べます。",
    exRead: "あさは パンと たまごを たべます。",
    exCn: "早上吃面包和鸡蛋。"
  },
  {
    id: "v086", cat: "food", kana: "すし", kanji: "寿司", romaji: "sushi", pos: "名词", cn: "寿司",
    exJp: "わたしは寿司が大好きです。",
    exRead: "わたしは すしが だいすきです。",
    exCn: "我最喜欢吃寿司了。"
  },
  {
    id: "v087", cat: "food", kana: "にく", kanji: "肉", romaji: "niku", pos: "名词", cn: "肉",
    exJp: "スーパーで肉と野菜を買いました。",
    exRead: "スーパーで にくと やさいを かいました。",
    exCn: "在超市买了肉和蔬菜。"
  },
  {
    id: "v088", cat: "food", kana: "さかな", kanji: "魚", romaji: "sakana", pos: "名词", cn: "鱼",
    exJp: "日本の魚は新鮮です。",
    exRead: "にほんの さかなは しんせんです。",
    exCn: "日本的鱼很新鲜。"
  },
  {
    id: "v089", cat: "food", kana: "やさい", kanji: "野菜", romaji: "yasai", pos: "名词", cn: "蔬菜",
    exJp: "健康のために野菜をたくさん食べます。",
    exRead: "けんこうの ために やさいを たくさん たべます。",
    exCn: "为了健康吃很多蔬菜。"
  },
  {
    id: "v090", cat: "food", kana: "くだもの", kanji: "果物", romaji: "kudamono", pos: "名词", cn: "水果",
    exJp: "どんな果物が好きですか。",
    exRead: "どんな くだものが すきですか。",
    exCn: "你喜欢什么水果？"
  },
  {
    id: "v091", cat: "food", kana: "りんご", kanji: "—", romaji: "ringo", pos: "名词", cn: "苹果",
    exJp: "赤いりんごを三つ買いました。",
    exRead: "あかい りんごを みっつ かいました。",
    exCn: "买了三个红苹果。"
  },
  {
    id: "v092", cat: "food", kana: "たまご", kanji: "卵", romaji: "tamago", pos: "名词", cn: "鸡蛋",
    exJp: "冷蔵庫に卵があります。",
    exRead: "れいぞうこに たまごが あります。",
    exCn: "冰箱里有鸡蛋。"
  },
  {
    id: "v093", cat: "food", kana: "おかし", kanji: "お菓子", romaji: "okashi", pos: "名词", cn: "点心 / 零食",
    exJp: "日本のお菓子をお土産に買いました。",
    exRead: "にほんの おかしを おみやげに かいました。",
    exCn: "买了日本点心当作伴手礼。"
  },
  {
    id: "v094", cat: "food", kana: "さけ", kanji: "酒", romaji: "sake", pos: "名词", cn: "酒（礼貌：お酒）",
    exJp: "お酒はあまり飲みません。",
    exRead: "おさけは あまり のみません。",
    exCn: "我不太喝酒。"
  },
  {
    id: "v095", cat: "food", kana: "おいしい", kanji: "—", romaji: "oishii", pos: "い形", cn: "好吃的 / 美味的",
    exJp: "このケーキはとてもおいしいです。",
    exRead: "この ケーキは とても おいしいです。",
    exCn: "这块蛋糕非常好吃。"
  },
  {
    id: "v096", cat: "food", kana: "あまい", kanji: "甘い", romaji: "amai", pos: "い形", cn: "甜的",
    exJp: "甘いものが好きです。",
    exRead: "あまい ものが すきです。",
    exCn: "我喜欢甜食。"
  },
  {
    id: "v097", cat: "food", kana: "からい", kanji: "辛い", romaji: "karai", pos: "い形", cn: "辣的",
    exJp: "このカレーは少し辛いです。",
    exRead: "この カレーは すこし からいです。",
    exCn: "这份咖喱有一点辣。"
  },

  // ==================== 7. 自然与天气 ====================
  {
    id: "v098", cat: "nature", kana: "せかい", kanji: "世界", romaji: "sekai", pos: "名词", cn: "世界",
    exJp: "世界中の人と友達になりたいです。",
    exRead: "せかいじゅうの ひとと ともだちに なりたいです。",
    exCn: "想和全世界的人成为朋友。"
  },
  {
    id: "v099", cat: "nature", kana: "てんき", kanji: "天気", romaji: "tenki", pos: "名词", cn: "天气",
    exJp: "明日の天気は晴れです。",
    exRead: "あしたの てんきは はれです。",
    exCn: "明天的天气是晴天。"
  },
  {
    id: "v100", cat: "nature", kana: "あめ", kanji: "雨", romaji: "ame", pos: "名词", cn: "雨",
    exJp: "外は雨が降っています。",
    exRead: "そとは あめが ふっています。",
    exCn: "外面正在下雨。"
  },
  {
    id: "v101", cat: "nature", kana: "ゆき", kanji: "雪", romaji: "yuki", pos: "名词", cn: "雪",
    exJp: "冬になると、たくさん雪が降ります。",
    exRead: "ふゆに なると、たくさん ゆきが ふります。",
    exCn: "一到冬天，就会下很多雪。"
  },
  {
    id: "v102", cat: "nature", kana: "かぜ", kanji: "風", romaji: "kaze", pos: "名词", cn: "风（感冒也读 かぜ / 風邪）",
    exJp: "今日は風が強いですね。",
    exRead: "きょうは かぜが つよいですね。",
    exCn: "今天风真大啊。"
  },
  {
    id: "v103", cat: "nature", kana: "そら", kanji: "空", romaji: "sora", pos: "名词", cn: "天空",
    exJp: "青い空に白い雲が見えます。",
    exRead: "あおい そらに しろい くもが みえます。",
    exCn: "蓝天上能看见白云。"
  },
  {
    id: "v104", cat: "nature", kana: "やま", kanji: "山", romaji: "yama", pos: "名词", cn: "山",
    exJp: "富士山は日本で一番高い山です。",
    exRead: "ふじさんは にほんで いちばん たかい やまです。",
    exCn: "富士山是日本最高的山。"
  },
  {
    id: "v105", cat: "nature", kana: "かわ", kanji: "川", romaji: "kawa", pos: "名词", cn: "河流",
    exJp: "川のそばを散歩します。",
    exRead: "かわの そばを さんぽします。",
    exCn: "在河边散步。"
  },
  {
    id: "v106", cat: "nature", kana: "うみ", kanji: "海", romaji: "umi", pos: "名词", cn: "大海",
    exJp: "夏休みに海で泳ぎました。",
    exRead: "なつやすみに うみで およぎました。",
    exCn: "暑假在海里游泳了。"
  },
  {
    id: "v107", cat: "nature", kana: "はな", kanji: "花", romaji: "hana", pos: "名词", cn: "花（鼻子也读 はな）",
    exJp: "テーブルの上にきれいな花があります。",
    exRead: "テーブルの うえに きれいな はなが あります。",
    exCn: "桌子上有漂亮的花。"
  },
  {
    id: "v108", cat: "nature", kana: "さくら", kanji: "桜", romaji: "sakura", pos: "名词", cn: "樱花",
    exJp: "四月に桜が咲きます。",
    exRead: "しがつに さくらが さきます。",
    exCn: "四月樱花盛开。"
  },
  {
    id: "v109", cat: "nature", kana: "き", kanji: "木", romaji: "ki", pos: "名词", cn: "树 / 木头",
    exJp: "庭に大きな木があります。",
    exRead: "にわに おおきな きが あります。",
    exCn: "院子里有一棵大树。"
  },
  {
    id: "v110", cat: "nature", kana: "いぬ", kanji: "犬", romaji: "inu", pos: "名词", cn: "狗",
    exJp: "かわいい犬を飼っています。",
    exRead: "かわいい いぬを かっています。",
    exCn: "养了一只可爱的狗。"
  },
  {
    id: "v111", cat: "nature", kana: "ねこ", kanji: "猫", romaji: "neko", pos: "名词", cn: "猫",
    exJp: "猫が椅子の下で寝ています。",
    exRead: "ねこが いすの したで ねています。",
    exCn: "猫正在椅子下面睡觉。"
  },
  {
    id: "v112", cat: "nature", kana: "はる / なつ / あき / ふゆ", kanji: "春・夏・秋・冬", romaji: "haru/natsu/aki/fuyu", pos: "名词", cn: "春 / 夏 / 秋 / 冬",
    exJp: "四季の中で秋が一番好きです。",
    exRead: "しきの なかで あきが いちばん すきです。",
    exCn: "四季之中我最喜欢秋天。"
  },

  // ==================== 8. 日常物品 ====================
  {
    id: "v113", cat: "objects", kana: "ほん", kanji: "本", romaji: "hon", pos: "名词", cn: "书",
    exJp: "この本はとてもおもしろいです。",
    exRead: "この ほんは とても おもしろいです。",
    exCn: "这本书非常有趣。"
  },
  {
    id: "v114", cat: "objects", kana: "じしょ", kanji: "辞書", romaji: "jisho", pos: "名词", cn: "词典",
    exJp: "わからない言葉を辞書で調べます。",
    exRead: "わからない ことばを じしょで しらべます。",
    exCn: "用词典查不懂的词。"
  },
  {
    id: "v115", cat: "objects", kana: "えんぴつ", kanji: "鉛筆", romaji: "enpitsu", pos: "名词", cn: "铅笔",
    exJp: "鉛筆で答えを書いてください。",
    exRead: "えんぴつで こたえを かいてください。",
    exCn: "请用铅笔写答案。"
  },
  {
    id: "v116", cat: "objects", kana: "かばん", kanji: "—", romaji: "kaban", pos: "名词", cn: "包 / 书包",
    exJp: "かばんの中に財布があります。",
    exRead: "かばんの なかに さいふが あります。",
    exCn: "包里面有钱包。"
  },
  {
    id: "v117", cat: "objects", kana: "かさ", kanji: "傘", romaji: "kasa", pos: "名词", cn: "雨伞",
    exJp: "雨が降りそうだから、傘を持って行きます。",
    exRead: "あめが ふりそうだから、かさを もって いきます。",
    exCn: "好像要下雨了，所以我带上伞。"
  },
  {
    id: "v118", cat: "objects", kana: "とけい", kanji: "時計", romaji: "tokei", pos: "名词", cn: "钟表 / 手表",
    exJp: "この時計は父にもらいました。",
    exRead: "この とけいは ちちに もらいました。",
    exCn: "这块手表是爸爸送我的。"
  },
  {
    id: "v119", cat: "objects", kana: "おかね", kanji: "お金", romaji: "okane", pos: "名词", cn: "钱",
    exJp: "お金を下ろしに銀行へ行きます。",
    exRead: "おかねを おろしに ぎんこうへ いきます。",
    exCn: "去银行取钱。"
  },
  {
    id: "v120", cat: "objects", kana: "でんわ", kanji: "電話", romaji: "denwa", pos: "名词", cn: "电话",
    exJp: "あとで電話をかけます。",
    exRead: "あとで でんわを かけます。",
    exCn: "待会儿给你打电话。"
  },
  {
    id: "v121", cat: "objects", kana: "しゃしん", kanji: "写真", romaji: "shashin", pos: "名词", cn: "照片",
    exJp: "ここで写真を撮ってもいいですか。",
    exRead: "ここで しゃしんを とってもいいですか。",
    exCn: "可以在这里拍照吗？"
  },
  {
    id: "v122", cat: "objects", kana: "てがみ", kanji: "手紙", romaji: "tegami", pos: "名词", cn: "信（不是卫生纸！）",
    exJp: "友達から手紙が届きました。",
    exRead: "ともだちから てがみが とどきました。",
    exCn: "收到了朋友寄来的信。"
  },
  {
    id: "v123", cat: "objects", kana: "かぎ", kanji: "鍵", romaji: "kagi", pos: "名词", cn: "钥匙",
    exJp: "部屋の鍵を忘れました。",
    exRead: "へやの かぎを わすれました。",
    exCn: "忘带房间钥匙了。"
  },
  {
    id: "v124", cat: "objects", kana: "ふく", kanji: "服", romaji: "fuku", pos: "名词", cn: "衣服",
    exJp: "その服、よく似合っていますね。",
    exRead: "その ふく、よく にあっていますね。",
    exCn: "那件衣服很适合你呢。"
  },
  {
    id: "v125", cat: "objects", kana: "くつ", kanji: "靴", romaji: "kutsu", pos: "名词", cn: "鞋子",
    exJp: "玄関で靴を脱ぎます。",
    exRead: "げんかんで くつを ぬぎます。",
    exCn: "在玄关脱鞋。"
  },
  {
    id: "v126", cat: "objects", kana: "めがね", kanji: "眼鏡", romaji: "megane", pos: "名词", cn: "眼镜",
    exJp: "本を読むとき、眼鏡をかけます。",
    exRead: "ほんを よむとき、めがねを かけます。",
    exCn: "看书的时候戴眼镜。"
  },
  {
    id: "v127", cat: "objects", kana: "つくえ", kanji: "机", romaji: "tsukue", pos: "名词", cn: "书桌",
    exJp: "机の上にパソコンがあります。",
    exRead: "つくえの うえに パソコンが あります。",
    exCn: "书桌上有电脑。"
  },
  {
    id: "v128", cat: "objects", kana: "いす", kanji: "椅子", romaji: "isu", pos: "名词", cn: "椅子",
    exJp: "どうぞ、椅子に座ってください。",
    exRead: "どうぞ、いすに すわってください。",
    exCn: "请坐到椅子上。"
  },

  // ==================== 9. 高频动词 ====================
  {
    id: "v129", cat: "verbs", kana: "いく", kanji: "行く", romaji: "iku", pos: "一类动", cn: "去",
    exJp: "あした友達と図書館へ行きます。",
    exRead: "あした ともだちと としょかんへ いきます。",
    exCn: "明天和朋友去图书馆。"
  },
  {
    id: "v130", cat: "verbs", kana: "くる", kanji: "来る", romaji: "kuru", pos: "三类动", cn: "来",
    exJp: "日曜日、わたしの家へ来ませんか。",
    exRead: "にちようび、わたしの いえへ きませんか。",
    exCn: "周日要不要来我家玩？"
  },
  {
    id: "v131", cat: "verbs", kana: "かえる", kanji: "帰る", romaji: "kaeru", pos: "一类动", cn: "回家 / 返回",
    exJp: "もう遅いので、家に帰ります。",
    exRead: "もう おそいので、いえに かえります。",
    exCn: "已经很晚了，我要回家了。"
  },
  {
    id: "v132", cat: "verbs", kana: "たべる", kanji: "食べる", romaji: "taberu", pos: "二类动", cn: "吃",
    exJp: "昼ごはんに寿司を食べました。",
    exRead: "ひるごはんに すしを たべました。",
    exCn: "午饭吃了寿司。"
  },
  {
    id: "v133", cat: "verbs", kana: "のむ", kanji: "飲む", romaji: "nomu", pos: "一类动", cn: "喝 / 吃药",
    exJp: "薬を飲んで早く寝てください。",
    exRead: "くすりを のんで はやく ねてください。",
    exCn: "请吃了药早点睡。"
  },
  {
    id: "v134", cat: "verbs", kana: "みる", kanji: "見る", romaji: "miru", pos: "二类动", cn: "看",
    exJp: "週末によくアニメを見ます。",
    exRead: "しゅうまつに よく アニメを みます。",
    exCn: "周末经常看动漫。"
  },
  {
    id: "v135", cat: "verbs", kana: "きく", kanji: "聞く", romaji: "kiku", pos: "一类动", cn: "听 / 问",
    exJp: "日本語の音楽を聞くのが好きです。",
    exRead: "にほんごの おんがくを きくのが すきです。",
    exCn: "我喜欢听日语歌。"
  },
  {
    id: "v136", cat: "verbs", kana: "よむ", kanji: "読む", romaji: "yomu", pos: "一类动", cn: "读 / 看书",
    exJp: "寝る前に少し本を読みます。",
    exRead: "ねる まえに すこし ほんを よみます。",
    exCn: "睡前稍微看一会儿书。"
  },
  {
    id: "v137", cat: "verbs", kana: "かく", kanji: "書く", romaji: "kaku", pos: "一类动", cn: "写 / 画",
    exJp: "毎日、ひらがなを十回書きます。",
    exRead: "まいにち、ひらがなを じゅっかい かきます。",
    exCn: "每天写十遍平假名。"
  },
  {
    id: "v138", cat: "verbs", kana: "はなす", kanji: "話す", romaji: "hanasu", pos: "一类动", cn: "说话 / 交谈",
    exJp: "ゆっくり話してください。",
    exRead: "ゆっくり はなしてください。",
    exCn: "请慢一点说。"
  },
  {
    id: "v139", cat: "verbs", kana: "かう", kanji: "買う", romaji: "kau", pos: "一类动", cn: "买",
    exJp: "駅で切符を買います。",
    exRead: "えきで きっぷを かいます。",
    exCn: "在车站买票。"
  },
  {
    id: "v140", cat: "verbs", kana: "する", kanji: "—", romaji: "suru", pos: "三类动", cn: "做 / 干",
    exJp: "毎日、運動をしています。",
    exRead: "まいにち、うんどうを しています。",
    exCn: "每天都在做运动。"
  },
  {
    id: "v141", cat: "verbs", kana: "べんきょうする", kanji: "勉強する", romaji: "benkyousuru", pos: "三类动", cn: "学习",
    exJp: "図書館で日本語を勉強します。",
    exRead: "としょかんで にほんごを べんきょうします。",
    exCn: "在图书馆学日语。"
  },
  {
    id: "v142", cat: "verbs", kana: "おきる", kanji: "起きる", romaji: "okiru", pos: "二类动", cn: "起床",
    exJp: "けさ六時に起きました。",
    exRead: "けさ ろくじに おきました。",
    exCn: "今天早上六点起床了。"
  },
  {
    id: "v143", cat: "verbs", kana: "ねる", kanji: "寝る", romaji: "neru", pos: "二类动", cn: "睡觉",
    exJp: "十一時に寝ます。",
    exRead: "じゅういちじに ねます。",
    exCn: "十一点睡觉。"
  },
  {
    id: "v144", cat: "verbs", kana: "ある", kanji: "—", romaji: "aru", pos: "一类动", cn: "有 / 在（无生命物体）",
    exJp: "机の上にりんごがあります。",
    exRead: "つくえの うえに りんごが あります。",
    exCn: "桌子上有一个苹果。"
  },
  {
    id: "v145", cat: "verbs", kana: "いる", kanji: "—", romaji: "iru", pos: "二类动", cn: "有 / 在（人或动物）",
    exJp: "部屋に猫がいます。",
    exRead: "へやに ねこが います。",
    exCn: "房间里有一只猫。"
  },
  {
    id: "v146", cat: "verbs", kana: "わかる", kanji: "分かる", romaji: "wakaru", pos: "一类动", cn: "明白 / 懂",
    exJp: "この問題の意味がわかりますか。",
    exRead: "この もんだいの いみが わかりますか。",
    exCn: "你明白这道题的意思吗？"
  },
  {
    id: "v147", cat: "verbs", kana: "あう", kanji: "会う", romaji: "au", pos: "一类动", cn: "见面 / 遇见",
    exJp: "あした駅で友達に会います。",
    exRead: "あした えきで ともだちに あいます。",
    exCn: "明天在车站和朋友见面。"
  },
  {
    id: "v148", cat: "verbs", kana: "まつ", kanji: "待つ", romaji: "matsu", pos: "一类动", cn: "等待",
    exJp: "ちょっと待ってください。",
    exRead: "ちょっと まってください。",
    exCn: "请稍等一下。"
  },
  {
    id: "v149", cat: "verbs", kana: "つくる", kanji: "作る", romaji: "tsukuru", pos: "一类动", cn: "制作 / 做饭",
    exJp: "夜ごはんを作っています。",
    exRead: "よるごはんを つくっています。",
    exCn: "正在做晚饭。"
  },
  {
    id: "v150", cat: "verbs", kana: "つかう", kanji: "使う", romaji: "tsukau", pos: "一类动", cn: "使用",
    exJp: "はしを使って食べます。",
    exRead: "はしを つかって たべます。",
    exCn: "用筷子吃饭。"
  },
  {
    id: "v151", cat: "verbs", kana: "のる", kanji: "乗る", romaji: "noru", pos: "一类动", cn: "乘坐（交通工具）",
    exJp: "バスに乗って学校へ行きます。",
    exRead: "バスに のって がっこうへ いきます。",
    exCn: "坐公交车去学校。"
  },
  {
    id: "v152", cat: "verbs", kana: "おりる", kanji: "降りる", romaji: "oriru", pos: "二类动", cn: "下车",
    exJp: "次の駅で降ります。",
    exRead: "つぎの えきで おります。",
    exCn: "在下一站下车。"
  },
  {
    id: "v153", cat: "verbs", kana: "おぼえる", kanji: "覚える", romaji: "oboeru", pos: "二类动", cn: "记住 / 背诵",
    exJp: "今日、単語を二十個覚えました。",
    exRead: "きょう、たんごを にじゅっこ おぼえました。",
    exCn: "今天背了二十个单词。"
  },
  {
    id: "v154", cat: "verbs", kana: "わすれる", kanji: "忘れる", romaji: "wasureru", pos: "二类动", cn: "忘记",
    exJp: "傘を電車に忘れました。",
    exRead: "かさを でんしゃに わすれました。",
    exCn: "把伞忘在电车上了。"
  },
  {
    id: "v155", cat: "verbs", kana: "あそぶ", kanji: "遊ぶ", romaji: "asobu", pos: "一类动", cn: "玩耍",
    exJp: "日曜日に友達と遊びます。",
    exRead: "にちようびに ともだちと あそびます。",
    exCn: "周日和朋友一起玩。"
  },
  {
    id: "v156", cat: "verbs", kana: "やすむ", kanji: "休む", romaji: "yasumu", pos: "一类动", cn: "休息 / 请假",
    exJp: "疲れたので、少し休みます。",
    exRead: "つかれたので、すこし やすみます。",
    exCn: "累了，稍微休息一下。"
  },

  // ==================== 10. い形容词 ====================
  {
    id: "v157", cat: "i-adj", kana: "おおきい", kanji: "大きい", romaji: "ookii", pos: "い形", cn: "大的",
    exJp: "あの建物はとても大きいです。",
    exRead: "あの たてものは とても おおきいです。",
    exCn: "那栋建筑非常大。"
  },
  {
    id: "v158", cat: "i-adj", kana: "ちいさい", kanji: "小さい", romaji: "chiisai", pos: "い形", cn: "小的",
    exJp: "小さいかばんが欲しいです。",
    exRead: "ちいさい かばんが ほしいです。",
    exCn: "想要一个小包。"
  },
  {
    id: "v159", cat: "i-adj", kana: "たかい", kanji: "高い", romaji: "takai", pos: "い形", cn: "高的 / 贵的",
    exJp: "この靴はちょっと高いです。",
    exRead: "この くつは ちょっと たかいです。",
    exCn: "这双鞋有点贵。"
  },
  {
    id: "v160", cat: "i-adj", kana: "やすい", kanji: "安い", romaji: "yasui", pos: "い形", cn: "便宜的",
    exJp: "このスーパーの野菜は安いです。",
    exRead: "この スーパーの やさいは やすいです。",
    exCn: "这家超市的蔬菜很便宜。"
  },
  {
    id: "v161", cat: "i-adj", kana: "あたらしい", kanji: "新しい", romaji: "atarashii", pos: "い形", cn: "新的",
    exJp: "新しいパソコンを買いました。",
    exRead: "あたらしい パソコンを かいました。",
    exCn: "买了新电脑。"
  },
  {
    id: "v162", cat: "i-adj", kana: "ふるい", kanji: "古い", romaji: "furui", pos: "い形", cn: "旧的 / 古老的",
    exJp: "京都には古いお寺が多いです。",
    exRead: "きょうとには ふるい おてらが おおいです。",
    exCn: "京都有很多古老的寺庙。"
  },
  {
    id: "v163", cat: "i-adj", kana: "いい / よい", kanji: "良い", romaji: "ii / yoi", pos: "い形", cn: "好的（否定：よくない）",
    exJp: "今日はいい天気ですね。",
    exRead: "きょうは いい てんきですね。",
    exCn: "今天天气真好啊。"
  },
  {
    id: "v164", cat: "i-adj", kana: "わるい", kanji: "悪い", romaji: "warui", pos: "い形", cn: "坏的 / 差的",
    exJp: "目が悪いので眼鏡をかけます。",
    exRead: "めが わるいので めがねを かけます。",
    exCn: "因为视力不好所以戴眼镜。"
  },
  {
    id: "v165", cat: "i-adj", kana: "あつい", kanji: "暑い / 熱い", romaji: "atsui", pos: "い形", cn: "热的（天气：暑い / 物体：熱い）",
    exJp: "八月は毎日暑いです。",
    exRead: "はちがつは まいにち あついです。",
    exCn: "八月每天都很热。"
  },
  {
    id: "v166", cat: "i-adj", kana: "さむい", kanji: "寒い", romaji: "samui", pos: "い形", cn: "寒冷的（天气）",
    exJp: "冬は寒いですが、雪がきれいです。",
    exRead: "ふゆは さむいですが、ゆきが きれいです。",
    exCn: "冬天虽然冷，但雪很美。"
  },
  {
    id: "v167", cat: "i-adj", kana: "たのしい", kanji: "楽しい", romaji: "tanoshii", pos: "い形", cn: "愉快的 / 开心的",
    exJp: "日本語の勉強は楽しいです。",
    exRead: "にほんごの べんきょうは たのしいです。",
    exCn: "学日语很开心。"
  },
  {
    id: "v168", cat: "i-adj", kana: "おもしろい", kanji: "面白い", romaji: "omoshiroi", pos: "い形", cn: "有趣的",
    exJp: "きのう見た映画はとてもおもしろかったです。",
    exRead: "きのう みた えいがは とても おもしろかったです。",
    exCn: "昨天看的电影非常有趣。"
  },
  {
    id: "v169", cat: "i-adj", kana: "むずかしい", kanji: "難しい", romaji: "muzukashii", pos: "い形", cn: "难的",
    exJp: "漢字は少し難しいです。",
    exRead: "かんじは すこし むずかしいです。",
    exCn: "汉字有一点难。"
  },
  {
    id: "v170", cat: "i-adj", kana: "やさしい", kanji: "易しい / 優しい", romaji: "yasashii", pos: "い形", cn: "简单的 / 温柔的",
    exJp: "先生はとても優しいです。",
    exRead: "せんせいは とても やさしいです。",
    exCn: "老师非常温柔。"
  },
  {
    id: "v171", cat: "i-adj", kana: "いそがしい", kanji: "忙しい", romaji: "isogashii", pos: "い形", cn: "忙碌的",
    exJp: "今週はちょっと忙しいです。",
    exRead: "こんしゅうは ちょっと いそがしいです。",
    exCn: "这周有点忙。"
  },
  {
    id: "v172", cat: "i-adj", kana: "ちかい", kanji: "近い", romaji: "chikai", pos: "い形", cn: "近的",
    exJp: "駅から近いレストランを探しています。",
    exRead: "えきから ちかい レストランを さがしています。",
    exCn: "正在找离车站近的餐厅。"
  },
  {
    id: "v173", cat: "i-adj", kana: "とおい", kanji: "遠い", romaji: "tooi", pos: "い形", cn: "远的",
    exJp: "空港はここから少し遠いです。",
    exRead: "くうこうは ここから すこし とおいです。",
    exCn: "机场离这里有点远。"
  },
  {
    id: "v174", cat: "i-adj", kana: "はやい", kanji: "早い / 速い", romaji: "hayai", pos: "い形", cn: "早的 / 快的",
    exJp: "新幹線はとても速いです。",
    exRead: "しんかんせんは とても はやいです。",
    exCn: "新干线非常快。"
  },
  {
    id: "v175", cat: "i-adj", kana: "おそい", kanji: "遅い", romaji: "osoi", pos: "い形", cn: "晚的 / 慢的",
    exJp: "もう遅いから、帰りましょう。",
    exRead: "もう おそいから、かえりましょう。",
    exCn: "已经很晚了，我们回去吧。"
  },
  {
    id: "v176", cat: "i-adj", kana: "かわいい", kanji: "—", romaji: "kawaii", pos: "い形", cn: "可爱的",
    exJp: "その猫、本当にかわいいですね！",
    exRead: "その ねこ、ほんとうに かわいいですね！",
    exCn: "那只猫真的好可爱啊！"
  },

  // ==================== 11. な形容词 ====================
  {
    id: "v177", cat: "na-adj", kana: "すき", kanji: "好き", romaji: "suki", pos: "な形", cn: "喜欢的",
    exJp: "わたしは日本のアニメが好きです。",
    exRead: "わたしは にほんの アニメが すきです。",
    exCn: "我喜欢日本动漫。"
  },
  {
    id: "v178", cat: "na-adj", kana: "きらい", kanji: "嫌い", romaji: "kirai", pos: "な形", cn: "讨厌的（注意不是い形容词！）",
    exJp: "わたしは虫が嫌いです。",
    exRead: "わたしは むしが きらいです。",
    exCn: "我讨厌虫子。"
  },
  {
    id: "v179", cat: "na-adj", kana: "じょうず", kanji: "上手", romaji: "jouzu", pos: "な形", cn: "擅长的 / 拿手的",
    exJp: "日本語がお上手ですね。",
    exRead: "にほんごが おじょうずですね。",
    exCn: "您的日语真好啊。"
  },
  {
    id: "v180", cat: "na-adj", kana: "へた", kanji: "下手", romaji: "heta", pos: "な形", cn: "不擅长的 / 笨拙的",
    exJp: "わたしは絵が下手です。",
    exRead: "わたしは えが へたです。",
    exCn: "我不擅长画画。"
  },
  {
    id: "v181", cat: "na-adj", kana: "きれい", kanji: "—", romaji: "kirei", pos: "な形", cn: "漂亮的 / 干净的（注意是な形！）",
    exJp: "部屋をきれいに掃除しました。",
    exRead: "へやを きれいに そうじしました。",
    exCn: "把房间打扫得很干净。"
  },
  {
    id: "v182", cat: "na-adj", kana: "げんき", kanji: "元気", romaji: "genki", pos: "な形", cn: "精神的 / 健康的",
    exJp: "お元気ですか。はい、元気です。",
    exRead: "おげんきですか。はい、げんきです。",
    exCn: "你好吗？是的，我很好。"
  },
  {
    id: "v183", cat: "na-adj", kana: "しずか", kanji: "静か", romaji: "shizuka", pos: "な形", cn: "安静的",
    exJp: "静かなカフェで本を読みます。",
    exRead: "しずかな カフェで ほんを よみます。",
    exCn: "在安静的咖啡馆里看书。"
  },
  {
    id: "v184", cat: "na-adj", kana: "にぎやか", kanji: "賑やか", romaji: "nigiyaka", pos: "な形", cn: "热闹的",
    exJp: "週末の駅はとてもにぎやかです。",
    exRead: "しゅうまつの えきは とても にぎやかです。",
    exCn: "周末的车站非常热闹。"
  },
  {
    id: "v185", cat: "na-adj", kana: "べんり", kanji: "便利", romaji: "benri", pos: "な形", cn: "方便的",
    exJp: "スマホは本当に便利です。",
    exRead: "スマホは ほんとうに べんりです。",
    exCn: "智能手机真的很方便。"
  },
  {
    id: "v186", cat: "na-adj", kana: "ゆうめい", kanji: "有名", romaji: "yuumei", pos: "な形", cn: "有名的（注意是な形！）",
    exJp: "ここは有名な観光地です。",
    exRead: "ここは ゆうめいな かんこうちです。",
    exCn: "这里是有名的观光胜地。"
  },
  {
    id: "v187", cat: "na-adj", kana: "ひま", kanji: "暇", romaji: "hima", pos: "な形", cn: "空闲的",
    exJp: "今度、暇なときに会いましょう。",
    exRead: "こんど、ひまな ときに あいましょう。",
    exCn: "下次有空的时候见面吧。"
  },
  {
    id: "v188", cat: "na-adj", kana: "たいせつ", kanji: "大切", romaji: "taisetsu", pos: "な形", cn: "重要的 / 珍贵的",
    exJp: "家族はわたしにとって大切です。",
    exRead: "かぞくは わたしにとって たいせつです。",
    exCn: "家人对我来说很重要。"
  },
  {
    id: "v189", cat: "na-adj", kana: "しんせつ", kanji: "親切", romaji: "shinsetsu", pos: "な形", cn: "热心的 / 亲切的",
    exJp: "道に迷ったとき、親切な人が教えてくれました。",
    exRead: "みちに まよったとき、しんせつな ひとが おしえてくれました。",
    exCn: "迷路的时候，热心人给我指了路。"
  },

  // ==================== 12. 疑问与连词 ====================
  {
    id: "v190", cat: "question", kana: "なに / なん", kanji: "何", romaji: "nani / nan", pos: "疑问词", cn: "什么",
    exJp: "これは何ですか。",
    exRead: "これは なんですか。",
    exCn: "这是什么？"
  },
  {
    id: "v191", cat: "question", kana: "だれ", kanji: "誰", romaji: "dare", pos: "疑问词", cn: "谁（礼貌：どなた）",
    exJp: "あの人は誰ですか。",
    exRead: "あの ひとは だれですか。",
    exCn: "那个人是谁？"
  },
  {
    id: "v192", cat: "question", kana: "どこ", kanji: "—", romaji: "doko", pos: "疑问词", cn: "哪里",
    exJp: "トイレはどこですか。",
    exRead: "トイレは どこですか。",
    exCn: "洗手间在哪里？"
  },
  {
    id: "v193", cat: "question", kana: "いつ", kanji: "—", romaji: "itsu", pos: "疑问词", cn: "什么时候",
    exJp: "誕生日はいつですか。",
    exRead: "たんじょうびは いつですか。",
    exCn: "你的生日是什么时候？"
  },
  {
    id: "v194", cat: "question", kana: "いくら", kanji: "—", romaji: "ikura", pos: "疑问词", cn: "多少钱",
    exJp: "すみません、これはいくらですか。",
    exRead: "すみません、これは いくらですか。",
    exCn: "不好意思，请问这个多少钱？"
  },
  {
    id: "v195", cat: "question", kana: "どう", kanji: "—", romaji: "dou", pos: "疑问词", cn: "怎么样 / 如何",
    exJp: "日本の生活はどうですか。",
    exRead: "にほんの せいかつは どうですか。",
    exCn: "在日本的生活怎么样？"
  },
  {
    id: "v196", cat: "question", kana: "どうして / なぜ", kanji: "—", romaji: "doushite / naze", pos: "疑问词", cn: "为什么",
    exJp: "どうして日本語を勉強していますか。",
    exRead: "どうして にほんごを べんきょうしていますか。",
    exCn: "你为什么在学日语？"
  },
  {
    id: "v197", cat: "question", kana: "どれ", kanji: "—", romaji: "dore", pos: "疑问词", cn: "哪一个（三者及以上）",
    exJp: "あなたの傘はどれですか。",
    exRead: "あなたの かさは どれですか。",
    exCn: "哪一把是你的伞？"
  },
  {
    id: "v198", cat: "question", kana: "これ / それ / あれ", kanji: "—", romaji: "kore / sore / are", pos: "代词", cn: "这个 / 那个 / 那个（远处）",
    exJp: "これをください。",
    exRead: "これを ください。",
    exCn: "请给我这个。"
  },
  {
    id: "v199", cat: "question", kana: "ここ / そこ / あそこ", kanji: "—", romaji: "koko / soko / asoko", pos: "代词", cn: "这里 / 那里 / 那里（远处）",
    exJp: "ここに座ってもいいですか。",
    exRead: "ここに すわってもいいですか。",
    exCn: "我可以坐在这里吗？"
  },
  {
    id: "v200", cat: "question", kana: "でも", kanji: "—", romaji: "demo", pos: "连词", cn: "但是 / 不过",
    exJp: "日本語は難しいです。でも、楽しいです。",
    exRead: "にほんごは むずかしいです。でも、たのしいです。",
    exCn: "日语很难，但是很有趣。"
  },
  {
    id: "v201", cat: "question", kana: "そして", kanji: "—", romaji: "soshite", pos: "连词", cn: "而且 / 然后",
    exJp: "ご飯を食べました。そして、映画を見ました。",
    exRead: "ごはんを たべました。そして、えいがを みました。",
    exCn: "吃了饭，然后看了电影。"
  },
  {
    id: "v202", cat: "question", kana: "それから", kanji: "—", romaji: "sorekara", pos: "连词", cn: "然后 / 此外",
    exJp: "掃除をして、それから買い物に行きます。",
    exRead: "そうじを して、それから かいものに いきます。",
    exCn: "打扫完卫生，然后去买东西。"
  },
  {
    id: "v203", cat: "question", kana: "だから", kanji: "—", romaji: "dakara", pos: "连词", cn: "所以 / 因此",
    exJp: "今日は雨です。だから、出かけません。",
    exRead: "きょうは あめです。だから、でかけません。",
    exCn: "今天下雨，所以不出门了。"
  }
];

// 批量追加扩充词库，并自动去重以保证词条唯一
window.addVocabBatch = function (cat, rows) {
  if (!window._vocabSeenKeys) {
    window._vocabSeenKeys = new Set(
      window.VOCAB_LIST.map((v) => `${v.kana}|${v.kanji}`)
    );
  }
  rows.forEach((row) => {
    const [kana, kanji, romaji, pos, cn, exJp, exRead, exCn] = row;
    const key = `${kana}|${kanji}`;
    if (window._vocabSeenKeys.has(key)) return;
    window._vocabSeenKeys.add(key);
    const id = "v" + String(window.VOCAB_LIST.length + 1).padStart(3, "0");
    window.VOCAB_LIST.push({ id, cat, kana, kanji, romaji, pos, cn, exJp, exRead, exCn });
  });
};
