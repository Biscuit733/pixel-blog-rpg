/**
 * Core game data.
 * Later this can move to backend APIs or a map editor export.
 */

export const INITIAL_PLAYER = {
  name: '像素旅人',
  level: 1,
  exp: 0,
  expToNext: 100,
  gold: 50,
};

export const MAP_COLS = 40;
export const MAP_ROWS = 28;

export const VIEWPORT_COLS = 20;
export const VIEWPORT_ROWS = 14;

export const PLAYER_START = { col: 19, row: 20 };

export const MAP_OBJECTS = [
  {
    id: 'article_hall',
    name: '文章馆',
    type: 'article',
    col: 15,
    row: 12,
    triggerRadius: 2,
    icon: 'article',
  },
  {
    id: 'tool_house',
    name: '工具屋',
    type: 'tool',
    col: 24,
    row: 12,
    triggerRadius: 2,
    icon: 'tool',
  },
  {
    id: 'profile_house',
    name: '角色屋',
    type: 'profile',
    col: 19,
    row: 15,
    triggerRadius: 2,
    icon: 'profile',
  },
];

export const LEVEL_THRESHOLDS = [
  0,
  100,
  250,
  500,
  900,
  1500,
];

export function getExpToNext(level) {
  if (level >= LEVEL_THRESHOLDS.length) {
    return Infinity;
  }
  return LEVEL_THRESHOLDS[level] - LEVEL_THRESHOLDS[level - 1];
}

export function gainExp(player, amount) {
  if (amount <= 0) return player;

  let { level, exp, expToNext, gold, name } = player;
  let remaining = amount;

  while (remaining > 0) {
    const need = getExpToNext(level);
    if (need === Infinity) break;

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
