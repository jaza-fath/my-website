const API_URL = 'https://api.mymemory.translated.net/get';

async function fetchTranslation(text, targetLang) {
  const params = new URLSearchParams({
    q: text,
    langpair: `en|${targetLang}`,
  });

  const response = await fetch(`${API_URL}?${params}`);
  if (!response.ok) {
    throw new Error(`Translation failed (${response.status})`);
  }

  const data = await response.json();
  if (data.responseStatus !== 200) {
    throw new Error(data.responseDetails || 'Translation unavailable');
  }

  return data.responseData.translatedText;
}

/** Translate English text to Malayalam and Arabic in parallel. */
export async function translateEnglish(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    return { malayalam: '', arabic: '' };
  }

  const [malayalam, arabic] = await Promise.all([
    fetchTranslation(trimmed, 'ml'),
    fetchTranslation(trimmed, 'ar'),
  ]);

  return { malayalam, arabic };
}
