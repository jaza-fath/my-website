import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import TextInput from './components/TextInput.jsx';
import SearchBar from './components/SearchBar.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import StyleGrid from './components/StyleGrid.jsx';
import TranslatePanel from './components/TranslatePanel.jsx';
import GoogleSignIn from './components/GoogleSignIn.jsx';
import AdModal from './components/AdModal.jsx';
import { useSearchAd } from './hooks/useSearchAd.js';
import { fontStyles, categories } from './data/fontStyles.js';
import { isEnglishInput } from './utils/detectScript.js';
import { translateEnglish } from './utils/translate.js';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [translateEnabled, setTranslateEnabled] = useState(true);
  const [activeLang, setActiveLang] = useState('en');
  const [malayalam, setMalayalam] = useState('');
  const [arabic, setArabic] = useState('');
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState(null);
  const abortRef = useRef(0);
  const { showAd, registerSearch, closeAd } = useSearchAd();

  const canTranslate = isEnglishInput(inputText);

  const styleText = useMemo(() => {
    if (!inputText.trim()) return '';
    if (!translateEnabled || !canTranslate) return inputText;
    if (activeLang === 'ml') return malayalam || inputText;
    if (activeLang === 'ar') return arabic || inputText;
    return inputText;
  }, [inputText, translateEnabled, canTranslate, activeLang, malayalam, arabic]);

  const filteredStyles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return fontStyles.filter((style) => {
      const matchesCategory =
        selectedCategory === 'All' || style.category === selectedCategory;
      const matchesSearch =
        !query ||
        style.name.toLowerCase().includes(query) ||
        style.category.toLowerCase().includes(query) ||
        style.subcategory?.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = useCallback((id) => {
    setCopiedId(id);
  }, []);

  useEffect(() => {
    if (!copiedId) return;
    const timer = setTimeout(() => setCopiedId(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedId]);

  useEffect(() => {
    if (!translateEnabled || !canTranslate || !inputText.trim()) {
      setMalayalam('');
      setArabic('');
      setTranslateError(null);
      setTranslating(false);
      return;
    }

    const requestId = ++abortRef.current;
    setTranslating(true);
    setTranslateError(null);

    const timer = setTimeout(async () => {
      try {
        const result = await translateEnglish(inputText);
        if (requestId !== abortRef.current) return;
        setMalayalam(result.malayalam);
        setArabic(result.arabic);
        setTranslateError(null);
      } catch (err) {
        if (requestId !== abortRef.current) return;
        setMalayalam('');
        setArabic('');
        setTranslateError(err.message || 'Could not translate. Try again later.');
      } finally {
        if (requestId === abortRef.current) setTranslating(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [inputText, translateEnabled, canTranslate]);

  useEffect(() => {
    if (!canTranslate) setActiveLang('en');
  }, [canTranslate]);

  const langLabel = activeLang === 'ml' ? 'Malayalam' : activeLang === 'ar' ? 'Arabic' : 'English';

  return (
    <div className="app">
      <div className="app-bg" aria-hidden="true" />

      <header className="app-header">
        <div className="brand">
          <img src="/logo.svg" alt="" className="brand-logo" width="52" height="52" />
          <div className="brand-text">
            <h1>Font Styles</h1>
            <p className="app-subtitle">
              Fancy fonts, calligraphy, symbol text &amp; text art — English, Malayalam &amp; Arabic
            </p>
          </div>
        </div>
        <div className="header-meta">
          <GoogleSignIn />
          <span className="style-count">{fontStyles.length} styles</span>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={registerSearch}
          />
        </div>
      </header>

      <main className="app-main">
        <TextInput value={inputText} onChange={setInputText} />
        <TranslatePanel
          enabled={translateEnabled}
          onToggle={setTranslateEnabled}
          malayalam={malayalam}
          arabic={arabic}
          loading={translating}
          error={translateError}
          activeLang={activeLang}
          onLangChange={setActiveLang}
          canTranslate={canTranslate}
        />
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
        {styleText && (
          <p className="results-count" aria-live="polite">
            Showing {filteredStyles.length} styles for <strong>{langLabel}</strong>
            {translating && activeLang !== 'en' && ' (translating…)'}
          </p>
        )}
        <StyleGrid
          styles={filteredStyles}
          inputText={styleText}
          copiedId={copiedId}
          onCopy={handleCopy}
        />
      </main>

      <footer className="app-footer">
        <p>Font Styles — paste into Instagram, Discord, TikTok, WhatsApp &amp; more</p>
      </footer>

      <AdModal isOpen={showAd} onClose={closeAd} />
    </div>
  );
}

export default App;
