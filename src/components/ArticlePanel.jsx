import { useState } from 'react';
import ARTICLES from '../data/articleData';
import './ArticlePanel.css';

/**
 * 文章面板
 * - 内部管理 list / detail 视图切换
 * - 使用 key prop 在离开文章馆时重置为 list（由父组件控制）
 * - 首次阅读 +20 EXP，首次点赞 +5 EXP，均不可重复获得
 */
export default function ArticlePanel({
  readArticleIds,
  likedArticleIds,
  onReadArticle,
  onLikeArticle,
}) {
  const [view, setView] = useState('list'); // 'list' | 'detail'
  const [selectedId, setSelectedId] = useState(null);

  const selectedArticle = ARTICLES.find((a) => a.id === selectedId);

  /** 进入文章详情 → 触发首次阅读经验 */
  const handleSelect = (article) => {
    setSelectedId(article.id);
    setView('detail');
    if (!readArticleIds.includes(article.id)) {
      onReadArticle(article.id);
    }
  };

  /** 返回列表 */
  const handleBack = () => {
    setView('list');
    setSelectedId(null);
  };

  /** 点赞 → 触发首次点赞经验 */
  const handleLike = () => {
    if (!selectedArticle) return;
    if (!likedArticleIds.includes(selectedArticle.id)) {
      onLikeArticle(selectedArticle.id);
    }
  };

  // ---- 列表视图 ----
  if (view === 'list') {
    return (
      <div className="panel-content">
        <h2 className="panel-title">📚 文章馆</h2>
        <p className="panel-hint">点击文章开始阅读</p>
        <ul className="article-list">
          {ARTICLES.map((article) => {
            const isRead = readArticleIds.includes(article.id);
            return (
              <li key={article.id} className="article-card">
                <button
                  className="article-card__btn"
                  onClick={() => handleSelect(article)}
                >
                  <span className="article-card__title">
                    {isRead && <span className="article-card__read-mark">✓</span>}
                    {article.title}
                  </span>
                  <span className="article-card__excerpt">{article.excerpt}</span>
                  <span className="article-card__meta">
                    {article.author} · {article.createdAt}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // ---- 详情视图 ----
  const isRead = readArticleIds.includes(selectedId);
  const isLiked = likedArticleIds.includes(selectedId);

  return (
    <div className="panel-content">
      <button className="article-back-btn pixel-btn" onClick={handleBack}>
        ← 返回列表
      </button>

      <h2 className="panel-title">{selectedArticle.title}</h2>

      <p className="article-meta">
        {selectedArticle.author} · {selectedArticle.createdAt}
      </p>

      <div className="article-body">
        {selectedArticle.content.split('\n').map((line, i) => (
          <p key={i} className="article-paragraph">
            {line}
          </p>
        ))}
      </div>

      <div className="article-actions">
        <span className="article-exp-hint">
          {isRead ? '已阅读 (+20 EXP ✓)' : '首次阅读中…'}
        </span>

        <button
          className={`pixel-btn article-like-btn ${isLiked ? 'article-like-btn--done' : ''}`}
          onClick={handleLike}
          disabled={isLiked}
        >
          {isLiked ? '❤ 已点赞 (+5 EXP)' : '♡ 点赞'}
        </button>
      </div>
    </div>
  );
}
