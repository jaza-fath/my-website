import { useEffect, useRef } from 'react';

export default function SearchBar({ value, onChange, onSearch }) {
  const debounceRef = useRef(null);
  const lastSentRef = useRef('');

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const trimmed = value.trim();
    if (!trimmed) return;

    debounceRef.current = setTimeout(() => {
      if (trimmed !== lastSentRef.current) {
        lastSentRef.current = trimmed;
        onSearch?.(trimmed);
      }
    }, 700);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value, onSearch]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const trimmed = value.trim();
      if (trimmed && trimmed !== lastSentRef.current) {
        lastSentRef.current = trimmed;
        onSearch?.(trimmed);
      }
    }
  };

  return (
    <div className="search-bar">
      <label htmlFor="style-search" className="visually-hidden">
        Search styles
      </label>
      <input
        id="style-search"
        type="search"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search styles…"
        aria-label="Search font styles"
      />
    </div>
  );
}
