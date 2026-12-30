# MJ 提示词包：森林拾荒者资产拆分

用途：在已确定“森林拾荒者营地”主视觉方向后，生成可拆分的建筑、地面 tile 和互动物体概念素材。  
目标：为后续即梦转规格、Aseprite/Photoshop 修边、接入 `src/assets/` 做准备。

## 使用规则

- 使用 `--v 8`，不要使用 `--v 6.0`。
- 建筑、tile、单物体统一使用 `--ar 1:1`。
- 建筑和单物体要求纯色背景，方便抠图。
- 地面 tile 使用 `--tile`，生成后仍需人工检查无缝边缘。
- 第一轮可以用 `--stylize 0` 保持结构稳定；如果画面太僵硬，可改成 `--s 50` 或 `--s 100` 做第二轮。

通用风格关键词：

```text
forest scavenger camp, moss, rusty scrap metal, cyan glowing CRT screen, clean pixel edges, 2D RPG game asset, 16-bit aesthetic
```

通用负面约束：

```text
--no photorealistic, 3d render, text, logo, watermark, blurry, complex background, excessive details
```

---

## 1. 建筑类

目标规格：64x64 或 96x96 PNG，后期透明背景。

### 文章馆

用途：博客文章入口，代表知识、档案和阅读。

```text
Full image of an isometric pixel art building, a library for written records in a scavenger camp. Made of salvaged rusty iron and covered in heavy green moss. It has small windows and a prominent, faint cyan-glowing CRT monitor array near the entrance showing abstract screen lines, no readable text. Isolated on a neutral solid light gray background. Clean distinct pixel edges, clear silhouette, 2D RPG building asset style, 16-bit aesthetic, suitable for 64x64 or 96x96 sprite --ar 1:1 --v 8 --stylize 0 --no photorealistic, 3d render, text, logo, watermark, complex background, excessive shading
```

### 工具屋

用途：工具、插件、技术栈入口。

```text
Full image of a small cluttered isometric pixel art utility shed. Constructed from mixed rusty scrap metals, mostly covered in forest moss. Tools and wires hang on the exterior walls. It has a single clear door and a glowing cyan control panel mounted beside it. Isolated on a neutral solid light gray background. Clear silhouette, detailed but readable pixel art, 2D game asset style, suitable for 64x64 or 96x96 sprite --ar 1:1 --v 8 --stylize 0 --no photorealistic, 3d render, text, logo, watermark, cluttered background, complex perspective
```

### 角色屋

用途：个人主页 / 关于我 / 角色信息入口。

```text
Full image of a cozy small isometric pixel art cabin, a personal hideout in a forest scavenger camp. Walls are overgrown with moss and ivy, with visible rusted steel plating. A single small chimney on the roof. Soft warm cyan light glows from small windows. Isolated on a neutral solid light gray background. Clean pixel edges, simple readable silhouette, 2D RPG architecture asset, suitable for 64x64 sprite --ar 1:1 --v 8 --stylize 0 --no photorealistic, 3d render, text, logo, watermark, complex background, complex perspective
```

---

## 2. 地面 Tile

目标规格：32x32 PNG，无缝拼接。

### 草地 Tile

```text
Top-down view of a pixel art seamless texture for a forest floor. Dense green and teal colored grass, heavy moss, very few scattered small pebbles. Minimalist design for tiling. No large objects, no sharp shadows, no complex details. Sprite sheet style, classic 16-bit RPG aesthetic, clean pixel texture --ar 1:1 --tile --v 8 --stylize 0 --no photorealistic, 3d render, large objects, complex shading, text, logo, watermark
```

### 石板路 Tile

```text
Top-down view of a pixel art seamless texture for a pathway in a scavenger camp. Irregular rusty stone slabs mixed with dirt and small patches of moss. Weathered rugged texture, readable grid-friendly pattern. Minimalist design for tiling. Classic 2D game map style, 16-bit aesthetic, clean pixel texture --ar 1:1 --tile --v 8 --stylize 0 --no photorealistic, 3d render, complex perspective, high contrast shading, large objects, text, logo, watermark
```

---

## 3. 功能性单物体

目标规格：32x32 或 64x64 PNG，后期透明背景。

### 发光终端机

用途：文章入口、互动提示、任务终端。

```text
Top-down pixel art game prop, a small weathered terminal. It is a rusty metal box overgrown with forest moss, featuring one prominent cyan-glowing CRT screen. Isolated on a neutral solid light gray background. Clean sharp pixel edges, simple readable function, 2D RPG interactive object, suitable for 32x32 or 64x64 sprite --ar 1:1 --v 8 --stylize 0 --no photorealistic, 3d render, text, logo, watermark, complex detail, gradient shading, complex background
```

---

## 4. 后期转制流程

1. 选图：优先选择轮廓清晰、底部平整、入口朝向明确的图。
2. 抠图：用纯色背景魔棒删除背景。
3. 缩放：使用 Nearest Neighbor 缩小到 64x64、96x96 或 32x32。
4. 限色：尽量压到 16-32 色，统一青色发光色值。
5. 修边：清理抗锯齿、杂点和透明边缘。
6. 对齐：建筑底部对齐 32x32 tile 网格。
7. 入库：放入 `src/assets/buildings/`、`src/assets/tiles/`、`src/assets/props/`。

## 5. 质量检查清单

- 建筑是否能缩到 64x64 后仍可识别？
- 入口方向是否清楚？
- 素材背景是否容易抠掉？
- tile 缩小后边缘是否能无缝拼接？
- 青色发光是否抢过主体？
- 是否出现文字、logo、水印或不可读的假文字？
