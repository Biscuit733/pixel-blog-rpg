import { useState, useCallback, useEffect, useRef } from 'react';
import StatusBar from './components/StatusBar';
import GameMap from './components/GameMap';
import InfoPanel from './components/InfoPanel';
import { INITIAL_PLAYER, PLAYER_START, gainExp, getExpToNext } from './data/gameData';
import { buildQuestProgress } from './data/questData';
import TOOLS from './data/toolData';
import './App.css';

// ---------------------------------------------------------------------------
// localStorage 持久化
// ---------------------------------------------------------------------------
const LS_KEY = 'pixel-blog-rpg:save';

function loadSave() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore corrupt data */ }
  return null;
}

function writeSave(save) {
  try {
    // 剥离 expToNext（可能为 Infinity，JSON 不支持），加载时由 getExpToNext 重算
    const { expToNext, ...playerRest } = save.player;
    localStorage.setItem(LS_KEY, JSON.stringify({
      ...save,
      player: playerRest,
    }));
  } catch { /* quota exceeded — silently skip */ }
}

// ---------------------------------------------------------------------------
// 组件
// ---------------------------------------------------------------------------

/**
 * 像素博客 RPG — 主应用组件
 *
 * 全局状态：
 * - player: 玩家属性（等级、经验、金币）
 * - playerPos: 角色网格坐标
 * - triggeredObject: 当前靠近的建筑（或 null）
 * - readArticleIds: 已读文章 ID 列表（防重复经验）
 * - likedArticleIds: 已点赞文章 ID 列表（防重复经验）
 */
export default function App() {
  // ---- 从 localStorage 恢复或使用初始值 ----
  const [player, setPlayer] = useState(() => {
    const save = loadSave();
    if (save?.player) {
      // expToNext 不持久化，由 level 重算（避免 Infinity → null）
      return { ...save.player, expToNext: getExpToNext(save.player.level) };
    }
    return INITIAL_PLAYER;
  });

  const [readArticleIds, setReadArticleIds] = useState(() => {
    const save = loadSave();
    return save?.readArticleIds || [];
  });

  const [likedArticleIds, setLikedArticleIds] = useState(() => {
    const save = loadSave();
    return save?.likedArticleIds || [];
  });

  const [openedToolIds, setOpenedToolIds] = useState(() => {
    const save = loadSave();
    return save?.openedToolIds || [];
  });

  const [discoveredObjectIds, setDiscoveredObjectIds] = useState(() => {
    const save = loadSave();
    return save?.discoveredObjectIds || [];
  });

  const [claimedQuestIds, setClaimedQuestIds] = useState(() => {
    const save = loadSave();
    return save?.claimedQuestIds || [];
  });

  const [playerPos, setPlayerPos] = useState(PLAYER_START);
  const [triggeredObject, setTriggeredObject] = useState(null);

  // ---- ref Set：原子化互斥，handler 内同步写入，同一 tick 内重复调用直接拦截 ----
  const readSetRef = useRef(new Set(readArticleIds));
  const likedSetRef = useRef(new Set(likedArticleIds));
  const openedSetRef = useRef(new Set(openedToolIds));
  const claimedQuestSetRef = useRef(new Set(claimedQuestIds));

  // ---- 持久化 + ref 同步（effect 在 render 后重建 Set 对齐 state） ----
  useEffect(() => {
    readSetRef.current = new Set(readArticleIds);
    likedSetRef.current = new Set(likedArticleIds);
    openedSetRef.current = new Set(openedToolIds);
    claimedQuestSetRef.current = new Set(claimedQuestIds);
    writeSave({ player, readArticleIds, likedArticleIds, openedToolIds, discoveredObjectIds, claimedQuestIds });
  }, [player, readArticleIds, likedArticleIds, openedToolIds, discoveredObjectIds, claimedQuestIds]);

  // ---- 角色移动 ----
  const handlePlayerMove = useCallback((pos) => {
    setPlayerPos(pos);
  }, []);

  // ---- 建筑触发 ----
  const handleEnterObject = useCallback((obj) => {
    setTriggeredObject(obj);
    if (!obj) return;
    setDiscoveredObjectIds((prev) =>
      prev.includes(obj.id) ? prev : [...prev, obj.id]
    );
  }, []);

  // ---- 经验系统 ----
  // 原子化防重：handler 先同步写 ref Set，再调 setState。
  // 同一 tick 内第二次调用时 Set 中已有该 ID，直接 return，不会走到 setPlayer。
  const handleReadArticle = useCallback((articleId) => {
    if (readSetRef.current.has(articleId)) return;
    readSetRef.current.add(articleId); // 同步写入，阻塞同 tick 后续调用
    setReadArticleIds((prev) =>
      prev.includes(articleId) ? prev : [...prev, articleId]
    );
    setPlayer((prev) => gainExp(prev, 20));
  }, []);

  const handleLikeArticle = useCallback((articleId) => {
    if (likedSetRef.current.has(articleId)) return;
    likedSetRef.current.add(articleId);
    setLikedArticleIds((prev) =>
      prev.includes(articleId) ? prev : [...prev, articleId]
    );
    setPlayer((prev) => gainExp(prev, 5));
  }, []);

  const handleOpenTool = useCallback((toolId) => {
    // 防御：校验 toolId 确实对应一个免费工具，防止外部调用传入付费工具 ID
    const tool = TOOLS.find((t) => t.id === toolId);
    if (!tool || !tool.isFree) return;
    if (openedSetRef.current.has(toolId)) return;
    openedSetRef.current.add(toolId);
    setOpenedToolIds((prev) =>
      prev.includes(toolId) ? prev : [...prev, toolId]
    );
    setPlayer((prev) => gainExp(prev, 10));
  }, []);

  const handleClaimQuest = useCallback((questId) => {
    if (claimedQuestSetRef.current.has(questId)) return;

    const quest = buildQuestProgress({
      discoveredObjectIds,
      readArticleIds,
      openedToolIds,
      claimedQuestIds,
    }).find((item) => item.id === questId);

    if (!quest || !quest.done || quest.claimed) return;

    claimedQuestSetRef.current.add(questId);
    setClaimedQuestIds((prev) =>
      prev.includes(questId) ? prev : [...prev, questId]
    );
    setPlayer((prev) => {
      const next = gainExp(prev, quest.reward.exp);
      return {
        ...next,
        gold: next.gold + quest.reward.gold,
      };
    });
  }, [claimedQuestIds, discoveredObjectIds, readArticleIds, openedToolIds]);

  // ---- 渲染 ----
  return (
    <div className="app">
      <StatusBar player={player} />
      <main className="app__main">
        <GameMap
          playerPos={playerPos}
          activeObject={triggeredObject}
          onPlayerMove={handlePlayerMove}
          onEnterObject={handleEnterObject}
        />
        <InfoPanel
          triggeredObject={triggeredObject}
          player={player}
          readArticleIds={readArticleIds}
          likedArticleIds={likedArticleIds}
          onReadArticle={handleReadArticle}
          onLikeArticle={handleLikeArticle}
          openedToolIds={openedToolIds}
          onOpenTool={handleOpenTool}
          discoveredObjectIds={discoveredObjectIds}
          claimedQuestIds={claimedQuestIds}
          onClaimQuest={handleClaimQuest}
        />
      </main>
    </div>
  );
}
