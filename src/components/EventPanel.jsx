import './EventPanel.css';

const KIND_LABEL = {
  npc: 'NPC',
  sign: '公告',
  cache: '补给',
};

export default function EventPanel({ event }) {
  return (
    <div className="event-panel">
      <div className={`event-panel__icon event-panel__icon--${event.eventKind}`} />
      <div className="event-panel__meta">{KIND_LABEL[event.eventKind] || '事件'}</div>
      <h2 className="event-panel__title">{event.title}</h2>
      <p className="event-panel__body">{event.body}</p>
      <div className="event-panel__reward">{event.rewardText}</div>
    </div>
  );
}
