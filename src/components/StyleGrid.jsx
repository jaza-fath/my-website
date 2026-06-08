import StyleCard from './StyleCard.jsx';

export default function StyleGrid({ styles, inputText, copiedId, onCopy }) {
  if (!inputText) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">✨</div>
        <p>Type something above to see styled versions</p>
        <p className="empty-state-hint">
          Try bold, script, symbol text, text art &amp; more — then click Copy
        </p>
      </div>
    );
  }

  if (styles.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">🔍</div>
        <p>No styles match your search</p>
        <p className="empty-state-hint">Try a different keyword or category</p>
      </div>
    );
  }

  return (
    <div className="style-grid">
      {styles.map((style) => (
        <StyleCard
          key={style.id}
          style={style}
          inputText={inputText}
          copiedId={copiedId}
          onCopy={onCopy}
        />
      ))}
    </div>
  );
}
