import { useState } from 'react';
import TOOLS from '../data/toolData';
import './ToolPanel.css';

/**
 * 工具面板
 * - list 视图：展示 4 个工具卡片
 * - detail 视图：工具详情 + 使用按钮（免费）/ 即将开放（付费）
 * - 首次打开免费工具 +10 EXP，不可重复
 */
export default function ToolPanel({ openedToolIds, onOpenTool }) {
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [selectedId, setSelectedId] = useState(null);

  const selectedTool = TOOLS.find((t) => t.id === selectedId);
  const isOpened = (id) => openedToolIds.includes(id);

  /** 点击工具卡片 → 进入详情 */
  const handleSelect = (tool) => {
    setSelectedId(tool.id);
    setView('detail');
  };

  /** 返回列表 */
  const handleBack = () => {
    setView('list');
    setSelectedId(null);
  };

  /** 使用免费工具 */
  const handleUse = () => {
    if (!selectedTool || !selectedTool.isFree) return;
    if (isOpened(selectedTool.id)) return;
    onOpenTool(selectedTool.id);
  };

  // ---- 列表视图 ----
  if (view === 'list') {
    return (
      <div className="panel-content">
        <h2 className="panel-title">🔧 工具屋</h2>
        <p className="panel-hint">点击工具查看详情</p>
        <ul className="tool-list">
          {TOOLS.map((tool) => {
            const opened = isOpened(tool.id);
            return (
              <li key={tool.id} className="tool-card">
                <button
                  className="tool-card__btn"
                  onClick={() => handleSelect(tool)}
                >
                  <div className="tool-card__header">
                    <span className="tool-card__name">
                      {opened && (
                        <span className="tool-card__opened-mark">✓</span>
                      )}
                      {tool.name}
                    </span>
                    <span
                      className={`tool-card__badge ${tool.isFree ? 'tool-card__badge--free' : 'tool-card__badge--paid'}`}
                    >
                      {tool.isFree ? '免费' : `${tool.goldPrice}G`}
                    </span>
                  </div>
                  <span className="tool-card__desc">{tool.description}</span>
                  <span className="tool-card__type">类型：{tool.type}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ---- 详情视图 ----
  const opened = isOpened(selectedId);

  return (
    <div className="panel-content">
      <button className="tool-back-btn pixel-btn" onClick={handleBack}>
        ← 返回列表
      </button>

      <h2 className="panel-title">{selectedTool.name}</h2>

      <div className="tool-detail">
        <div className="tool-detail__row">
          <span className="tool-detail__label">类型</span>
          <span className="tool-detail__value">{selectedTool.type}</span>
        </div>
        <div className="tool-detail__row">
          <span className="tool-detail__label">价格</span>
          <span
            className={`tool-detail__value ${selectedTool.isFree ? 'tool-detail__value--free' : 'tool-detail__value--paid'}`}
          >
            {selectedTool.isFree ? '免费' : `${selectedTool.goldPrice} 金币`}
          </span>
        </div>

        <p className="tool-detail__desc">{selectedTool.description}</p>

        {selectedTool.isFree ? (
          <div className="tool-detail__action">
            <button
              className={`pixel-btn tool-use-btn ${opened ? 'tool-use-btn--done' : ''}`}
              onClick={handleUse}
              disabled={opened}
            >
              {opened ? '已使用 (+10 EXP ✓)' : '使用工具'}
            </button>
            {!opened && (
              <span className="tool-exp-hint">首次使用获得 +10 EXP</span>
            )}
          </div>
        ) : (
          <div className="tool-detail__locked">
            <span className="tool-locked-icon">🔒</span>
            <span className="tool-locked-text">即将开放</span>
            <span className="tool-locked-hint">
              需要 {selectedTool.goldPrice} 金币 · 暂未开放购买
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
