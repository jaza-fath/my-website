import { createMapper, spacedText } from './mathMaps.js';
import { isStylableChar, getUniversalFallback } from './charUtils.js';

const SCRIPT_OVERRIDES = {
  B: '\u212C', E: '\u2130', F: '\u2131', H: '\u210B', I: '\u2110',
  L: '\u2112', M: '\u2133', R: '\u211B', e: '\u212F', g: '\u210A', o: '\u2134',
};

const scriptMapper = createMapper(0x1d49c, 0x1d4b6, undefined, SCRIPT_OVERRIDES);
const boldScriptMapper = createMapper(0x1d4d0, 0x1d4ea);
const italicMapper = createMapper(0x1d434, 0x1d44e);
const frakturMapper = createMapper(0x1d504, 0x1d51e, undefined, {
  C: '\u212D', H: '\u210C', I: '\u2111', R: '\u211C', Z: '\u2128',
});

export const MALAYALAM_RE = /[\u0D00-\u0D7F]/;
export const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
export const LATIN_RE = /[A-Za-z]/;

const TATWEEL = '\u0640';

function mapAllScripts(mapper, text, styleCategory = 'Calligraphy') {
  return [...text].map((c) => {
    if (LATIN_RE.test(c)) return mapper(c);
    if (isStylableChar(c)) {
      return getUniversalFallback(c, { id: '', category: styleCategory });
    }
    return c;
  }).join('');
}

function mapLatin(mapper, text) {
  return mapAllScripts(mapper, text);
}

/** English calligraphy — Unicode script letterforms */
export function englishScriptCalligraphy(text) {
  return mapLatin(scriptMapper, text);
}

export function englishBoldScriptCalligraphy(text) {
  return mapLatin(boldScriptMapper, text);
}

export function englishCopperplateCalligraphy(text) {
  return [...text].map((c, i) => {
    if (!LATIN_RE.test(c)) return c;
    return i % 2 === 0 ? scriptMapper(c) : italicMapper(c);
  }).join('');
}

export function englishBrushCalligraphy(text) {
  return spacedText(mapLatin(boldScriptMapper, text), ' ');
}

export function englishFlourishCalligraphy(text) {
  const styled = mapLatin(scriptMapper, text);
  return `✦ ${styled} ✦`;
}

export function englishWeddingCalligraphy(text) {
  const styled = mapLatin(scriptMapper, text);
  return `♡ ${styled} ♡`;
}

export function englishOldEnglishCalligraphy(text) {
  return mapLatin(frakturMapper, text);
}

export function englishElegantCalligraphy(text) {
  const styled = mapLatin(scriptMapper, text);
  return `╭─ ${styled} ─╮`;
}

/** Malayalam calligraphy — decorative Unicode styling */
function mapMalayalam(text, fn) {
  return [...text].map((c) => (MALAYALAM_RE.test(c) ? fn(c) : c)).join('');
}

export function malayalamSpacedCalligraphy(text) {
  return [...text].join(' ');
}

export function malayalamOrnateCalligraphy(text) {
  return `✿ ${text} ✿`;
}

export function malayalamClassicCalligraphy(text) {
  return `⟡ ${text} ⟡`;
}

export function malayalamFlowerCalligraphy(text) {
  return `❀ ${text} ❀`;
}

export function malayalamDotCalligraphy(text) {
  return mapMalayalam(text, (c) => c + '\u0324');
}

export function malayalamWaveCalligraphy(text) {
  return `～ ${text} ～`;
}

export function malayalamBannerCalligraphy(text) {
  const bar = '═'.repeat(Math.min([...text].length + 2, 16));
  return `${bar}\n ${text}\n${bar}`;
}

export function malayalamUnderlineCalligraphy(text) {
  return mapMalayalam(text, (c) => c + '\u0332');
}

/** Arabic calligraphy — kashida, frames & ornaments */
function isArabicLetter(char) {
  const code = char.codePointAt(0);
  return (
    (code >= 0x0621 && code <= 0x064a) ||
    (code >= 0x0671 && code <= 0x06d3) ||
    (code >= 0x06d5 && code <= 0x06ed) ||
    (code >= 0x0750 && code <= 0x077f) ||
    (code >= 0x08a0 && code <= 0x08bd)
  );
}

export function arabicKashidaCalligraphy(text) {
  const chars = [...text].filter((c) => c.trim());
  const result = [];
  for (let i = 0; i < chars.length; i++) {
    result.push(chars[i]);
    if (i < chars.length - 1 && isArabicLetter(chars[i]) && isArabicLetter(chars[i + 1])) {
      result.push(TATWEEL);
    }
  }
  return result.join('');
}

export function arabicOrnateCalligraphy(text) {
  return `۞ ${text} ۞`;
}

export function arabicParentheticalCalligraphy(text) {
  return `﴾ ${text} ﴿`;
}

export function arabicSpacedCalligraphy(text) {
  return [...text].join(' ');
}

export function arabicStarCalligraphy(text) {
  return `★ ${text} ★`;
}

export function arabicCrescentCalligraphy(text) {
  return `☪ ${text} ☪`;
}

export function arabicDiamondCalligraphy(text) {
  return `◆ ${text} ◆`;
}

export function arabicFlourishCalligraphy(text) {
  return `✧ ${text} ✧`;
}
