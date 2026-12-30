import './StatusBar.css';

export default function StatusBar({ player }) {
  const { name, level, exp, expToNext, gold } = player;
  const isMaxLevel = !isFinite(expToNext);
  const expPercent = isMaxLevel
    ? 100
    : Math.min(100, Math.round((exp / expToNext) * 100));

  return (
    <header className="status-bar pixel-border">
      <div className="status-bar__left">
        <span className="status-bar__name">{name}</span>
        <span className="status-bar__level">Lv.{level}</span>
      </div>

      <div className="status-bar__center">
        <span className="status-bar__exp-label">EXP</span>
        <div className="status-bar__exp-track">
          <div
            className="status-bar__exp-fill"
            style={{ width: `${expPercent}%` }}
          />
        </div>
        <span className="status-bar__exp-text">
          {isMaxLevel ? 'MAX' : `${exp} / ${expToNext}`}
        </span>
      </div>

      <div className="status-bar__right">
        <span className="status-bar__gold-icon">◆</span>
        <span className="status-bar__gold-amount">{gold}</span>
      </div>
    </header>
  );
}
