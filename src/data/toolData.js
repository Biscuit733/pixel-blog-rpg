/**
 * 本地模拟工具数据
 * 后续可迁移至后端 API，工具功能可替换为真实实现
 */

const TOOLS = [
  {
    id: 'tool_preview',
    name: '像素角色预览',
    description: '预览你的像素角色在不同场景下的外观效果，支持切换背景和光照。',
    type: '预览',
    isFree: true,
    goldPrice: 0,
  },
  {
    id: 'tool_wordcount',
    name: '文章字数统计',
    description: '统计你所有已发布文章的总字数和平均阅读时间，生成写作报告。',
    type: '统计',
    isFree: true,
    goldPrice: 0,
  },
  {
    id: 'tool_mapmarker',
    name: '自定义地图标记',
    description: '在地图上放置私人标记点，记录探索路线和收藏地点。',
    type: '地图',
    isFree: false,
    goldPrice: 100,
  },
  {
    id: 'tool_exportcard',
    name: '导出角色卡片',
    description: '将你的像素角色和当前等级数据导出为可分享的 PNG 卡片。',
    type: '导出',
    isFree: false,
    goldPrice: 200,
  },
];

export default TOOLS;
