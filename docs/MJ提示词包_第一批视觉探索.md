# MJ 提示词包：第一批视觉探索

用途：为像素博客 RPG / MMO-Blog / 赛博拾荒者式个人世界生成第一批概念图。  
原则：先做风格探索，不直接当最终游戏素材；后续由即梦或人工像素编辑转成固定规格。

## 使用建议

第一轮不要批量生成太多，建议先跑：

1. 地图整体风格 3 张：森林营地、赛博废土、古董档案馆。
2. 建筑概念 3 张：文章馆、工具屋、角色屋。
3. 主角概念 1 张：拾荒者旅人。

优先选择结构清晰、地面区域干净、建筑轮廓明确的图。

## 通用负面约束

可按需要追加到 prompt 末尾：

```text
--no photorealistic, 3d render, cinematic lighting, blurry, complex perspective, excessive details, text, logo, watermark, gradient-heavy background
```

说明：

- `isometric pixel art` 适合概念图和建筑参考。
- 如果要更贴近当前项目地图，可把 `isometric` 换成 `top-down pixel art RPG map`。
- MJ 输出不是严格 32x32 点阵，后续需要转规格、限色、修边。

## 版本参数规则

当前项目使用新版 MJ 参数，不再使用旧的 `--v 6.0`。

- 地图整体风格、建筑概念、UI 参考：默认使用 `--v 8`。
- 角色造型、偏二次元或可爱风角色参考：优先使用 `--niji 7`。
- 如果后续 MJ 版本再次升级，先更新本节，再批量替换 prompt 末尾参数。

## 画幅比例规则

不要所有图都使用 `--ar 1:1`。不同用途分开：

- 地图整体风格图：优先使用 `--ar 16:9`，适合博客首屏、地图氛围、横向探索场景。
- 地图 tile / 单个地块参考：可以使用 `--ar 1:1`。
- 建筑概念图：使用 `--ar 1:1`，方便后续裁成 64x64 / 96x96 透明素材。
- 角色概念图：使用 `--ar 1:1`，方便后续转 32x32 spritesheet。
- UI 面板参考：可用 `--ar 4:3` 或 `--ar 16:9`，不要默认 1:1。

给 Gemini 生成新 prompt 时要额外加一句：

```text
不要使用 --v 6.0。地图、建筑和 UI prompt 统一使用 --v 8；角色 prompt 优先使用 --niji 7。地图整体风格图不要用 --ar 1:1，优先用 --ar 16:9；建筑和角色才使用 --ar 1:1。
```

---

## 1. 地图整体风格图

### A. 森林拾荒者营地

用途：温和、有探索感的主地图方向，适合早期博客首页。

```text
isometric pixel art RPG map, a scavenger base hidden in a dense forest, rusted scrap metal shelters overgrown with moss, abandoned satellite dish under tree canopies, flickering holographic monitor on a tree stump, clear walkable ground paths, clean tile-based layout, readable silhouettes, cozy sunset lighting, retro 16-bit game aesthetic, limited color palette, crisp pixel edges --ar 16:9 --v 8 --no photorealistic, 3d render, blurry, text, logo, watermark, excessive details
```

落地注意：

- 选地面路径最清楚的一张。
- 后续可拆成草地、泥路、树、废铁棚、终端机。

### B. 赛博废土营地

用途：更贴近“赛博拾荒者”的长期主视觉。

```text
isometric pixel art RPG map, desolate cyberpunk scavenger wasteland camp, shattered neon signs lying in dusty ground, tangled glowing power cables, broken terminals, industrial debris, small safe camp in the center, clear walkable tile paths, muted earth palette with cyan and magenta neon accents, flat colors, crisp pixel edges, readable game map layout --ar 16:9 --v 8 --no photorealistic, 3d render, cinematic poster, blurry, text, logo, watermark, excessive smoke
```

落地注意：

- 霓虹只做点缀，不要让整张图太花。
- 适合工具屋、终端、项目展示区域。

### C. 古董数据档案馆

用途：文章馆/个人履历区的整体风格参考。

```text
isometric pixel art RPG interior map, abandoned antique archive room, shelves filled with old books, data tapes and CRT monitors, dusty floor tiles, warm light streaming from cracks in the wall, cozy but melancholic atmosphere, organized tile grid layout, clear walking space, retro 16-bit game style, clean pixel edges, limited color palette --ar 16:9 --v 8 --no photorealistic, 3d render, blurry, text, logo, watermark, messy perspective
```

落地注意：

- 可作为文章馆内部或文章分类区域参考。
- 注意保留足够空地，否则不适合做地图。

---

## 2. 三栋建筑概念

建筑图优先看：轮廓清楚、底部平整、入口明确、可缩成 64x64 或 96x96。

### A. 文章馆

```text
isometric pixel art building asset, small cozy blog archive house, brick and dark steel construction, single clear entrance, tiny glowing data scroll sign above the roof, book shelves visible through window, 2D RPG building sprite, isolated on plain light background, clean silhouette, flat colors, crisp pixel edges, suitable for 64x64 game asset --ar 1:1 --v 8 --no photorealistic, 3d render, text, logo, watermark, complex background
```

### B. 工具屋

```text
isometric pixel art building asset, scavenger tool shed workshop, roof covered with small solar panels, visible workbench through window, cables and spare parts outside, metallic textures but simple readable shape, single entrance, 2D RPG building sprite, isolated on plain light background, flat colors, crisp pixel edges, suitable for 64x64 or 96x96 game asset --ar 1:1 --v 8 --no photorealistic, 3d render, text, logo, watermark, cluttered background
```

### C. 角色屋

```text
isometric pixel art building asset, small lonely character cabin, vintage radio antenna on top, warm window light, overgrown vines on walls, tiny backpack and boots near the entrance, inviting atmosphere, clean silhouette, 2D RPG building sprite, isolated on plain light background, flat colors, crisp pixel edges, suitable for 64x64 game asset --ar 1:1 --v 8 --no photorealistic, 3d render, text, logo, watermark, complex background
```

---

## 3. 主角基础造型

第一轮只要角色设计概念，不要求直接生成可用行走帧。

### 拾荒者旅人

```text
full body pixel art character concept, scavenger traveler, hooded oversized coat, bulky backpack, utility belt, small sci-fi device on the wrist, simple boots, friendly lonely adventurer feeling, front-facing standing pose, bold readable silhouette, limited 16-color palette, 2D RPG character sprite style, clean white background, crisp pixel edges, suitable to convert into 32x32 sprite later --ar 1:1 --niji 7 --no photorealistic, 3d render, anime portrait, complex pose, weapon focus, text, logo, watermark
```

后续转规格时再做：

- 32x32 idle
- 32x32 walk down / left / right / up
- 4 方向 × 3 帧 = 12 帧 spritesheet

---

## 4. 给即梦的转规格方向

当 MJ 选出概念图后，再给即梦：

```text
参考这张概念图，转成真正可用于 2D RPG 的像素素材。要求：32x32 tile grid，透明背景，16 色限制，清晰轮廓，无抗锯齿，无复杂阴影，适合拼接到俯视像素地图中。
```

建筑：

```text
参考这张建筑概念图，转成 64x64 像素建筑素材，透明背景，底部平整，入口朝下，16-32 色，清晰轮廓，适合放在 32x32 tile map 上。
```

角色：

```text
参考这张角色概念图，制作 32x32 像素角色行走 spritesheet，4 个方向，每方向 3 帧，透明背景，16 色，轮廓清晰，动作简单。
```
