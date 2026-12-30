import ArticlePanel from './ArticlePanel';
import EventPanel from './EventPanel';
import ToolPanel from './ToolPanel';
import { MAP_OBJECTS } from '../data/gameData';
import { MAP_EVENTS } from '../data/mapData';
import { buildQuestProgress } from '../data/questData';
import './InfoPanel.css';

const DISCOVERY_TARGETS = [
  ...MAP_OBJECTS.map((obj) => ({ id: obj.id, name: obj.name, kind: '建筑' })),
  ...MAP_EVENTS.map((obj) => ({ id: obj.id, name: obj.name, kind: '事件' })),
];

export default function InfoPanel({
  triggeredObject,
  player,
  readArticleIds,
  likedArticleIds,
  onReadArticle,
  onLikeArticle,
  openedToolIds,
  onOpenTool,
  discoveredObjectIds = [],
  claimedQuestIds = [],
  onClaimQuest,
}) {
  const triggerType = triggeredObject?.type || 'profile';
  const title = triggeredObject?.name || '角色信息';
  const quests = buildQuestProgress({
    discoveredObjectIds,
    readArticleIds,
    openedToolIds,
    claimedQuestIds,
  });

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

      case 'event':
        return <EventPanel key={triggeredObject.id} event={triggeredObject} />;

      case 'profile':
      default:
        return (
          <div className="panel-content">
            <h2 className="panel-title">角色信息</h2>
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
              <span className="avatar-label">{title === '角色信息' ? player.name : title}</span>
            </div>

            <div className="quest-log">
              <div className="quest-log__header">
                <span>任务清单</span>
                <span>{quests.filter((quest) => quest.done).length} / {quests.length}</span>
              </div>
              <div className="quest-log__list">
                {quests.map((quest) => (
                  <div
                    key={quest.id}
                    className={`quest-log__item ${quest.done ? 'quest-log__item--done' : ''}`}
                  >
                    <div className="quest-log__top">
                      <span className="quest-log__title">{quest.title}</span>
                      <span className="quest-log__count">{quest.current} / {quest.target}</span>
                    </div>
                    <div className="quest-log__bar">
                      <span
                        className="quest-log__fill"
                        style={{ width: `${Math.min(100, Math.round((quest.current / quest.target) * 100))}%` }}
                      />
                    </div>
                    <p className="quest-log__desc">{quest.description}</p>
                    <div className="quest-log__footer">
                      <span className="quest-log__reward">
                        +{quest.reward.exp} EXP / +{quest.reward.gold}G
                      </span>
                      {quest.claimed ? (
                        <span className="quest-log__status quest-log__status--claimed">
                          已领取
                        </span>
                      ) : quest.done ? (
                        <button
                          className="quest-log__claim"
                          type="button"
                          onClick={() => onClaimQuest?.(quest.id)}
                        >
                          领取奖励
                        </button>
                      ) : (
                        <span className="quest-log__status">进行中</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="discovery-log">
              <div className="discovery-log__header">
                <span>探索日志</span>
                <span>
                  {discoveredObjectIds.length} / {DISCOVERY_TARGETS.length}
                </span>
              </div>
              <div className="discovery-log__list">
                {DISCOVERY_TARGETS.map((target) => {
                  const discovered = discoveredObjectIds.includes(target.id);
                  return (
                    <div
                      key={target.id}
                      className={`discovery-log__item ${discovered ? 'discovery-log__item--done' : ''}`}
                    >
                      <span className="discovery-log__marker">{discovered ? '◆' : '◇'}</span>
                      <span className="discovery-log__name">{target.name}</span>
                      <span className="discovery-log__kind">{target.kind}</span>
                    </div>
                  );
                })}
              </div>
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
