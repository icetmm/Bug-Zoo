# Bug Zoo · 报错标本馆

把一段报错做成一份可验证的病历，再把它做成一只可收藏的标本。

线上体验（静态托管）：<https://bug-zoo.pages.dev>

![收容所首页](docs/screenshots/home.png)

## 它解决什么

- **答案不可信**：搜索到的"报错解决"常常是相似报错的拼接，和眼前这段 stack trace 对不上。
- **不可验证**：结论不给证据行，也没法判断它是从哪一行推出来的，只能试。
- **修完就忘**：同类问题隔几周再犯，之前的排查过程没有留下任何可复用的东西。

Bug Zoo 把这三件事收进同一条链路：贴入报错 → 本地检索与诊断 → 生成病历卡（含证据行与验证步骤）→ 修好后盖章 → 进入图鉴收藏。

## 核心机制

```
粘贴报错
  └─ 脱敏（密钥 / 邮箱 / 用户目录路径 / ANSI 转义）
      └─ 解析（语言、错误类型、依赖栈帧、证据行）
          └─ 本地知识库检索 Top-3
              └─ 本地诊断（病因 / 证据 / 修复步骤 / 置信度）
                  └─ 病历卡（BZ-xxxx）
                      ├─ "我修好了" → 已送别，写入教训
                      └─ "它还在逃" → 保留记录，等待复发计数
                          └─ 图鉴 6 科 30 格
                              └─ 分享（URL 只编码 entryId 列表）
```

### 1. 脱敏与解析

`lib/parse.ts` 先剥离 ANSI 转义，再替换掉密钥、Bearer token、邮箱、`/Users/<name>`、`C:\Users\<name>`、`/home/<name>`，随后截断到 8000 字符再解析（入口层另有 20000 字符上限）。解析产出四项：

| 产物 | 说明 |
| --- | --- |
| `language` | `python` / `node` / `javascript` / `env` / `unknown` |
| `errorType` | 从末 12 行反向匹配 `*Error`、`*Exception`、`ERR_*`、`E[0-9A-Z]{3,}` |
| `frames` | `node_modules/<pkg>`、`site-packages`、`venv` 等依赖栈帧线索 |
| `evidence` | 最多 4 条证据行（含行号），优先命中错误类型与信号词 |

### 2. 检索与证据绑定

`lib/retrieve.ts` 对 30 条知识库全量打分，取 Top-3：

| 命中项 | 加分 |
| --- | --- |
| 匹配 `patterns` 中的任一条 | +40 |
| 匹配 `keywords` | 每条 +8（最多计 5 条） |
| 语言一致 | +10 |
| 匹配 `frames` 栈帧 | 每个 +5 |
| `errorType` 完全一致 | +20 |

**结论必须落在候选内**，这是这条链路的硬约束：

- 本地路径（`lib/diagnose.ts`）直接取 Top-1 条目的病因、证据与验证步骤，不生成知识库外的内容。
- 开启 LLM 时（`lib/llm.ts`），模型只能从给定的 Top-3 候选中返回一个 `entryId`；返回值先过 zod schema，再校验 `entryId` 是否真的在候选里，任何一步失败就丢弃并回退到本地结果。
- Top-1 得分低于 30 时，诊断会被标记为 `uncertainty`，此时只给验证步骤，不给硬结论。

### 3. 病历卡与图鉴

`lib/store.ts` 用 zustand + persist 把记录写到 `localStorage`（键 `bug-zoo-v1`），编号按 `BZ-0001` 递增。同一条知识库条目重复收容不新增图鉴位，只累加个体数并更新 `lastSeenAt`。

`lib/catalog.ts` 由知识库派生 6 科 × 5 = 30 个图鉴位，编号 `ENV/NUL/SYN/ASY/NET/MEM` + 科内序号；科内第 1–3 位为常见、第 4 位少见、第 5 位稀有。

### 4. 分享

`lib/share.ts` 只编码 `{ v: 1, ids: [...] }`，做 base64url 后放进 `?d=`，最多 30 个 `entryId`。链接不包含原始报错、不包含个人信息，接收方用自己的图鉴渲染。

## 技术栈与架构

| 层 | 选型 |
| --- | --- |
| 框架 | Next.js 15（App Router）+ React 19 + TypeScript |
| 样式 | Tailwind CSS 4 |
| 状态与持久化 | zustand + `persist`（localStorage） |
| 动效 | framer-motion |
| 分享卡导出 | html-to-image（`toPng`） |
| 校验 | zod |
| 构建 | `output: "export"` 纯静态导出到 `out/` |

没有后端、没有数据库、没有服务端接口：全部逻辑在浏览器里跑，静态托管的任意静态服务器都能承载。

```
app/
  page.tsx              收容所首页：贴报错、触发收容管线、展示最近收容
  zoo/page.tsx          图鉴：6 科 30 格、收录进度、状态筛选、集齐庆祝
  bug/[id]/page.tsx     病历页外壳，构建时预生成 BZ-0001 ~ BZ-0200
  bug/[id]/bug-detail.tsx  病历页主体：标本卡 + 诊断正文
  plates/page.tsx       标本图版总览
  share/page.tsx        分享的图鉴（读取 ?d= 后渲染）
  proto/page.tsx        卡片与诊断样式预览（样例数据，开发自检用）
  layout.tsx            站点外壳与元信息
  globals.css           主题色、字体与纸张质感
components/
  scan-overlay.tsx      收容过程中的扫描动画与步骤提示
  creature.tsx          标本插画与档案信息
  diagnosis-card.tsx    病因、证据行、修复步骤
  specimen-card.tsx     病历卡：盖章送别 / 还在逃 / 下载分享卡
  zoo-grid.tsx          图鉴网格与科属分区
  celebration.tsx       集齐后的展台庆祝层
  share-card.tsx        分享卡版式，由病历卡通过 toPng 导出为图片
lib/
  parse.ts              脱敏、语言与错误类型识别、证据行提取
  retrieve.ts           知识库打分与 Top-3 检索
  diagnose.ts           本地诊断构建（结论限定在候选内）
  knowledge.ts          30 条错误知识库
  catalog.ts            由图鉴位编号、稀缺度、插画路径派生
  creatures.ts          6 科科属元信息与标本命名
  intake.ts             浏览器端收容管线入口 runIntake()
  llm.ts                可选的 LLM 增强（诊断与命名），失败即回退
  schema.ts             LLM 输出与诊断数据的 zod schema
  store.ts              记录状态、复发计数、送别与迁移
  share.ts              分享链接编解码
  types.ts              领域类型
public/plates/          30 张标本插画（jpg）与缩略图
docs/screenshots/       README 用截图
```

## 本地运行

```bash
npm install
npm run dev        # 开发服务器
npm run build      # 静态导出到 out/
npm run preview    # 本地预览 out/（等价于 npm start）
```

`npm run deploy:cf` 可将 `out/` 直接发布到 Cloudflare Pages 项目 `bug-zoo`（需先 `npx wrangler login`）。

## 截图

| 收容所 | 病历卡 |
| --- | --- |
| ![收容所](docs/screenshots/home.png) | ![病历卡](docs/screenshots/specimen-card.png) |

| 图鉴（6 科 30 格） | 集齐后的展台 |
| --- | --- |
| ![图鉴](docs/screenshots/zoo.png) | ![庆祝](docs/screenshots/celebration.png) |

四张图均在 `docs/screenshots/`：`home.png` 70 KB、`specimen-card.png` 103 KB、`zoo.png` 201 KB、`celebration.png` 244 KB，合计约 617 KB。

## 边界与说明

- **数据只在浏览器**：记录存 `localStorage`（`bug-zoo-v1`），换设备、换浏览器或清缓存后图鉴为空；分享链接只携带 `entryId`，不携带原始报错。
- **静态导出没有服务端**：LLM 增强需要一个能读环境变量的 Node 运行时，静态托管下不可用，默认走纯本地管线且结果完整。若自建 Node 服务，可配置 `LLM_API_KEY`、`LLM_BASE_URL`、`LLM_MODEL`（默认 `deepseek-chat`）启用，超时 8 秒或校验失败均回退本地结果。
- **病历页编号固定**：`/bug/BZ-0001` 至 `/bug/BZ-0200` 在构建时预生成，超出区间的编号直接访问会 404；新记录通过首页收容流程进入。
- **知识库规模**：30 条（6 科各 5 条），对应 30 个图鉴位；科内第 1–3 位常见、第 4 位少见、第 5 位稀有。
- **低置信度不硬猜**：Top-1 得分低于 30 时标记为不确定，只给验证步骤。
