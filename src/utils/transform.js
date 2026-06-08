import { mapCharUniversal } from './charUtils.js';
import { resolveWholeTextTransform } from './calligraphyRoutes.js';
import { mapRange, mapWithOverrides, createMapper, spacedText } from './mathMaps.js';

export { mapRange, mapWithOverrides, createMapper, spacedText };

/** Apply a combining mark to letters and numbers (all scripts). */
export function isStylable(char) {
  return /[\p{L}\p{N}]/u.test(char);
}

/** Factory for effect styles (strikethrough, underline, etc.) — works on all languages. */
export function effectMapChar(combiningChar) {
  return (char) => (isStylable(char) ? char + combiningChar : char);
}

/** Apply a style's mapChar or whole-text transform. */
export function applyStyle(text, style) {
  if (!text) return '';
  if (style.isFontPreview) return text;
  if (style.isWholeText && style.transform) {
    return resolveWholeTextTransform(text, style);
  }
  return [...text].map((c) => mapCharUniversal(c, style)).join('');
}

/** Apply a combining mark to letters and numbers (all scripts). */
export function applyCombining(text, combiningChar) {
  return [...text]
    .map((c) => (isStylable(c) ? c + combiningChar : c))
    .join('');
}

/** Reverse string character order. */
export function reverseText(text) {
  return [...text].reverse().join('');
}

/** Mirror individual characters (horizontal flip approximations). */
const MIRROR_MAP = {
  a: 'ɒ', b: 'd', c: 'ɔ', d: 'b', e: 'ɘ', f: 'ꟻ', g: 'ᵷ', h: 'ʜ', i: 'i', j: 'ꞁ',
  k: 'ʞ', l: '|', m: 'ɯ', n: 'n', o: 'o', p: 'q', q: 'p', r: 'ɿ', s: 'ꙅ', t: 'ƚ',
  u: 'u', v: 'v', w: 'w', x: 'x', y: 'ʏ', z: 'z',
  A: 'A', B: 'ᙠ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'ꟻ', G: 'Ꭾ', H: 'H', I: 'I', J: 'ſ',
  K: 'ʞ', L: '⅃', M: 'W', N: 'N', O: 'O', P: 'ꟼ', Q: 'Ọ', R: 'ᴚ', S: 'Ꙅ', T: 'T',
  U: 'U', V: 'V', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': '⇂', '2': 'ς', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ',
  '8': '8', '9': '6', '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{',
  '<': '>', '>': '<', '/': '\\', '\\': '/',
};

export function mirrorChar(char) {
  return MIRROR_MAP[char] ?? char;
}

export function mirrorText(text) {
  return [...text].map(mirrorChar).join('');
}

/** Upside-down character map (flip text vertically). */
const UPSIDE_DOWN_MAP = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ',
  k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ',
  u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I', J: 'ſ',
  K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ὁ', R: 'ᴚ', S: 'S', T: '┴',
  U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': '⇂', '2': 'ϛ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ',
  '8': '8', '9': '6', '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '"': '„',
  '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<',
  '&': '⅋', _: '‾',
};

export function upsideDownChar(char) {
  return UPSIDE_DOWN_MAP[char] ?? char;
}

export function upsideDownText(text) {
  return reverseText([...text].map(upsideDownChar).join(''));
}

/** Small caps mapping (best-effort Unicode small capitals). */
const SMALL_CAPS_MAP = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ',
  k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ',
  u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

export function smallCapsChar(char) {
  const lower = char.toLowerCase();
  if (SMALL_CAPS_MAP[lower]) {
    return SMALL_CAPS_MAP[lower];
  }
  if (isStylable(char)) return `ᵃ${char}`;
  return char;
}

/** Light zalgo: add one random combining mark above/below alphanumeric chars. */
const ZALGO_MARKS = ['\u0300', '\u0301', '\u0304', '\u0306', '\u0307', '\u0308', '\u0310', '\u0313', '\u0323', '\u0324', '\u0325', '\u0339'];

export function zalgoLiteChar(char, intensity = 1) {
  if (!/\p{L}/u.test(char)) return char;
  let result = char;
  for (let i = 0; i < intensity; i++) {
    const mark = ZALGO_MARKS[char.charCodeAt(0) % ZALGO_MARKS.length];
    result += mark;
  }
  return result;
}

export function zalgoLiteText(text, intensity = 2) {
  return [...text].map((c) => zalgoLiteChar(c, intensity)).join('');
}

/** Wrap each alphanumeric character in brackets. */
export function bracketedText(text, open, close) {
  return [...text]
    .map((c) => (isStylable(c) ? `${open}${c}${close}` : c))
    .join('');
}

/** Create a mapChar from a plain character lookup table. */
export function createCharMap(map) {
  return (char) => map[char] ?? map[char.toLowerCase()] ?? char;
}

const SYMBOL_MAP = {
  a: '@', b: '8', c: '(', d: 'đ', e: '€', f: 'ƒ', g: '9', h: '#', i: '!', j: '¿',
  k: '|<', l: '|_', m: '/\\/\\', n: '∩', o: '0', p: '|°', q: '9', r: '®', s: '$',
  t: '+', u: 'µ', v: '\\/', w: '\\/\\/', x: '×', y: '¥', z: '2',
  A: '@', B: '8', C: '(', D: 'Đ', E: '€', F: 'ƒ', G: '6', H: '#', I: '!', J: '¿',
  K: '|<', L: '|_', M: '/\\/\\', N: '∩', O: '0', P: '|°', Q: '9', R: '®', S: '$',
  T: '+', U: 'µ', V: '\\/', W: '\\/\\/', X: '×', Y: '¥', Z: '2',
};

const LEET_MAP = {
  a: '4', b: '8', e: '3', g: '9', i: '1', l: '1', o: '0', s: '5', t: '7', z: '2',
  A: '4', B: '8', E: '3', G: '9', I: '1', L: '1', O: '0', S: '5', T: '7', Z: '2',
};

const GREEK_MAP = {
  a: 'α', b: 'β', c: 'χ', d: 'δ', e: 'ε', f: 'φ', g: 'γ', h: 'η', i: 'ι', j: 'ϳ',
  k: 'κ', l: 'λ', m: 'μ', n: 'ν', o: 'ο', p: 'π', q: 'θ', r: 'ρ', s: 'σ', t: 'τ',
  u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'ψ', z: 'ζ',
  A: 'Α', B: 'Β', C: 'Χ', D: 'Δ', E: 'Ε', F: 'Φ', G: 'Γ', H: 'Η', I: 'Ι', J: 'ϑ',
  K: 'Κ', L: 'Λ', M: 'Μ', N: 'Ν', O: 'Ο', P: 'Π', Q: 'Θ', R: 'Ρ', S: 'Σ', T: 'Τ',
  U: 'Υ', V: 'Ν', W: 'Ω', X: 'Χ', Y: 'Ψ', Z: 'Ζ',
};

const CURRENCY_MAP = {
  a: '₳', b: '฿', c: '¢', d: '₫', e: '€', f: '₣', g: '₲', h: '₶', i: 'ł', j: 'Ɉ',
  k: '₭', l: 'Ł', m: '₥', n: '₦', o: 'Ø', p: '₱', q: 'Ǫ', r: '₹', s: '$', t: '₮',
  u: 'Ʉ', v: 'Ṽ', w: '₩', x: 'Ӿ', y: '¥', z: 'Ƶ',
};

const FANCY_MAP = {
  a: 'ą', b: 'ც', c: 'ƈ', d: 'ɖ', e: 'ɛ', f: 'ʄ', g: 'ɠ', h: 'ɧ', i: 'ı', j: 'ʝ',
  k: 'ƙ', l: 'Ɩ', m: 'ɱ', n: 'ŋ', o: 'ơ', p: '℘', q: 'զ', r: 'ཞ', s: 'ʂ', t: 'ţ',
  u: 'ų', v: '۷', w: 'ῳ', x: 'ҳ', y: 'ყ', z: 'ƶ',
  A: 'Λ', B: 'Ɓ', C: 'Ƈ', D: 'Ɗ', E: 'Є', F: 'Ƒ', G: 'Ɠ', H: 'Ħ', I: 'ł', J: 'J',
  K: 'Ҡ', L: 'Ł', M: 'M', N: 'Ɲ', O: 'Ø', P: 'Ƥ', Q: 'Q', R: 'R', S: 'Ş', T: 'Ŧ',
  U: 'Ữ', V: 'V', W: 'Ш', X: 'Ж', Y: 'Ұ', Z: 'Z',
};

const MEDIEVAL_MAP = {
  a: '𝔞', b: '𝔟', c: '𝔠', d: '𝔡', e: '𝔢', f: '𝔣', g: '𝔤', h: '𝔥', i: '𝔦', j: '𝔧',
  k: '𝔨', l: '𝔩', m: '𝔪', n: '𝔫', o: '𝔬', p: '𝔭', q: '𝔮', r: '𝔯', s: '𝔰', t: '𝔱',
  u: '𝔲', v: '𝔳', w: '𝔴', x: '𝔵', y: '𝔶', z: '𝔷',
  A: '𝔄', B: '𝔅', C: 'ℭ', D: '𝔇', E: '𝔈', F: '𝔉', G: '𝔊', H: 'ℌ', I: 'ℑ', J: '𝔍',
  K: '𝔎', L: '𝔏', M: '𝔐', N: '𝔑', O: '𝔒', P: '𝔓', Q: '𝔔', R: 'ℜ', S: '𝔖', T: '𝔗',
  U: '𝔘', V: '𝔙', W: '𝔚', X: '𝔛', Y: '𝔜', Z: 'ℨ',
};

const CUTE_MAP = {
  a: 'α', b: 'в', c: '¢', d: '∂', e: 'є', f: 'ƒ', g: 'g', h: 'н', i: 'ι', j: 'נ',
  k: 'к', l: 'ℓ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'q', r: 'я', s: 'ѕ', t: 'т',
  u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'у', z: 'z',
};

export const symbolMapper = createCharMap(SYMBOL_MAP);
export const leetMapper = createCharMap(LEET_MAP);
export const greekMapper = createCharMap(GREEK_MAP);
export const currencyMapper = createCharMap(CURRENCY_MAP);
export const fancyMapper = createCharMap(FANCY_MAP);
export const medievalMapper = createCharMap(MEDIEVAL_MAP);
export const cuteMapper = createCharMap(CUTE_MAP);

/** Dotted / bubble parenthesized letters ⒜⒝⒞ */
export function dottedChar(char) {
  const code = char.charCodeAt(0);
  if (code >= 65 && code <= 90) return String.fromCodePoint(0x24b6 + (code - 65));
  if (code >= 97 && code <= 122) return String.fromCodePoint(0x24d0 + (code - 97));
  if (isStylable(char)) return `${char}°`;
  return char;
}

/** Wrap text in decorative frames for text-art styles. */
export function frameText(text, left, right) {
  return `${left}${text}${right}`;
}

export function bannerArt(text) {
  const bar = '═'.repeat(Math.min(text.length + 4, 20));
  return `${bar}\n  ${text}\n${bar}`;
}

export function lineArt(text) {
  const line = '─'.repeat(Math.min(text.length + 2, 24));
  return `${line}\n ${text}\n${line}`;
}

export function boxArt(text) {
  return `╭─ ${text} ─╮`;
}

export function doubleBoxArt(text) {
  return `╔═ ${text} ═╗`;
}

export function waveArt(text) {
  return `～·～ ${text} ～·～`;
}

export function starArt(text) {
  return `★彡 ${text} 彡★`;
}

export function heartArt(text) {
  return `♡₊˚ ${text} ˚₊♡`;
}

export function crownArt(text) {
  return `♛ ${text} ♛`;
}

export function flowerArt(text) {
  return `✿❀ ${text} ❀✿`;
}

export function arrowArt(text) {
  return `»—— ${text} ——«`;
}

export function fireArt(text) {
  return `🔥 ${text} 🔥`;
}

export function sparkleArt(text) {
  return `✧･ﾟ ${text} ﾟ･✧`;
}

export function moonArt(text) {
  return `☽ ${text} ☾`;
}

export function bracketArt(text) {
  return `【 ${text} 】`;
}

export function slashArt(text) {
  return `／ ${text} ＼`;
}

export function diamondArt(text) {
  return `◆ ${text} ◆`;
}

/** Alternate characters with decorative symbols between. */
export function symbolSpacedText(text, symbol = '✦') {
  return [...text].join(` ${symbol} `);
}

/** Kawaii-style decoration on each letter. */
export function kawaiiText(text) {
  const decor = ['ﾟ･', '☆', '♡', '✧', '·'];
  return [...text]
    .map((c, i) => (/\s/.test(c) ? c : `${decor[i % decor.length]}${c}`))
    .join('');
}

/** Neon glow effect via fullwidth + spacing. */
export function neonText(text) {
  const converted = [...text].map((c) => {
    const fw = mapRange(c, 0xff21, 0xff41, 0xff10);
    return fw !== c ? fw : c;
  }).join('');
  return `▸ ${converted} ◂`;
}
