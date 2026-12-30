/**
 * Map visual and lightweight event data.
 * Core building panels still live in gameData.js.
 */

export const PATH_CELLS = [
  { row: 20, col: 19 },
  { row: 19, col: 19 },
  { row: 18, col: 19 },
  { row: 17, col: 19 },
  { row: 16, col: 19 },
  { row: 20, col: 18 },
  { row: 20, col: 20 },
  { row: 19, col: 20 },
  { row: 18, col: 20 },
  { row: 17, col: 20 },

  { row: 16, col: 18 },
  { row: 16, col: 17 },
  { row: 15, col: 17 },
  { row: 14, col: 17 },
  { row: 14, col: 16 },
  { row: 13, col: 16 },
  { row: 12, col: 15 },
  { row: 15, col: 16 },
  { row: 14, col: 15 },
  { row: 13, col: 15 },
  { row: 12, col: 16 },
  { row: 12, col: 17 },

  { row: 16, col: 20 },
  { row: 15, col: 21 },
  { row: 14, col: 22 },
  { row: 13, col: 23 },
  { row: 12, col: 24 },
  { row: 15, col: 20 },
  { row: 14, col: 21 },
  { row: 13, col: 22 },
  { row: 13, col: 24 },
  { row: 12, col: 23 },
  { row: 12, col: 25 },

  { row: 21, col: 19 },
  { row: 21, col: 20 },
  { row: 21, col: 21 },
  { row: 22, col: 21 },
  { row: 22, col: 22 },
  { row: 23, col: 23 },
  { row: 22, col: 18 },
  { row: 22, col: 19 },
  { row: 22, col: 20 },

  { row: 18, col: 16 },
  { row: 18, col: 17 },
  { row: 18, col: 18 },
  { row: 19, col: 17 },
  { row: 19, col: 18 },
  { row: 17, col: 22 },
  { row: 18, col: 22 },
  { row: 18, col: 23 },
  { row: 19, col: 23 },
];

export const DECOR_PROPS = [
  { id: 'terminal_west', name: '旧终端', row: 18, col: 17, asset: 'terminal' },
  { id: 'terminal_east', name: '发光终端', row: 19, col: 22, asset: 'terminal' },
];

export const MAP_EVENTS = [
  {
    id: 'guide_npc',
    name: '营地向导',
    type: 'event',
    eventKind: 'npc',
    col: 18,
    row: 18,
    triggerRadius: 1,
    title: '营地向导',
    body: '这里是像素博客营地。文章馆保存长文，工具屋放实验工具，角色屋记录你的旅程。后续这里会扩展成任务和对话系统。',
    rewardText: '提示：先探索三栋建筑，熟悉 MVP 循环。',
  },
  {
    id: 'notice_board',
    name: '公告牌',
    type: 'event',
    eventKind: 'sign',
    col: 21,
    row: 21,
    triggerRadius: 1,
    title: '今日公告',
    body: '视觉层正在搭建中：森林拾荒者营地、可交互建筑、像素素材转换工具已经接入。下一步会加入任务、NPC 和隐藏区域入口。',
    rewardText: '当前目标：先把纯前端 demo 做成能逛、能读、能互动的样子。',
  },
  {
    id: 'supply_cache',
    name: '旧补给箱',
    type: 'event',
    eventKind: 'cache',
    col: 22,
    row: 22,
    triggerRadius: 1,
    title: '旧补给箱',
    body: '箱子里是一些未分类的素材碎片：未来可以做成头像配件、宠物零件、地图装饰或者文章阅读奖励。',
    rewardText: '预留玩法：材料系统 / 换装系统 / 收藏品。',
  },
];

export const DECORATIONS = [
  { id: 'pine_nw_1', type: 'pine', row: 9, col: 10 },
  { id: 'pine_nw_2', type: 'pine', row: 11, col: 11 },
  { id: 'pine_n_1', type: 'pine', row: 8, col: 18 },
  { id: 'pine_ne_1', type: 'pine', row: 9, col: 28 },
  { id: 'pine_e_1', type: 'pine', row: 15, col: 30 },
  { id: 'pine_se_1', type: 'pine', row: 24, col: 27 },
  { id: 'pine_sw_1', type: 'pine', row: 24, col: 12 },

  { id: 'tree_w_1', type: 'tree', row: 15, col: 10 },
  { id: 'tree_w_2', type: 'tree', row: 19, col: 11 },
  { id: 'tree_e_1', type: 'tree', row: 18, col: 29 },
  { id: 'tree_s_1', type: 'tree', row: 25, col: 20 },

  { id: 'bush_1', type: 'bush', row: 12, col: 13 },
  { id: 'bush_2', type: 'bush', row: 14, col: 19 },
  { id: 'bush_3', type: 'bush', row: 18, col: 25 },
  { id: 'bush_4', type: 'bush', row: 21, col: 16 },
  { id: 'bush_5', type: 'bush', row: 23, col: 24 },

  { id: 'scrap_1', type: 'scrap', row: 12, col: 12 },
  { id: 'scrap_2', type: 'scrap', row: 21, col: 26 },
  { id: 'scrap_3', type: 'scrap', row: 17, col: 24 },
  { id: 'stone_1', type: 'stone', row: 11, col: 22 },
  { id: 'stone_2', type: 'stone', row: 22, col: 13 },
  { id: 'stone_3', type: 'stone', row: 24, col: 18 },
  { id: 'moss_1', type: 'moss', row: 12, col: 18 },
  { id: 'moss_2', type: 'moss', row: 18, col: 25 },
  { id: 'moss_3', type: 'moss', row: 21, col: 16 },
  { id: 'stump_1', type: 'stump', row: 15, col: 13 },
  { id: 'stump_2', type: 'stump', row: 17, col: 27 },
];

export function cellKey(row, col) {
  return `${row}-${col}`;
}

export const PATH_CELL_SET = new Set(PATH_CELLS.map(({ row, col }) => cellKey(row, col)));
