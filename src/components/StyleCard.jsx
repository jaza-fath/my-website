import { applyStyle } from '../utils/transform.js';
import { detectPrimaryScript } from '../utils/detectScript.js';

function getPreviewFont(style, text) {
  if (!style.previewFont || !text) return style.previewFont;

  const script = detectPrimaryScript(text);
  if (script === 'malayalam') {
    return `"Noto Sans Malayalam", "Noto Serif Malayalam", ${style.previewFont}`;
  }
  if (script === 'arabic') {
    return `"Amiri", "Noto Naskh Arabic", "Scheherazade New", ${style.previewFont}`;
  }
  return style.previewFont;
}

export default function StyleCard({ style, inputText, copiedId, onCopy }) {
  const preview = inputText ? applyStyle(inputText, style) : '';
  const isCopied = copiedId === style.id;
  const isCalligraphyFont = style.isFontPreview;

  const handleCopy = async () => {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      onCopy(style.id);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = preview;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onCopy(style.id);
    }
  };

  const previewStyle = {};
  const fontFamily = getPreviewFont(style, inputText);
  if (fontFamily) previewStyle.fontFamily = fontFamily;
  if (style.previewFontSize) previewStyle.fontSize = style.previewFontSize;

  const textDirection = style.direction
    || (detectPrimaryScript(inputText) === 'arabic' ? 'rtl' : undefined);

  if (textDirection) previewStyle.direction = textDirection;

  return (
    <article className="style-card" data-category={style.category}>
      <header className="style-card-header">
        <h3 className="style-card-title">{style.name}</h3>
        <span className="style-card-category">
          {style.subcategory || style.category}
        </span>
      </header>
      {isCalligraphyFont && (
        <span className="style-card-hint">Calligraphy font preview</span>
      )}
      <p
        className={`style-card-preview${isCalligraphyFont ? ' calligraphy-preview' : ''}`}
        style={Object.keys(previewStyle).length ? previewStyle : undefined}
        aria-label={`${style.name} preview`}
        dir={textDirection}
      >
        {preview || '—'}
      </p>
      <button
        type="button"
        className={`copy-button${isCopied ? ' copied' : ''}`}
        onClick={handleCopy}
        disabled={!preview}
        aria-label={`Copy ${style.name} text`}
      >
        {isCopied ? '✓ Copied!' : 'Copy'}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {isCopied ? `${style.name} copied to clipboard` : ''}
      </span>
    </article>
  );
}
