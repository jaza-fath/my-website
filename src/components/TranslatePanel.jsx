import { useState, useCallback } from 'react';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

function TranslationRow({ label, lang, text, loading, error, direction }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!text) return;
    await copyText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <div className="translation-row">
      <div className="translation-row-header">
        <span className="translation-label">{label}</span>
        {text && !loading && (
          <button
            type="button"
            className={`translation-copy${copied ? ' copied' : ''}`}
            onClick={handleCopy}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        )}
      </div>
      <p
        className={`translation-text${loading ? ' loading' : ''}${error ? ' error' : ''}`}
        dir={direction}
        lang={lang}
      >
        {loading ? 'Translating…' : error || text || '—'}
      </p>
    </div>
  );
}

export default function TranslatePanel({
  enabled,
  onToggle,
  malayalam,
  arabic,
  loading,
  error,
  activeLang,
  onLangChange,
  canTranslate,
}) {
  return (
    <section className="translate-panel" aria-label="Translation">
      <div className="translate-panel-header">
        <label className="translate-toggle">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onToggle(e.target.checked)}
          />
          <span className="translate-toggle-track" />
          <span className="translate-toggle-label">
            Convert English to Malayalam &amp; Arabic
          </span>
        </label>
      </div>

      {enabled && canTranslate && (
        <>
          <div className="language-selector" role="tablist" aria-label="Style language">
            <button
              type="button"
              role="tab"
              aria-selected={activeLang === 'en'}
              className={`lang-tab${activeLang === 'en' ? ' active' : ''}`}
              onClick={() => onLangChange('en')}
            >
              English
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLang === 'ml'}
              className={`lang-tab${activeLang === 'ml' ? ' active' : ''}`}
              onClick={() => onLangChange('ml')}
              disabled={loading && !malayalam}
            >
              മലയാളം
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLang === 'ar'}
              className={`lang-tab${activeLang === 'ar' ? ' active' : ''}`}
              onClick={() => onLangChange('ar')}
              disabled={loading && !arabic}
            >
              العربية
            </button>
          </div>

          <p className="translate-hint">
            Pick a language tab — all font styles work on English, Malayalam &amp; Arabic
          </p>

          <div className="translations">
            <TranslationRow
              label="Malayalam"
              lang="ml"
              text={malayalam}
              loading={loading}
              error={error && !malayalam ? error : null}
            />
            <TranslationRow
              label="Arabic"
              lang="ar"
              text={arabic}
              loading={loading}
              error={error && !arabic ? error : null}
              direction="rtl"
            />
          </div>
        </>
      )}

      {enabled && !canTranslate && (
        <p className="translate-note">
          Type English text above to auto-translate into Malayalam and Arabic
        </p>
      )}
    </section>
  );
}
