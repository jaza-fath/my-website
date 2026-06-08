const MALAYALAM_RE = /[\u0D00-\u0D7F]/;
const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
const LATIN_RE = /[A-Za-z]/;

/** Detect the primary script of the input text. */
export function detectPrimaryScript(text) {
  if (!text.trim()) return 'empty';

  let malayalam = 0;
  let arabic = 0;
  let latin = 0;

  for (const char of text) {
    if (MALAYALAM_RE.test(char)) malayalam++;
    else if (ARABIC_RE.test(char)) arabic++;
    else if (LATIN_RE.test(char)) latin++;
  }

  if (malayalam > arabic && malayalam > latin) return 'malayalam';
  if (arabic > malayalam && arabic > latin) return 'arabic';
  if (latin > 0) return 'english';
  if (malayalam > 0) return 'malayalam';
  if (arabic > 0) return 'arabic';
  return 'other';
}

export function isEnglishInput(text) {
  return detectPrimaryScript(text) === 'english';
}
