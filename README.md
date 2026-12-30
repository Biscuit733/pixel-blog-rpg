# 像素博客 RPG

一个像素风个人博客 RPG — 通过移动像素角色探索地图、触发文章阅读和工具使用，获得经验成长。

**技术栈**：React 18 + Vite 5 | 纯 CSS 像素风格 | localStorage 持久化

长期愿景：从单人像素博客逐步演进为 MMO-Blog / 沉浸式数字履历 / 赛博拾荒者式个人世界。访客不只是读者，而是探索者；文章、工具、项目履历和留言都会成为地图中的可探索对象。详见 [长期愿景_MMO-Blog赛博拾荒者](docs/长期愿景_MMO-Blog赛博拾荒者.md)。

---

## 当前已实现功能（MVP 骨架）

### 主界面
- 顶部状态栏：用户名、等级徽章、经验条、金币
- 地图区：20×14 网格地图，三个建筑占位块
- 右侧信息面板：根据触发类型动态切换内容
- Press Start 2P 像素字体 + 暗色主题

### 角色移动
- 方向键 / WASD 控制移动
- 边界检测：不可移出地图范围
- 碰撞检测：不可走入建筑占据的格子
- Chebyshev 距离触发：进入建筑 `triggerRadius` 范围自动切换面板

### 文章系统
- 3 篇模拟文章（像素美学 / RPG 化博客 / AI 协作实录）
- 靠近文章馆 → 面板显示文章列表 → 点击进入详情
- 首次阅读 +20 EXP，首次点赞 +5 EXP
- 同一文章阅读/点赞经验只给一次
- 已读标记 ✓ + 点赞按钮禁用

### 工具系统
- 4 个工具卡片（2 免费 + 2 付费）
- 免费工具：点击"使用" → 首次 +10 EXP
- 付费工具：显示 🔒 锁定 + "即将开放"
- 已使用标记 ✓ + 按钮禁用

### 成长系统
- 经验累加 → 自动逐级升级 → 多余经验滚入下一级
- 6 级满级（Lv1→Lv6），满级后经验不再增长
- 经验规则：阅读 +20 / 点赞 +5 / 开工具 +10

### 持久化
- 玩家数据、已读文章、已点赞文章、已打开工具存入 localStorage
- 刷新页面不丢失进度
- `expToNext` 不持久化（避免 `Infinity` → `null`），加载时由 `level` 重算

---

## 如何安装和启动

```bash
# 进入项目目录
cd pixel-blog-rpg

# 安装依赖
npm install

# 启动开发服务器
npm run dev
# → http://localhost:3000

# 生产构建
npm run build
# → dist/
```

---

## 主要目录结构

```
pixel-blog-rpg/
├── README.md                       # 项目主文档（本文件）
├── package.json                    # 依赖：React 18 + Vite 5
├── vite.config.js                  # Vite 配置
├── index.html                      # 入口 HTML
├── docs/                           # 交接/规划/协作文档
│   ├── README_交接入口.md           #   新线程交接入口
│   ├── 像素博客RPG项目计划书.md      #   项目定位、MVP 范围、技术选型
│   ├── Trae-DSV4第一批任务卡.md     #   5 张开发任务卡
│   ├── Trae-DSV4第二批任务卡.md     #   第二阶段体验修补和展示增强
│   ├── Trae协作说明.md             #   Codex ↔ Trae-DSV4 协作方式
│   ├── 新线程交接说明_像素博客RPG.md #   项目策略、MVP 边界
│   ├── 长期愿景_MMO-Blog赛博拾荒者.md # Gemini 讨论沉淀：长期产品愿景
│   ├── AI工具分工表.md             #   各 AI 工具职责划分
│   ├── AI项目总控流程.md           #   多 AI 协作流程定义
│   ├── Claude_DeepSeek_Token限制提示词.md
│   └── 项目计划书模板.md           #   通用计划书模板
├── src/
│   ├── main.jsx                    # React 入口
│   ├── App.jsx                     # 主组件：全局状态 + 经验回调 + localStorage
│   ├── App.css                     # 主布局 flex 结构
│   ├── data/
│   │   ├── gameData.js             # 玩家初始值、地图数据、经验/升级函数
│   │   ├── articleData.js          # 3 篇模拟文章
│   │   └── toolData.js             # 4 个模拟工具
│   ├── components/
│   │   ├── StatusBar.jsx + .css    # 顶部状态栏
│   │   ├── GameMap.jsx + .css      # 地图网格 + 角色移动 + 触发检测
│   │   ├── InfoPanel.jsx + .css    # 右侧面板路由
│   │   ├── ArticlePanel.jsx + .css # 文章列表 + 详情 + 点赞
│   │   └── ToolPanel.jsx + .css    # 工具列表 + 详情 + 免费使用
│   └── styles/
│       └── pixel.css               # 全局像素 CSS 变量 + 混入 + 字体
├── tools/
│   └── pixel-asset-converter.html  # 本地像素素材转换工具
└── node_modules/
```

---

## 数据结构说明

### 玩家状态

```ts
player = {
  name:      string,   // "像素旅人"
  level:     number,   // 1~6
  exp:       number,   // 当前等级内经验值
  expToNext: number,   // 升级所需（由 getExpToNext(level) 计算，不持久化）
  gold:      number,   // 金币（MVP 仅展示）
}
```

### 地图建筑

```ts
MAP_OBJECTS[i] = {
  id:            string,   // "article_hall" | "tool_house" | "profile_house"
  name:          string,   // 中文显示名
  type:          string,   // "article" | "tool" | "profile"
  col, row:      number,   // 建筑占据的格子（角色不可走入）
  triggerRadius: number,   // Chebyshev 触发半径，2 = 建筑周围 5×5 区域
  icon:          string,   // 占位 emoji
}
```

### 文章

```ts
article = {
  id:        string,   // "a001" ~ "a003"
  title:     string,
  excerpt:   string,   // 列表卡片摘要
  content:   string,   // 正文（\n 分段）
  author:    string,
  createdAt: string,   // "2026-06-20"
}
```

### 工具

```ts
tool = {
  id:          string,   // "tool_preview" | ...
  name:        string,
  description: string,
  type:        string,   // "预览" | "统计" | "地图" | "导出"
  isFree:      boolean,  // 免费/付费
  goldPrice:   number,   // 金币价格
}
```

### 等级经验表

```ts
LEVEL_THRESHOLDS = [0, 100, 250, 500, 900, 1500]
// Lv1→2 需 100, Lv2→3 需 150, Lv3→4 需 250, Lv4→5 需 400, Lv5→6 需 600
// Lv6 为满级，getExpToNext(6) = Infinity
```

---

## localStorage 存档字段

**Key**：`pixel-blog-rpg:save`

```json
{
  "player": {
    "name": "像素旅人",
    "level": 2,
    "exp": 30,
    "gold": 50
  },
  "readArticleIds": ["a001", "a002"],
  "likedArticleIds": ["a001"],
  "openedToolIds": ["tool_preview"]
}
```

说明：
- `expToNext` **不持久化**（可能为 `Infinity`，JSON 不支持），加载时由 `getExpToNext(level)` 重算。
- 清除浏览器数据会丢失进度。第二阶段接后端后迁移至服务端存储。

---

## 已知限制

| 类别 | 限制 | 影响 |
|---|---|---|
| 移动端 | 地图 + 面板最小宽度 ≈1100px，手机屏溢出 | 桌面端优先，移动端布局待 `@media` |
| 地图 | 建筑碰撞为单格占据，无 NPC / 多格建筑 | 第二阶段扩展地图事件系统 |
| 文章 | 正文用 `\n` 分段，不支持 Markdown 渲染 | 3 篇纯文本够用 |
| 工具 | 付费工具永久锁定，免费工具"使用"无实际功能 | 第二阶段接金币消耗 + 工具实现 |
| 金币 | 仅展示，无获取/消耗途径 | 第二阶段加入经济系统 |
| 登录 | 无用户系统，localStorage 绑定浏览器 | 第三阶段接入后端 |
| UI | 满级时经验条显示 "0 / Infinity" | 满级在实际游戏中不可达（MVP 经验上限 105） |

---

## 下一阶段建议

按 [像素博客RPG项目计划书](docs/像素博客RPG项目计划书.md) 第二阶段规划：

当前第二批任务详见 [Trae-DSV4第二批任务卡](docs/Trae-DSV4第二批任务卡.md)：

1. **满级显示修补**：满级显示 `MAX`，不显示 `Infinity`
2. **移动端适配**：桌面保持左右布局，小屏改为上下布局
3. **免费工具真实小功能**：角色预览、文章字数统计
4. **视觉升级准备**：[视觉升级路线](docs/视觉升级路线.md) — tile map 渐进路线、素材规格、MJ/即梦分工
5. **第二阶段自查**：检查布局、经验、防重复和存档兼容

长期方向参考 [MMO-Blog / 赛博拾荒者愿景](docs/长期愿景_MMO-Blog赛博拾荒者.md)，但不要直接把实时多人、宠物、登录、隐藏区域和复杂换装塞进当前 MVP。当前阶段只吸收“地图化文章、阅读得经验、分类区域、未来换装预留”这些思想。

---

## 项目文档

| 文档 | 用途 |
|---|---|
| [docs/README_交接入口.md](docs/README_交接入口.md) | 新线程交接入口，含必读顺序和项目策略 |
| [docs/像素博客RPG项目计划书.md](docs/像素博客RPG项目计划书.md) | 项目定位、MVP 范围、技术选型、风险评估 |
| [docs/长期愿景_MMO-Blog赛博拾荒者.md](docs/长期愿景_MMO-Blog赛博拾荒者.md) | Gemini 讨论沉淀：MMO-Blog、赛博拾荒者、异步社交、换装成长等长期方向 |
| [docs/新线程交接说明_像素博客RPG.md](docs/新线程交接说明_像素博客RPG.md) | 工具分工、MVP 边界、第一批任务卡概要 |
| [docs/Trae-DSV4第一批任务卡.md](docs/Trae-DSV4第一批任务卡.md) | 5 张详细开发任务卡（已全部完成） |
| [docs/Trae-DSV4第二批任务卡.md](docs/Trae-DSV4第二批任务卡.md) | 第二阶段任务卡：体验修补、移动端、工具小功能、视觉升级准备 |
| [docs/Trae协作说明.md](docs/Trae协作说明.md) | Codex ↔ Trae-DSV4 协作方式、省 token 策略 |
| [docs/AI工具分工表.md](docs/AI工具分工表.md) | Codex / DSV4 / Gemini / MJ 各自职责 |
| [docs/AI项目总控流程.md](docs/AI项目总控流程.md) | 多 AI 协作的项目流程定义 |
| [docs/视觉升级路线.md](docs/视觉升级路线.md) | CSS 网格 → tile map 渐进路线、素材规格、MJ/即梦分工 |
| [docs/MJ提示词包_第一批视觉探索.md](docs/MJ提示词包_第一批视觉探索.md) | 第一批地图、建筑、主角概念图提示词 |
| [docs/MJ提示词包_森林拾荒者资产拆分.md](docs/MJ提示词包_森林拾荒者资产拆分.md) | 森林拾荒者方向的建筑、tile、终端机资产提示词 |
| [docs/明日计划_视觉接入第一版.md](docs/明日计划_视觉接入第一版.md) | 下一步计划：用纯前端接入第一批森林拾荒者视觉素材 |
| [docs/Claude_DeepSeek_Token限制提示词.md](docs/Claude_DeepSeek_Token限制提示词.md) | Token 控制规则 |
| [docs/项目计划书模板.md](docs/项目计划书模板.md) | 通用项目计划书模板 |

## 本地工具

| 工具 | 用途 |
|---|---|
| [tools/pixel-asset-converter.html](tools/pixel-asset-converter.html) | 将 MJ / 即梦生成的大图转成透明 PNG 像素素材，支持去洋红/棋盘格背景、裁切、缩放到 96/64/32 |

## 品牌标志

<img src="docs/brand/biscuit-smile.svg" width="40" height="40" alt="Biscuit Lab 笑脸饼干">

本项目统一使用 Biscuit Lab 的 [C 款「笑脸饼干」](docs/brand/biscuit-smile.svg) 作为品牌标志，保留项目名称。
