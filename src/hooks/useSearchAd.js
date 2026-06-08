import { useState, useCallback, useRef } from 'react';

const SEARCHES_PER_AD = 5;
const STORAGE_KEY = 'font-styles-search-count';

function readCount() {
  try {
    return parseInt(sessionStorage.getItem(STORAGE_KEY) || '0', 10);
  } catch {
    return 0;
  }
}

function writeCount(count) {
  try {
    sessionStorage.setItem(STORAGE_KEY, String(count));
  } catch {
    // ignore
  }
}

export function useSearchAd() {
  const [showAd, setShowAd] = useState(false);
  const searchCountRef = useRef(readCount());
  const lastCountedRef = useRef('');

  const registerSearch = useCallback((query) => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed || trimmed === lastCountedRef.current) return;

    lastCountedRef.current = trimmed;
    searchCountRef.current += 1;
    writeCount(searchCountRef.current);

    if (searchCountRef.current % SEARCHES_PER_AD === 0) {
      setShowAd(true);
    }
  }, []);

  const closeAd = useCallback(() => {
    setShowAd(false);
  }, []);

  return { showAd, registerSearch, closeAd, searchesUntilAd: SEARCHES_PER_AD };
}
