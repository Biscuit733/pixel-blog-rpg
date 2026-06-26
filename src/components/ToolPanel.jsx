import { useState } from 'react';
import TOOLS from '../data/toolData';
import ARTICLES from '../data/articleData';
import './ToolPanel.css';

/**
 * 工具面板
 * - list 视图：展示 4 个工具卡片
 * - detail 视图：工具详情 + 使用按钮（免费）/ 即将开放（付费）
 * - 首次打开免费工具 +10 EXP，不可重复
 * - 免费工具使用后展示真实模拟结果
 */
export default function ToolPanel({ openedToolIds, onOpenTool, player }) {
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [selectedId, setSelectedId] = useState(null);
  const [toolResult, setToolResult] = useState(null); // 工具使用后的结果数据

  const selectedTool = TOOLS.find((t) => t.id === selectedId);
  const isOpened = (id) => openedToolIds.includes(id);

  /** 点击工具卡片 → 进入详情 */
  const handleSelect = (tool) => {
    setSelectedId(tool.id);
    setView('detail');
    setToolResult(null); // 重置，防止跨工具残留旧结果
  };

  /** 返回列表 */
  const handleBack = () => {
    setView('list');
    setSelectedId(null);
  };

  /** 计算文章字数统计结果 */
  const computeWordCountResult = () => {
    const count = ARTICLES.length;
    const totalChars = ARTICLES.reduce(
      (sum, a) => sum + a.content.length,
      0
    );
    const readingTimeMin = Math.max(1, Math.round(totalChars / 400));
    return { articleCount: count, totalChars, readingTimeMin };
  };

  /** 计算角色预览结果（直接取 player） */
  const computePreviewResult = () => ({
    name: player.name,
    level: player.level,
    exp: player.exp,
    expToNext: player.expToNext,
    gold: player.gold,
  });

  /** 使用免费工具：生成模拟结果；首次使用额外 +10 EXP */
  const handleUse = () => {
    if (!selectedTool || !selectedTool.isFree) return;

    // 根据工具 ID 计算模拟结果
    let result = null;
    if (selectedTool.id === 'tool_preview') {
      result = { type: 'preview', data: computePreviewResult() };
    } else if (selectedTool.id === 'tool_wordcount') {
      result = { type: 'wordcount', data: computeWordCountResult() };
    }

    setToolResult(result);
    if (!isOpened(selectedTool.id)) {
      onOpenTool(selectedTool.id);
    }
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
            >
              {opened ? '再次查看结果' : '使用工具'}
            </button>
            <span className="tool-exp-hint">
              {opened ? '经验奖励已领取' : '首次使用获得 +10 EXP'}
            </span>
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

        {/* ---- 工具使用结果 ---- */}
        {toolResult && (
          <div className="tool-result">
            {toolResult.type === 'preview' && (
              <div className="tool-result__preview">
                <h3 className="tool-result__title">角色状态卡片</h3>
                <div className="preview-card">
                  <div className="preview-card__avatar">
                    <div className="preview-card__sprite" />
                  </div>
                  <div className="preview-card__stats">
                    <span className="preview-card__name">
                      {toolResult.data.name}
                    </span>
                    <span className="preview-card__level">
                      Lv.{toolResult.data.level}
                    </span>
                    <span className="preview-card__exp">
                      EXP{' '}
                      {!isFinite(toolResult.data.expToNext)
                        ? 'MAX'
                        : `${toolResult.data.exp} / ${toolResult.data.expToNext}`}
                    </span>
                    <span className="preview-card__gold">
                      ◆ {toolResult.data.gold}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {toolResult.type === 'wordcount' && (
              <div className="tool-result__wordcount">
                <h3 className="tool-result__title">写作统计</h3>
                <div className="wordcount-stats">
                  <div className="wordcount-row">
                    <span className="wordcount-label">文章数量</span>
                    <span className="wordcount-value">
                      {toolResult.data.articleCount} 篇
                    </span>
                  </div>
                  <div className="wordcount-row">
                    <span className="wordcount-label">总字数</span>
                    <span className="wordcount-value">
                      {toolResult.data.totalChars.toLocaleString()} 字
                    </span>
                  </div>
                  <div className="wordcount-row">
                    <span className="wordcount-label">预计阅读</span>
                    <span className="wordcount-value">
                      约 {toolResult.data.readingTimeMin} 分钟
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
