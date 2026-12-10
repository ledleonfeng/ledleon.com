# LEDLEON 官网源码（R1）

ledleon.com 的正式源码仓库。技术栈与硬性规则见上级目录：
`D:\工作台\13.记忆库\03_战略智库\LEDLEON官网开发规格书_CodeBuddy执行版_V1.0.md`

## 快速开始

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产出 dist/，并生成 Pagefind 搜索索引
npm run preview  # 本地预览构建产物
```

## 部署（Cloudflare Pages）

首次：

```bash
npx wrangler pages project create ledleon-site --production-branch main
npx wrangler pages deploy dist --project-name ledleon-site
```

之后接 Git：Cloudflare Pages → Connect to Git → 构建命令 `npm run build`，输出目录 `dist`。
DNS：在 Cloudflare 里把 `ledleon.com` 与 `www` 指向 Pages 项目。

## 目录约定

| 路径 | 作用 |
|---|---|
| `src/content/data/*.json` | 结构化实体：产品线、国别、认证 |
| `src/content/products/*.mdx` | 单个 SKU，一个文件一个型号 |
| `src/i18n/routes.ts` | 语言/国别第一段解析的**唯一真源**（`/de/` 归语言站） |
| `src/i18n/ui.ts` | 界面文案字典（en/de/es） |
| `src/lib/seo.ts` | canonical / hreflang / Schema 生成器 |
| `src/styles/global.css` | 设计令牌，组件只引用变量，禁止写死色值 |

## 当前进度

- **R1 完成**：首页（en/de/es）、设计系统、Header/Footer、hreflang、Organization + WebSite Schema、AVIF 图片、Pagefind。
- R2 待做：产品数据模型落地 + 20 个 SKU + 产品线页 + SKU 模板。

## 内容红线

- 参数、认证、产能一律以原件为准；无依据留空，不猜。
- 型号、认证编号、品牌名永不翻译。
- 不上线客户 Logo（未授权）、底价、供方信息。
