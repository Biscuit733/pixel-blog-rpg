export const QUESTS = [
  {
    id: 'quest_camp_tour',
    title: '营地巡礼',
    description: '发现文章馆、工具屋和角色屋，确认营地的三个核心区域。',
    target: 3,
    reward: { exp: 20, gold: 10 },
    getCurrent: ({ discoveredObjectIds }) => {
      const requiredIds = ['article_hall', 'tool_house', 'profile_house'];
      return requiredIds.filter((id) => discoveredObjectIds.includes(id)).length;
    },
  },
  {
    id: 'quest_first_read',
    title: '读取第一份档案',
    description: '打开文章馆，阅读任意一篇文章，验证阅读获得 EXP 的核心循环。',
    target: 1,
    reward: { exp: 30, gold: 5 },
    getCurrent: ({ readArticleIds }) => Math.min(readArticleIds.length, 1),
  },
  {
    id: 'quest_tool_trial',
    title: '工具试运行',
    description: '在工具屋使用任意一个免费工具，确认工具箱入口可用。',
    target: 1,
    reward: { exp: 20, gold: 5 },
    getCurrent: ({ openedToolIds }) => Math.min(openedToolIds.length, 1),
  },
  {
    id: 'quest_field_notes',
    title: '拾荒者笔记',
    description: '发现任意 4 个地图目标，形成第一份探索记录。',
    target: 4,
    reward: { exp: 40, gold: 15 },
    getCurrent: ({ discoveredObjectIds }) => Math.min(discoveredObjectIds.length, 4),
  },
];

export function buildQuestProgress(context) {
  return QUESTS.map((quest) => {
    const current = quest.getCurrent(context);
    return {
      ...quest,
      current,
      done: current >= quest.target,
      claimed: context.claimedQuestIds?.includes(quest.id) || false,
    };
  });
}
