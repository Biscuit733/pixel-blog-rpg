import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  MAP_COLS,
  MAP_ROWS,
  MAP_OBJECTS,
  VIEWPORT_COLS,
  VIEWPORT_ROWS,
} from '../data/gameData';
import { DECORATIONS, DECOR_PROPS, MAP_EVENTS, PATH_CELL_SET, cellKey } from '../data/mapData';
import articleHallImg from '../assets/buildings/article_hall.png';
import toolHouseImg from '../assets/buildings/tool_house.png';
import profileHouseImg from '../assets/buildings/profile_house.png';
import terminalImg from '../assets/props/terminal.png';
import './GameMap.css';

const BUILDING_IMAGES = {
  article_hall: articleHallImg,
  tool_house: toolHouseImg,
  profile_house: profileHouseImg,
};

const PROP_IMAGES = {
  terminal: terminalImg,
};

const DIRECTION_BY_KEY = {
  ArrowUp: { dr: -1, dc: 0 },
  ArrowDown: { dr: 1, dc: 0 },
  ArrowLeft: { dr: 0, dc: -1 },
  ArrowRight: { dr: 0, dc: 1 },
  w: { dr: -1, dc: 0 },
  s: { dr: 1, dc: 0 },
  a: { dr: 0, dc: -1 },
  d: { dr: 0, dc: 1 },
  W: { dr: -1, dc: 0 },
  S: { dr: 1, dc: 0 },
  A: { dr: 0, dc: -1 },
  D: { dr: 0, dc: 1 },
};

const MOVE_COOLDOWN_MS = 150;

const BLOCKED_CELL_SET = new Set(
  [...MAP_OBJECTS, ...MAP_EVENTS].map((obj) => cellKey(obj.row, obj.col))
);

const BUILDING_BY_CELL = new Map(
  MAP_OBJECTS.map((obj) => [cellKey(obj.row, obj.col), obj])
);

const PROP_BY_CELL = new Map(
  DECOR_PROPS.map((obj) => [cellKey(obj.row, obj.col), obj])
);

const DECORATION_BY_CELL = new Map(
  DECORATIONS.map((obj) => [cellKey(obj.row, obj.col), obj])
);

const EVENT_BY_CELL = new Map(
  MAP_EVENTS.map((obj) => [cellKey(obj.row, obj.col), obj])
);

const TRIGGER_OBJECTS = [...MAP_OBJECTS, ...MAP_EVENTS];

function getTerrainClass(row, col) {
  return PATH_CELL_SET.has(cellKey(row, col)) ? 'map-cell--path' : 'map-cell--grass';
}

function getGrassVariantClass(row, col) {
  if (PATH_CELL_SET.has(cellKey(row, col))) return '';
  const seed = (row * 17 + col * 31) % 11;
  if (seed === 0 || seed === 4) return 'map-cell--grass-shadow';
  if (seed === 7) return 'map-cell--grass-light';
  return '';
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getViewportOrigin(playerPos) {
  return {
    row: clamp(
      playerPos.row - Math.floor(VIEWPORT_ROWS / 2),
      0,
      Math.max(0, MAP_ROWS - VIEWPORT_ROWS)
    ),
    col: clamp(
      playerPos.col - Math.floor(VIEWPORT_COLS / 2),
      0,
      Math.max(0, MAP_COLS - VIEWPORT_COLS)
    ),
  };
}

function getDeadzoneViewportOrigin(origin, playerPos) {
  let nextRow = origin.row;
  let nextCol = origin.col;
  const localRow = playerPos.row - origin.row;
  const localCol = playerPos.col - origin.col;
  const rowMargin = 4;
  const colMargin = 6;

  if (localRow < rowMargin) {
    nextRow = playerPos.row - rowMargin;
  } else if (localRow > VIEWPORT_ROWS - rowMargin - 1) {
    nextRow = playerPos.row - (VIEWPORT_ROWS - rowMargin - 1);
  }

  if (localCol < colMargin) {
    nextCol = playerPos.col - colMargin;
  } else if (localCol > VIEWPORT_COLS - colMargin - 1) {
    nextCol = playerPos.col - (VIEWPORT_COLS - colMargin - 1);
  }

  return {
    row: clamp(nextRow, 0, Math.max(0, MAP_ROWS - VIEWPORT_ROWS)),
    col: clamp(nextCol, 0, Math.max(0, MAP_COLS - VIEWPORT_COLS)),
  };
}

function chebyshevDist(a, b) {
  return Math.max(Math.abs(a.col - b.col), Math.abs(a.row - b.row));
}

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

export default function GameMap({ playerPos, activeObject, onPlayerMove, onEnterObject }) {
  const playerPosRef = useRef(playerPos);
  const lastMoveAtRef = useRef(0);
  const [viewportOrigin, setViewportOrigin] = useState(() => getViewportOrigin(playerPos));

  useEffect(() => {
    playerPosRef.current = playerPos;
  }, [playerPos]);

  useEffect(() => {
    setViewportOrigin((currentOrigin) => {
      const nextOrigin = getDeadzoneViewportOrigin(currentOrigin, playerPos);
      if (nextOrigin.row === currentOrigin.row && nextOrigin.col === currentOrigin.col) {
        return currentOrigin;
      }
      return nextOrigin;
    });
  }, [playerPos]);

  const handleKey = useCallback(
    (e) => {
      const dir = DIRECTION_BY_KEY[e.key];
      if (!dir) return;

      e.preventDefault();

      const now = performance.now();
      if (now - lastMoveAtRef.current < MOVE_COOLDOWN_MS) return;

      const currentPos = playerPosRef.current;
      const newRow = currentPos.row + dir.dr;
      const newCol = currentPos.col + dir.dc;

      if (newRow < 0 || newRow >= MAP_ROWS || newCol < 0 || newCol >= MAP_COLS) {
        return;
      }

      if (BLOCKED_CELL_SET.has(cellKey(newRow, newCol))) return;

      lastMoveAtRef.current = now;
      onPlayerMove({ row: newRow, col: newCol });
    },
    [onPlayerMove]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  useEffect(() => {
    const triggered = findTriggeredObject(playerPos, TRIGGER_OBJECTS);
    onEnterObject(triggered);
  }, [playerPos, onEnterObject]);

  const cells = useMemo(() => {
    const nextCells = [];
    for (let localRow = 0; localRow < VIEWPORT_ROWS; localRow++) {
      for (let localCol = 0; localCol < VIEWPORT_COLS; localCol++) {
        const worldRow = viewportOrigin.row + localRow;
        const worldCol = viewportOrigin.col + localCol;
        const worldKey = cellKey(worldRow, worldCol);
        const building = BUILDING_BY_CELL.get(worldKey);
        const prop = PROP_BY_CELL.get(worldKey);
        const decoration = DECORATION_BY_CELL.get(worldKey);
        const event = EVENT_BY_CELL.get(worldKey);
        const terrainClass = getTerrainClass(worldRow, worldCol);
        const grassVariantClass = getGrassVariantClass(worldRow, worldCol);
        const cellLayer = building
          ? 30 + localRow
          : event
            ? 24 + localRow
            : prop
            ? 20 + localRow
            : decoration
              ? 10 + localRow
              : 1;

        nextCells.push(
          <div
            key={`${localRow}-${localCol}`}
            className={`map-cell ${terrainClass} ${grassVariantClass} ${building ? 'map-cell--building' : ''} ${event ? 'map-cell--event' : ''} ${prop ? 'map-cell--prop' : ''} ${decoration ? 'map-cell--decor' : ''}`}
            style={{ gridRow: localRow + 1, gridColumn: localCol + 1, zIndex: cellLayer }}
          >
            {decoration && !event && !prop && !building && (
              <span
                className={`decor-sprite decor-sprite--${decoration.type}`}
                aria-hidden="true"
              />
            )}
            {prop && !building && (
              <img
                className="prop-sprite"
                src={PROP_IMAGES[prop.asset]}
                alt={prop.name}
                title={prop.name}
              />
            )}
            {event && !building && (
              <>
                <span
                  className={`event-sprite event-sprite--${event.eventKind}`}
                  aria-hidden="true"
                />
                <span className="event-label">{event.name}</span>
              </>
            )}
            {building && (
              <>
                <img
                  className="building-sprite"
                  src={BUILDING_IMAGES[building.id]}
                  alt={building.name}
                  title={building.name}
                />
                <span className="building-label">{building.name}</span>
              </>
            )}
          </div>
        );
      }
    }
    return nextCells;
  }, [viewportOrigin.col, viewportOrigin.row]);

  const playerLocalPos = {
    row: playerPos.row - viewportOrigin.row,
    col: playerPos.col - viewportOrigin.col,
  };
  const isPlayerVisible =
    playerLocalPos.row >= 0 &&
    playerLocalPos.row < VIEWPORT_ROWS &&
    playerLocalPos.col >= 0 &&
    playerLocalPos.col < VIEWPORT_COLS;

  return (
    <section className="game-map pixel-border">
      <div
        className="game-map__grid"
        style={{
          gridTemplateColumns: `repeat(${VIEWPORT_COLS}, var(--grid-cell))`,
          gridTemplateRows: `repeat(${VIEWPORT_ROWS}, var(--grid-cell))`,
        }}
      >
        {cells}
        {isPlayerVisible && (
          <div
            className="player-layer"
            style={{
              gridRow: playerLocalPos.row + 1,
              gridColumn: playerLocalPos.col + 1,
              zIndex: 80 + playerLocalPos.row,
            }}
          >
            <div className="player-sprite" />
          </div>
        )}
      </div>

      <div className="game-map__legend">
        <span>方向键 / WASD 移动 · 区域 {viewportOrigin.col},{viewportOrigin.row}</span>
      </div>
      <div className={`game-map__prompt ${activeObject ? 'game-map__prompt--active' : ''}`}>
        {activeObject
          ? `已靠近：${activeObject.name} · 右侧面板已切换`
          : '探索营地，靠近建筑查看内容'}
      </div>
    </section>
  );
}
