import ArticlePanel from './ArticlePanel';
import ToolPanel from './ToolPanel';
import './InfoPanel.css';

/**
 * 右侧信息面板
 *
 * 根据触发对象类型切换内容：
 * - null → 默认角色信息（玩家未靠近任何建筑）
 * - article → 文章列表 / 文章详情
 * - tool → 工具列表 / 工具详情
 * - profile → 角色详情
 */
export default function InfoPanel({
  triggeredObject,
  player,
  readArticleIds,
  likedArticleIds,
  onReadArticle,
  onLikeArticle,
  openedToolIds,
  onOpenTool,
}) {
  const triggerType = triggeredObject?.type || 'profile';
  const title = triggeredObject?.name || '角色信息';

  const renderContent = () => {
    switch (triggerType) {
      case 'article':
        return (
          <ArticlePanel
            key={triggeredObject.id}
            readArticleIds={readArticleIds}
            likedArticleIds={likedArticleIds}
            onReadArticle={onReadArticle}
            onLikeArticle={onLikeArticle}
          />
        );

      case 'tool':
        return (
          <ToolPanel
            key={triggeredObject.id}
            openedToolIds={openedToolIds}
            onOpenTool={onOpenTool}
            player={player}
          />
        );

      case 'profile':
      default:
        return (
          <div className="panel-content">
            <h2 className="panel-title">🏠 {title}</h2>
            <div className="panel-stats">
              <div className="stat-row">
                <span className="stat-label">名称</span>
                <span className="stat-value">{player.name}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">等级</span>
                <span className="stat-value">Lv.{player.level}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">经验</span>
                <span className="stat-value">
                  {!isFinite(player.expToNext)
                    ? 'MAX'
                    : `${player.exp} / ${player.expToNext}`}
                </span>
              </div>
              <div className="stat-row">
                <span className="stat-label">金币</span>
                <span className="stat-value stat-value--gold">
                  ◆ {player.gold}
                </span>
              </div>
            </div>
            <div className="panel-avatar">
              <div className="avatar-preview" />
              <span className="avatar-label">像素旅人</span>
            </div>
          </div>
        );
    }
  };

  return (
    <aside className="info-panel pixel-border">
      {renderContent()}
    </aside>
  );
}
