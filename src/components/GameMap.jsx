import { useCallback, useEffect } from 'react';
import { MAP_COLS, MAP_ROWS, MAP_OBJECTS } from '../data/gameData';
import './GameMap.css';

// ---------------------------------------------------------------------------
// 纯函数：触发检测
// ---------------------------------------------------------------------------

/**
 * 计算角色与建筑之间的 Chebyshev 距离
 * Chebyshev 距离 = max(|Δcol|, |Δrow|)
 * 适合网格地图：距离 ≤ N 表示以建筑为中心的 (2N+1)×(2N+1) 正方形区域
 */
function chebyshevDist(a, b) {
  return Math.max(Math.abs(a.col - b.col), Math.abs(a.row - b.row));
}

/**
 * 在 objects 中查找角色当前处于触发范围内的建筑
 * - 返回 Chebyshev 距离最近的建筑（`<` 比较，并列时保留数组中先出现的）
 * - 无匹配时返回 null
 * - 纯函数：不依赖 DOM / state，可直接单测
 */
export function findTriggeredObject(pos, objects) {
  let best = null;
  let bestDist = Infinity;

  for (const obj of objects) {
    const dist = chebyshevDist(pos, obj);
    if (dist <= obj.triggerRadius && dist < bestDist) {
      best = obj;
      bestDist = dist;
    }
  }
  return best;
}

// ---------------------------------------------------------------------------
// 组件
// ---------------------------------------------------------------------------

/**
 * 地图组件
 * - 渲染网格地图 + 建筑占位块 + 像素角色
 * - 移动：方向键 / WASD
 * - 边界检测：角色不可移出 MAP_COLS × MAP_ROWS
 * - 碰撞检测：角色不可走入建筑占据的格子 (col, row)
 * - 触发检测：角色进入建筑 triggerRadius 时通知父组件切换面板
 */
export default function GameMap({ playerPos, onPlayerMove, onEnterObject }) {
  // ---- 移动 ----
  const handleKey = useCallback(
    (e) => {
      const dirMap = {
        ArrowUp:    { dr: -1, dc: 0 },
        ArrowDown:  { dr: 1,  dc: 0 },
        ArrowLeft:  { dr: 0,  dc: -1 },
        ArrowRight: { dr: 0,  dc: 1 },
        w: { dr: -1, dc: 0 },
        s: { dr: 1,  dc: 0 },
        a: { dr: 0,  dc: -1 },
        d: { dr: 0,  dc: 1 },
        W: { dr: -1, dc: 0 },
        S: { dr: 1,  dc: 0 },
        A: { dr: 0,  dc: -1 },
        D: { dr: 0,  dc: 1 },
      };

      const dir = dirMap[e.key];
      if (!dir) return;

      e.preventDefault();

      const newRow = playerPos.row + dir.dr;
      const newCol = playerPos.col + dir.dc;

      // 边界检测
      if (newRow < 0 || newRow >= MAP_ROWS || newCol < 0 || newCol >= MAP_COLS) {
        return;
      }

      // 碰撞检测：建筑占据的格子不可走入
      const blocked = MAP_OBJECTS.some(
        (obj) => obj.col === newCol && obj.row === newRow
      );
      if (blocked) return;

      onPlayerMove({ row: newRow, col: newCol });
    },
    [playerPos, onPlayerMove]
  );

  // 注册/注销键盘监听
  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  // ---- 触发检测 ----
  useEffect(() => {
    const triggered = findTriggeredObject(playerPos, MAP_OBJECTS);
    onEnterObject(triggered);
  }, [playerPos, onEnterObject]);

  /** 生成网格单元格 */
  const cells = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const isPlayer = playerPos.row === r && playerPos.col === c;
      const building = MAP_OBJECTS.find((obj) => obj.col === c && obj.row === r);

      cells.push(
        <div
          key={`${r}-${c}`}
          className={`map-cell ${isPlayer ? 'map-cell--player' : ''} ${building ? 'map-cell--building' : ''}`}
          style={{ gridRow: r + 1, gridColumn: c + 1 }}
        >
          {isPlayer && <div className="player-sprite" />}
          {building && !isPlayer && (
            <span className="building-icon" title={building.name}>
              {building.icon}
            </span>
          )}
        </div>
      );
    }
  }

  return (
    <section className="game-map pixel-border">
      <div
        className="game-map__grid"
        style={{
          gridTemplateColumns: `repeat(${MAP_COLS}, var(--grid-cell))`,
          gridTemplateRows: `repeat(${MAP_ROWS}, var(--grid-cell))`,
        }}
      >
        {cells}
      </div>

      <div className="game-map__legend">
        <span>↑↓←→ / WASD 移动</span>
      </div>
    </section>
  );
}
