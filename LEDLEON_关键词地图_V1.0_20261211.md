# LEDLEON 关键词地图 V1.0（2026-12-11）

站点：`https://ledleon.com`（Astro 静态站 + Cloudflare Pages，9 语：en / zh / ar / es / ru / de / fr / ja / ko）
本文用途：把「搜什么词 → 落到哪一页 → 现在有没有 → 先做哪个」写成一张可执行的表。所有词都必须能落在一个真实 URL 上，落不了的进缺口清单，不凭空写。

**数据口径（先说清楚）**：本文不引用任何未经核实的搜索量数字。分层依据是「意图强度 + 竞争结构 + 我们现有内容能否正面回答」，分 P0 / P1 / P2 三档。等接入 GSC 与关键词工具后，再用真实曝光替换分层。

---

## 一、现有页面资产（布局的底座）

| 模板 | URL | 每语数量 | 承接的词性 |
|---|---|---|---|
| 首页 | `/` | 1 | 品牌词、品类大词、`LEDLEON` |
| 产品总览 | `/products/` | 1 | 品类词聚合 |
| 系列页 | `/products/<series>/` | 6 | 品类 + 用途（`LED modules for channel letters`） |
| 型号页 | `/products/<series>/<model>/` | 20 | 型号词、参数长尾（`TH-A4514`、`0.72W 6500K module`） |
| 场景总览 | `/applications/` | 1 | 应用词聚合 |
| 场景页 | `/applications/<scene>/` | 4 | 应用 + 规格（`light box module spacing`） |
| 技术问答总表 | `/resources/` | 1 | 问题型词聚合、GEO 抓取入口 |
| 技术笔记 | `/resources/<slug>/` | 8 | 决策型长尾（`IP65 vs IP67`、`12V vs 24V`） |
| 市场总览 | `/markets/` | 1 | 地域词聚合 |
| 市场页 | `/markets/<market>/` | 6 | 地域 + 合规 + 交期（`UL 8750 module USA`） |
| 术语表 | `/glossary/` | 1 | 定义型词、AI 直接引用 |
| 搜索 | `/search/` | 1 | 站内，不参与排名 |

九语合计 **460 页**，其中 sitemap 可索引 450 URL（不含 404 与 search）。

---

## 二、九个词族（按意图由宽到窄）

### A. 品类头词（Head）
`LED module`、`LED sign module`、`injection molded LED module`、`light box LED bar`、`LED strip for signage`、`constant voltage LED driver`、`LED module with lens`

- 落地：首页 + `/products/` + 6 个系列页
- 现状：已有，但首页与产品总览的 H1/H2 目前偏品牌叙述，品类词的覆盖靠系列页承担
- 判断：头词竞争者是 Osram/Philips 级与阿里国际站，靠头词抢首页不现实；**头词只做「覆盖」，不做「主攻」**

### B. 规格长尾（Spec long tail）— 我们最强的一层
`12V vs 24V LED module`、`IP65 vs IP67 light box`、`160 degree beam LED module`、`0.36W LED module`、`6W LED module 6500K`、`CRI 80 sign module`、`module spacing for 100mm deep light box`、`how many modules per square meter light box`

- 落地：型号页 + 8 篇技术笔记 + 术语表
- 现状：**已覆盖约七成**，缺「每平米需要几颗模组」这类算术型词（现在散在 `depth-sets-pitch` 正文里，没有独立答案句）
- 判断：P0。这类词搜索量小但转化极高，且是 AI 回答「how many modules do I need」时的首选引用源

### C. 应用场景词（Application）
`channel letter lighting`、`light box lighting`、`backlit sign module`、`retail signage lighting`、`facade lighting module`、`double-sided light box`

- 落地：4 个场景页 + 首页 `#solutions`
- 现状：已有 4 页；缺 `double-sided`、`pylon sign`、`menu board`、`real estate sign` 四个常见细分
- 判断：P1，新增场景页前先看场景页目前正文深度（每页 <300 词就不加新页，先把现有 4 页做厚）

### D. 合规 / 认证词（Compliance）— 买家筛选器
`UL 8750 LED module`、`cUL listed LED module`、`CE EN 62031`、`RCM AS/NZS 60598`、`ECAS LED`、`RoHS LED module`、`IP68 module certificate`、`WEEE LUCID LED import`

- 落地：市场页（6）+ `#trust` 区块 + 认证集合 `certifications.json`
- 现状：市场页已把「认证 + 税号 + 港口 + 天数」写透；**但站上没有一张证书编号**，按现有规则不挂徽章
- 判断：P0 阻塞项。这类词是德国、澳洲、美国买家的第一道筛子，没有证书号就只能承接信息型流量，接不住询盘

### E. 问题型词（Question / AI 引用）— GEO 主战场
`what is L70`、`what does IP67 mean`、`do I need UL for a sign`、`how deep should a light box be`、`how many LED modules per letter`、`why do LED modules flicker`、`can I use 12V module on 24V supply`、`what is a colour bin`

- 落地：术语表（16 条）+ 技术问答总表 + 8 篇技术笔记
- 现状：**这是本轮补的一层**。术语表 16 条每条一句话，`DefinedTermSet` 结构化，AI 抓取时能直接取到定义句
- 判断：P0。问题型词是 ChatGPT / Perplexity / AI Overviews 引用率最高的一类，且不需要排名到第一也能被引用

### F. 交易型词（Transactional）
`LED module manufacturer`、`LED sign module supplier`、`wholesale LED module`、`MOQ LED module`、`free sample LED module`、`OEM LED module private label`、`LED module price per piece`、`lead time LED module`

- 落地：首页 CTA + `/products/custom-oem/` + 报价表单
- 现状：`custom-oem` 有，但「MOQ / 打样 / 交期 / 阶梯价」没有独立页，只在表单和零散文案里
- 判断：P1，缺一个「采购条件」页（MOQ、样品政策、付款、交期、包装）承接这类词；这页同时能减少无效询盘

### G. 对比 / 替代词（Comparison）
`2835 vs 3030 LED module`、`SMD vs COB light box`、`injection molded vs potted module`、`neon flex vs LED module`、`LED module vs LED strip for channel letters`

- 落地：技术笔记只覆盖了 `moulded-vs-potted` 一对；其余无
- 现状：**最大空白**。对比词竞争低、意图强，且天然适合做成「结论先行」的表格式长文
- 判断：P1，按季度排 4 篇：`SMD vs COB`、`2835 vs 3030`、`module vs strip for channel letters`、`neon flex vs module`

### H. 地域 / 市场词（Geo）
`LED module supplier USA`、`UL module for sign Canada`、`RCM LED Australia`、`ECAS LED UAE`、`CE LED Germany`、`LED module UK sign maker`、`沙特 LED 模组`、`墨西哥 letrero LED módulo`

- 落地：`/markets/` + 6 个市场页
- 现状：6 国已做，都是「市场 + 品类 + 认证 + 电压 + 天数」的长尾组合
- 判断：P1 扩展顺序建议 **沙特（SASO/SABER）→ 墨西哥（NOM）→ 印度（BIS IS 10322）→ 越南/印尼**，与现有客户分布对齐后再定

### I. 九语本地词（不是英文直译）
| 语种 | 当地实际搜索写法（示例） | 注意 |
|---|---|---|
| 中文 | LED 模组、灯箱模组、注塑模组、发光字光源、模组间距 | 「模组/模块」混用，两词都要出现 |
| 阿语 | وحدة LED للافتات、إضاءة صناديق、حرف بارز | RTL 下数字区间一律「من X إلى Y」 |
| 西语 | módulo LED para letreros、caja de luz、letra de canal | 拉美用 `letrero`，西班牙用 `rótulo`，两词都布 |
| 俄语 | светодиодный модуль для вывески、световой короб | 词序长，标题要留余量 |
| 德语 | LED-Modul für Lichtkasten、Buchstabenprofil | 复合词长，H1 不超过 60 字符 |
| 法语 | module LED pour enseigne、caisson lumineux | `enseigne` 是主词 |
| 日语 | LED モジュール 看板、ライトボックス、チャンネルレター | 汉字与片假名两套写法都布 |
| 韩语 | LED 모듈 간판、라이트박스 | 空格分词，`keep-all` 已修 |

---

## 三、布局矩阵（词族 × 落地页 × 现状）

| 词族 | 主落地页 | 现状 | 优先级 |
|---|---|---|---|
| A 品类头词 | 首页 / 产品总览 / 6 系列 | 有，覆盖不深 | P2 |
| B 规格长尾 | 型号页 / 技术笔记 / 术语表 | 七成 | P0（补算术型答案句） |
| C 应用场景 | 4 场景页 | 有，深度待查 | P1 |
| D 合规认证 | 6 市场页 / #trust | 有框架，缺证书号 | P0（阻塞） |
| E 问题型 | 术语表 / 问答总表 / 笔记 | **本轮新建** | P0 |
| F 交易型 | 首页 CTA / custom-oem | 缺采购条件页 | P1 |
| G 对比替代 | 技术笔记 | 仅 1/5 | P1 |
| H 地域 | 市场页 | 6/10 | P1 |
| I 本地词 | 全站九语 | 已本地化 | 持续 |

---

## 四、写作规范（保证词能落地而不是堆砌）

1. **一词一页**：同一词族不建两页互相抢词；新页必须回答一个现有页没回答的问题。
2. **TDK 组合公式**：title = 品类 + 关键规格 + 数字承诺（天数/型号数）；description = 一句痛点 + 一句证据；H1 与 title 不同句但同义。
3. **首段 60 字内出结论**：AI 摘取优先取首段，别把结论放第三段。
4. **每页至少一个「可被引用的事实句」**：带数字、带条件、带边界（如「pitch mm ≈ depth mm，仅 160° 光学」）。
5. **内链规则**：术语 → 技术笔记 → 系列/型号 → 报价；市场页 → 市场总览 → 其余市场；每条笔记回链一个系列页。禁止孤岛页。
6. **不许空壳**：正文 <300 词不发页（术语表条目按条目计，不按页计）。
7. **禁词**：最好 / 第一 / 全球领先 / 绝对化表述；不出现公司名与工厂名。

---

## 五、GEO（被 AI 引用）的六条硬规则

1. `llms.txt` 保持「一句话一条结论」，每条带 URL，模型可直接摘。
2. 结构化数据齐全：`Organization` / `WebSite` / `BreadcrumbList` / `FAQPage` / `DefinedTermSet` / `WebPage(about=Country)`。
3. 问题型内容用「问句做标题、一句话做答案、再补边界条件」的三段式。
4. 同一事实在站内只出现一次权威版本，其余页面链接过去，避免模型取到互相矛盾的版本。
5. 数字必须带口径（测试条件、温度、光学角度），否则模型会当成绝对承诺引用。
6. robots 已放行 GPTBot / OAI-SearchBot / ClaudeBot / PerplexityBot / Google-Extended。

---

## 六、缺口清单与排期

**P0（下一轮就做）**
1. 证书编号（CE/UKCA/UL/RCM/ECAS）覆盖型号清单 → 补进市场页与 `#trust`，解除合规词的转化阻塞。
2. 算术型答案句：每平米模组数、单字模组数、单箱瓦数估算 → 可在术语表与技术笔记各补一处。
3. 长尾词的真实曝光校验：接 GSC，按月导出 query，替换本文的分层。

**P1（一到两个月）**
4. 采购条件页 `/how-to-buy/`（MOQ、样品、付款、交期、包装、验货）。
5. 对比型技术笔记 4 篇（SMD vs COB、2835 vs 3030、module vs strip、neon flex vs module）。
6. 市场页扩到 8–10 国（沙特、墨西哥优先）。
7. 现有 4 个场景页做厚到 350 词以上，再考虑新增细分场景。

**P2（季度级）**
8. 型号实拍图补齐，`Product` schema 补 `image`。
9. 头词专题页（`/led-modules/` 品类聚合页，与 `/products/led-modules/` 合并考虑，避免抢词）。
10. 九语本地词的口语化微调（找母语者过一遍德语/法语/日语/韩语）。

---

## 七、本轮已落地的部分

- 新增 `/glossary/`（九语），16 条术语，`DefinedTermSet` 结构化，页脚与 `llms.txt` 已挂。
- 术语选择只取「决定订单的词」，不取百科词：模组、SMD、COB、透镜、光束角、间距、光效、色温、显色、色区、IP、L70、恒压、恒流、压降、字边深度。
- 每条定义一句话，含条件与边界，可直接贴进报价单或写给验收员的邮件。

---

## 八、待确认

- 上表 P0 第 1 项需要你提供证书编号与覆盖型号，否则只能停在第 2 项。
- 市场扩展顺序（沙特 / 墨西哥 / 印度 / 东南亚）取决于你现有客户分布，我没有替你定死。
- 是否要建 `/how-to-buy/` 取决于你是否愿意公开 MOQ 与价格区间——公开会更利于承接交易型词，但也会被同行看到。
