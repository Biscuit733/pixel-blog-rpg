/**
 * 游戏初始数据
 * 后续可迁移至后端 API 或 localStorage
 */

/** 玩家初始状态 */
export const INITIAL_PLAYER = {
  name: '像素旅人',
  level: 1,
  exp: 0,
  expToNext: 100,
  gold: 50,
};

/** 地图尺寸 (格子数) */
export const MAP_COLS = 20;
export const MAP_ROWS = 14;

/** 角色初始位置 (格子坐标) */
export const PLAYER_START = { col: 9, row: 10 };

/**
 * 地图建筑对象
 * - id: 唯一标识
 * - name: 显示名称
 * - type: article(文章馆) | tool(工具屋) | profile(角色屋)
 * - col / row: 格子坐标 (建筑占据的格子，角色不可走入)
 * - triggerRadius: 触发半径 (Chebyshev 距离，即 max(|Δcol|, |Δrow|))
 *   半径 2 = 建筑周围 5×5 区域可触发面板
 * - icon: 占位字符 (后续替换为像素图)
 */
export const MAP_OBJECTS = [
  {
    id: 'article_hall',
    name: '文章馆',
    type: 'article',
    col: 5,
    row: 3,
    triggerRadius: 2,
    icon: '📚',
  },
  {
    id: 'tool_house',
    name: '工具屋',
    type: 'tool',
    col: 14,
    row: 3,
    triggerRadius: 2,
    icon: '🔧',
  },
  {
    id: 'profile_house',
    name: '角色屋',
    type: 'profile',
    col: 9,
    row: 6,
    triggerRadius: 2,
    icon: '🏠',
  },
];

/**
 * 等级经验表
 * 索引 = 等级，值 = 升级所需累计经验
 */
export const LEVEL_THRESHOLDS = [
  0,    // Lv0 (不存在)
  100,  // Lv1 → Lv2
  250,  // Lv2 → Lv3
  500,  // Lv3 → Lv4
  900,  // Lv4 → Lv5
  1500, // Lv5 → Lv6
];

/**
 * 计算指定等级升级所需的经验值
 * LEVEL_THRESHOLDS = [0, 100, 250, 500, 900, 1500]，索引 1~5 为 Lv1~Lv5
 * Lv5 (索引 5) 升 Lv6 需要 1500-900=600 EXP
 * Lv6 (索引 6 ≥ length) 才是满级，返回 Infinity
 */
export function getExpToNext(level) {
  if (level >= LEVEL_THRESHOLDS.length) {
    return Infinity; // 满级
  }
  return LEVEL_THRESHOLDS[level] - LEVEL_THRESHOLDS[level - 1];
}

/**
 * 经验增长 + 自动升级
 * - player.exp 和 player.expToNext 表示"当前等级内的进度"
 * - 累积到 expToNext 后升级，多余经验滚入下一级
 * - 满级后经验不再增长
 * - 返回新 player 对象（不可变更新）
 */
export function gainExp(player, amount) {
  if (amount <= 0) return player;

  let { level, exp, expToNext, gold, name } = player;
  let remaining = amount;

  while (remaining > 0) {
    const need = getExpToNext(level);
    if (need === Infinity) break; // 满级

    const canTake = Math.min(remaining, need - exp);
    exp += canTake;
    remaining -= canTake;

    if (exp >= need) {
      exp = 0;
      level += 1;
      expToNext = getExpToNext(level);
    } else {
      expToNext = need;
    }
  }

  return { name, level, exp, expToNext, gold };
}
