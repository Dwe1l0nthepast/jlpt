# JLPT N5–N1 日语学习手账

零依赖、纯静态的日语学习工具站，面向 **五十音 → JLPT N5 → N1** 的长期系统学习。

- **在线访问**：https://Dwe1l0nthepast.github.io/jlpt/
- **主博客**：https://Dwe1l0nthepast.github.io/blog/

## 功能特性

- **五十音速记表**：完整 46 个平/片假名（4 天字源口诀分组）、易混 6 组对比、25 浊音/半浊音、33 拗音。
- **N5–N1 分级词库（按需加载）**：
  - N5：已完整收录约 800 个必考词（16 大场景，含汉字、罗马音、词性、地道例句与假名注音）
  - N4–N1：独立分包目录，按需动态加载，支持声调核与近义辨析备注
- **核心语法库**：内置 40 条 N5 必考句型与 3 条 N4 样板（接续、含义、辨析、例句），支持遮挡自测。
- **背诵与复习辅助**：
  - 一键遮挡假名/读音/中文，点击或悬停翻开核对
  - 浏览器原生日语语音朗读（支持正常 / 0.75x 慢速切换）
  - 随堂测验（按等级/场景/错题本抽查），答错自动收录进错题本
  - 基于内容稳定 ID 的本地进度存储 + JSON 一键导出/导入备份

## 目录结构

```text
.
├─ index.html              # 主页面
├─ styles.css              # 和风手账样式
├─ app.js                  # 动态加载、检索、测验与进度备份引擎
├─ data-kana.js            # 五十音完整数据
├─ data-vocab*.js          # N5 完整词库分包（约 800 词）
└─ data/
   ├─ manifest.js          # N5–N1 等级清单与统一注册中心
   ├─ n5/grammar.js        # N5 核心语法
   ├─ n4/                  # N4 词库与语法（持续扩充）
   ├─ n3/                  # N3 词库与语法（预留）
   ├─ n2/                  # N2 词库与语法（预留）
   └─ n1/                  # N1 词库与语法（预留）
```

## 后续扩充数据方式

- 扩充词汇：直接编辑 `data/<level>/vocab.js`，调用 `window.JLPT.registerVocab(level, category, rows)`。
- 扩充语法：直接编辑 `data/<level>/grammar.js`，调用 `window.JLPT.registerGrammar(level, rows)`。
- 修改后直接 `git push`，GitHub Pages 会自动更新线上页面。
