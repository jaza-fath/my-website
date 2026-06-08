import {
  createMapper,
  mapRange,
  upsideDownText,
  mirrorText,
  reverseText,
  spacedText,
  smallCapsChar,
  zalgoLiteText,
  bracketedText,
  symbolMapper,
  leetMapper,
  greekMapper,
  currencyMapper,
  fancyMapper,
  medievalMapper,
  cuteMapper,
  dottedChar,
  bannerArt,
  lineArt,
  boxArt,
  doubleBoxArt,
  waveArt,
  starArt,
  heartArt,
  crownArt,
  flowerArt,
  arrowArt,
  fireArt,
  sparkleArt,
  moonArt,
  bracketArt,
  slashArt,
  diamondArt,
  symbolSpacedText,
  kawaiiText,
  neonText,
  effectMapChar,
} from '../utils/transform.js';
import {
  englishScriptCalligraphy,
  englishBoldScriptCalligraphy,
  englishCopperplateCalligraphy,
  englishBrushCalligraphy,
  englishFlourishCalligraphy,
  englishWeddingCalligraphy,
  englishOldEnglishCalligraphy,
  englishElegantCalligraphy,
  malayalamSpacedCalligraphy,
  malayalamOrnateCalligraphy,
  malayalamClassicCalligraphy,
  malayalamFlowerCalligraphy,
  malayalamDotCalligraphy,
  malayalamWaveCalligraphy,
  malayalamBannerCalligraphy,
  malayalamUnderlineCalligraphy,
  arabicKashidaCalligraphy,
  arabicOrnateCalligraphy,
  arabicParentheticalCalligraphy,
  arabicSpacedCalligraphy,
  arabicStarCalligraphy,
  arabicCrescentCalligraphy,
  arabicDiamondCalligraphy,
  arabicFlourishCalligraphy,
} from '../utils/calligraphy.js';

const SCRIPT_OVERRIDES = {
  B: '\u212C', E: '\u2130', F: '\u2131', H: '\u210B', I: '\u2110',
  L: '\u2112', M: '\u2133', R: '\u211B', e: '\u212F', g: '\u210A', o: '\u2134',
};

const FRAKTUR_OVERRIDES = {
  C: '\u212D', H: '\u210C', I: '\u2111', R: '\u211C', Z: '\u2128',
};

const DOUBLE_STRUCK_OVERRIDES = {
  C: '\u2102', H: '\u210D', I: '\u2111', N: '\u2115', P: '\u2119',
  Q: '\u211A', R: '\u211D', Z: '\u2124', d: '\u2145', e: '\u2146',
  i: '\u2148', j: '\u2149', o: '\u2134',
};

const ITALIC_OVERRIDES = { h: '\u210E' };

/** @type {import('../utils/transform.js').FontStyle[]} */
export const fontStyles = [
  // Serif-like
  {
    id: 'bold',
    name: 'Bold',
    category: 'Serif-like',
    mapChar: createMapper(0x1d400, 0x1d41a, 0x1d7ce),
  },
  {
    id: 'italic',
    name: 'Italic',
    category: 'Serif-like',
    mapChar: createMapper(0x1d434, 0x1d44e, undefined, ITALIC_OVERRIDES),
  },
  {
    id: 'bold-italic',
    name: 'Bold Italic',
    category: 'Serif-like',
    mapChar: createMapper(0x1d468, 0x1d482),
  },

  // Script
  {
    id: 'script',
    name: 'Script',
    category: 'Script',
    mapChar: createMapper(0x1d49c, 0x1d4b6, undefined, SCRIPT_OVERRIDES),
  },
  {
    id: 'bold-script',
    name: 'Bold Script',
    category: 'Script',
    mapChar: createMapper(0x1d4d0, 0x1d4ea),
  },

  // Gothic
  {
    id: 'fraktur',
    name: 'Fraktur',
    category: 'Gothic',
    mapChar: createMapper(0x1d504, 0x1d51e, undefined, FRAKTUR_OVERRIDES),
  },
  {
    id: 'bold-fraktur',
    name: 'Bold Fraktur',
    category: 'Gothic',
    mapChar: createMapper(0x1d56c, 0x1d586),
  },

  // Sans
  {
    id: 'sans',
    name: 'Sans',
    category: 'Sans',
    mapChar: createMapper(0x1d5a0, 0x1d5ba, 0x1d7e2),
  },
  {
    id: 'sans-bold',
    name: 'Sans Bold',
    category: 'Sans',
    mapChar: createMapper(0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    id: 'sans-italic',
    name: 'Sans Italic',
    category: 'Sans',
    mapChar: createMapper(0x1d608, 0x1d622),
  },
  {
    id: 'sans-bold-italic',
    name: 'Sans Bold Italic',
    category: 'Sans',
    mapChar: createMapper(0x1d63c, 0x1d656),
  },

  // Monospace
  {
    id: 'monospace',
    name: 'Monospace',
    category: 'Monospace',
    mapChar: createMapper(0x1d670, 0x1d68a, 0x1d7f6),
  },

  // Double-struck
  {
    id: 'double-struck',
    name: 'Double-struck',
    category: 'Double-struck',
    mapChar: createMapper(0x1d538, 0x1d552, 0x1d7d8, DOUBLE_STRUCK_OVERRIDES),
  },

  // Decorative
  {
    id: 'fullwidth',
    name: 'Fullwidth',
    category: 'Decorative',
    mapChar: createMapper(0xff21, 0xff41, 0xff10),
  },
  {
    id: 'small-caps',
    name: 'Small Caps',
    category: 'Decorative',
    mapChar: smallCapsChar,
  },
  {
    id: 'circled',
    name: 'Circled',
    category: 'Decorative',
    mapChar: createMapper(0x24b6, 0x24d0, 0x24ea),
  },
  {
    id: 'negative-circled',
    name: 'Negative Circled',
    category: 'Decorative',
    mapChar: (char) => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1f170 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1f170 + (code - 97));
      return char;
    },
  },
  {
    id: 'squared',
    name: 'Squared',
    category: 'Decorative',
    mapChar: (char) => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1f130 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1f130 + (code - 97));
      if (code >= 48 && code <= 57) return String.fromCodePoint(0x1f101 + (code - 48));
      return char;
    },
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized',
    category: 'Decorative',
    mapChar: (char) => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1f110 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x249c + (code - 97));
      if (code >= 49 && code <= 57) return String.fromCodePoint(0x2474 + (code - 49));
      if (code === 48) return '\u24ea';
      return char;
    },
  },
  {
    id: 'regional',
    name: 'Regional Indicator',
    category: 'Decorative',
    mapChar: (char) => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1f1e6 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1f1e6 + (code - 97));
      return char;
    },
  },
  {
    id: 'subscript',
    name: 'Subscript',
    category: 'Decorative',
    mapChar: (char) => {
      const subMap = {
        a: '\u2090', e: '\u2091', o: '\u2092', x: '\u2093',
        h: '\u2095', k: '\u2096', l: '\u2097', m: '\u2098',
        n: '\u2099', p: '\u209a', s: '\u209b', t: '\u209c',
        0: '\u2080', 1: '\u2081', 2: '\u2082', 3: '\u2083', 4: '\u2084',
        5: '\u2085', 6: '\u2086', 7: '\u2087', 8: '\u2088', 9: '\u2089',
        '+': '\u208a', '-': '\u208b', '=': '\u208c', '(': '\u208d', ')': '\u208e',
      };
      return subMap[char] ?? char;
    },
  },
  {
    id: 'superscript',
    name: 'Superscript',
    category: 'Decorative',
    mapChar: (char) => {
      const supMap = {
        a: '\u1d43', b: '\u1d47', c: '\u1d9c', d: '\u1d48', e: '\u1d49',
        f: '\u1da0', g: '\u1d4d', h: '\u02b0', i: '\u2071', j: '\u02b2',
        k: '\u1d4f', l: '\u02e1', m: '\u1d50', n: '\u207f', o: '\u1d52',
        p: '\u1d56', r: '\u02b3', s: '\u02e2', t: '\u1d57', u: '\u1d58',
        v: '\u1d5b', w: '\u02b7', x: '\u02e3', y: '\u02b8', z: '\u1dbb',
        0: '\u2070', 1: '\u00b9', 2: '\u00b2', 3: '\u00b3', 4: '\u2074',
        5: '\u2075', 6: '\u2076', 7: '\u2077', 8: '\u2078', 9: '\u2079',
        '+': '\u207a', '-': '\u207b', '=': '\u207c', '(': '\u207d', ')': '\u207e',
      };
      return supMap[char] ?? char;
    },
  },

  // Effects
  {
    id: 'strikethrough',
    name: 'Strikethrough',
    category: 'Effects',
    mapChar: effectMapChar('\u0336'),
  },
  {
    id: 'underline',
    name: 'Underline',
    category: 'Effects',
    mapChar: effectMapChar('\u0332'),
  },
  {
    id: 'double-underline',
    name: 'Double Underline',
    category: 'Effects',
    mapChar: effectMapChar('\u0333'),
  },
  {
    id: 'overline',
    name: 'Overline',
    category: 'Effects',
    mapChar: effectMapChar('\u0305'),
  },
  {
    id: 'slash-through',
    name: 'Slash Through',
    category: 'Effects',
    mapChar: effectMapChar('\u0338'),
  },
  {
    id: 'dot-above',
    name: 'Dot Above',
    category: 'Effects',
    mapChar: effectMapChar('\u0307'),
  },
  {
    id: 'zalgo-lite',
    name: 'Zalgo Lite',
    category: 'Effects',
    isWholeText: true,
    transform: (text) => zalgoLiteText(text, 2),
    mapChar: (char) => char,
  },

  // Fun
  {
    id: 'upside-down',
    name: 'Upside Down',
    category: 'Fun',
    isWholeText: true,
    transform: upsideDownText,
    mapChar: (char) => char,
  },
  {
    id: 'reversed',
    name: 'Reversed',
    category: 'Fun',
    isWholeText: true,
    transform: reverseText,
    mapChar: (char) => char,
  },
  {
    id: 'mirror',
    name: 'Mirror',
    category: 'Fun',
    isWholeText: true,
    transform: mirrorText,
    mapChar: (char) => char,
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => spacedText(
      [...text].map((c) => mapRange(c, 0xff21, 0xff41, 0xff10)).join(''),
      ' ',
    ),
    mapChar: (char) => char,
  },
  {
    id: 'wide-spacing',
    name: 'Wide Spacing',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => spacedText(text, '  '),
    mapChar: (char) => char,
  },
  {
    id: 'dot-spacing',
    name: 'Dot Spacing',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => spacedText(text, '·'),
    mapChar: (char) => char,
  },
  {
    id: 'sparkle',
    name: 'Sparkle',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => `✨ ${text} ✨`,
    mapChar: (char) => char,
  },
  {
    id: 'bracketed',
    name: 'Bracketed',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => bracketedText(text, '[', ']'),
    mapChar: (char) => char,
  },
  {
    id: 'curly-bracketed',
    name: 'Curly Bracketed',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => bracketedText(text, '{', '}'),
    mapChar: (char) => char,
  },
  {
    id: 'bold-vaporwave',
    name: 'Bold Vaporwave',
    category: 'Fun',
    isWholeText: true,
    transform: (text) => spacedText(
      [...text].map((c) => mapRange(c, 0x1d400, 0x1d41a, 0x1d7ce)).join(''),
      ' ',
    ),
    mapChar: (char) => char,
  },

  // Fancy
  {
    id: 'fancy',
    name: 'Fancy',
    category: 'Fancy',
    mapChar: fancyMapper,
  },
  {
    id: 'medieval',
    name: 'Medieval',
    category: 'Fancy',
    mapChar: medievalMapper,
  },
  {
    id: 'cute',
    name: 'Cute',
    category: 'Fancy',
    mapChar: cuteMapper,
  },
  {
    id: 'dotted',
    name: 'Dotted',
    category: 'Fancy',
    mapChar: dottedChar,
  },
  {
    id: 'neon',
    name: 'Neon',
    category: 'Fancy',
    isWholeText: true,
    transform: neonText,
    mapChar: (char) => char,
  },
  {
    id: 'kawaii',
    name: 'Kawaii',
    category: 'Fancy',
    isWholeText: true,
    transform: kawaiiText,
    mapChar: (char) => char,
  },
  {
    id: 'script-bold-mix',
    name: 'Script Bold Mix',
    category: 'Fancy',
    isWholeText: true,
    transform: (text) => [...text].map((c, i) => {
      if (c === ' ') return c;
      const mapper = i % 2 === 0
        ? createMapper(0x1d4d0, 0x1d4ea)
        : createMapper(0x1d400, 0x1d41a, 0x1d7ce);
      return mapper(c);
    }).join(''),
    mapChar: (char) => char,
  },
  {
    id: 'double-fancy',
    name: 'Double Fancy',
    category: 'Fancy',
    isWholeText: true,
    transform: (text) => [...text].map((c) => fancyMapper(mapRange(c, 0x1d400, 0x1d41a, 0x1d7ce))).join(''),
    mapChar: (char) => char,
  },
  {
    id: 'glitch',
    name: 'Glitch',
    category: 'Fancy',
    isWholeText: true,
    transform: (text) => [...text].map((c, i) => {
      if (c === ' ') return c;
      const maps = [fancyMapper, greekMapper, leetMapper];
      return maps[i % maps.length](c);
    }).join(''),
    mapChar: (char) => char,
  },

  // Symbols
  {
    id: 'symbol-text',
    name: 'Symbol Text',
    category: 'Symbols',
    mapChar: symbolMapper,
  },
  {
    id: 'leet-speak',
    name: 'Leet Speak',
    category: 'Symbols',
    mapChar: leetMapper,
  },
  {
    id: 'greek-letters',
    name: 'Greek Letters',
    category: 'Symbols',
    mapChar: greekMapper,
  },
  {
    id: 'currency',
    name: 'Currency',
    category: 'Symbols',
    mapChar: currencyMapper,
  },
  {
    id: 'symbol-spaced',
    name: 'Symbol Spaced',
    category: 'Symbols',
    isWholeText: true,
    transform: (text) => symbolSpacedText(text, '✦'),
    mapChar: (char) => char,
  },
  {
    id: 'star-symbols',
    name: 'Star Symbols',
    category: 'Symbols',
    isWholeText: true,
    transform: (text) => symbolSpacedText(text, '★'),
    mapChar: (char) => char,
  },
  {
    id: 'heart-symbols',
    name: 'Heart Symbols',
    category: 'Symbols',
    isWholeText: true,
    transform: (text) => symbolSpacedText(text, '♥'),
    mapChar: (char) => char,
  },
  {
    id: 'arrow-symbols',
    name: 'Arrow Symbols',
    category: 'Symbols',
    isWholeText: true,
    transform: (text) => symbolSpacedText(text, '»'),
    mapChar: (char) => char,
  },

  // Text Arts
  {
    id: 'banner-art',
    name: 'Banner',
    category: 'Text Arts',
    isWholeText: true,
    transform: bannerArt,
    mapChar: (char) => char,
  },
  {
    id: 'line-art',
    name: 'Line Art',
    category: 'Text Arts',
    isWholeText: true,
    transform: lineArt,
    mapChar: (char) => char,
  },
  {
    id: 'box-art',
    name: 'Box Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: boxArt,
    mapChar: (char) => char,
  },
  {
    id: 'double-box-art',
    name: 'Double Box',
    category: 'Text Arts',
    isWholeText: true,
    transform: doubleBoxArt,
    mapChar: (char) => char,
  },
  {
    id: 'wave-art',
    name: 'Wave Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: waveArt,
    mapChar: (char) => char,
  },
  {
    id: 'star-art',
    name: 'Star Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: starArt,
    mapChar: (char) => char,
  },
  {
    id: 'heart-art',
    name: 'Heart Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: heartArt,
    mapChar: (char) => char,
  },
  {
    id: 'crown-art',
    name: 'Crown Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: crownArt,
    mapChar: (char) => char,
  },
  {
    id: 'flower-art',
    name: 'Flower Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: flowerArt,
    mapChar: (char) => char,
  },
  {
    id: 'arrow-art',
    name: 'Arrow Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: arrowArt,
    mapChar: (char) => char,
  },
  {
    id: 'fire-art',
    name: 'Fire Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: fireArt,
    mapChar: (char) => char,
  },
  {
    id: 'sparkle-art',
    name: 'Sparkle Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: sparkleArt,
    mapChar: (char) => char,
  },
  {
    id: 'moon-art',
    name: 'Moon Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: moonArt,
    mapChar: (char) => char,
  },
  {
    id: 'bracket-art',
    name: 'Bracket Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: bracketArt,
    mapChar: (char) => char,
  },
  {
    id: 'slash-art',
    name: 'Slash Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: slashArt,
    mapChar: (char) => char,
  },
  {
    id: 'diamond-art',
    name: 'Diamond Frame',
    category: 'Text Arts',
    isWholeText: true,
    transform: diamondArt,
    mapChar: (char) => char,
  },

  // Calligraphy — English (Unicode)
  {
    id: 'english-script-calligraphy',
    name: 'English Script',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishScriptCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-bold-script-calligraphy',
    name: 'English Bold Script',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishBoldScriptCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-copperplate',
    name: 'English Copperplate',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishCopperplateCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-brush',
    name: 'English Brush',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishBrushCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-flourish',
    name: 'English Flourish',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishFlourishCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-wedding',
    name: 'English Wedding',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishWeddingCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-old-english',
    name: 'English Old English',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishOldEnglishCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'english-elegant-frame',
    name: 'English Elegant Frame',
    category: 'Calligraphy',
    subcategory: 'English',
    isWholeText: true,
    transform: englishElegantCalligraphy,
    mapChar: (char) => char,
  },

  // Calligraphy — English (Web fonts)
  {
    id: 'english-great-vibes',
    name: 'Great Vibes',
    category: 'Calligraphy',
    subcategory: 'English',
    isFontPreview: true,
    previewFont: '"Great Vibes", cursive',
    previewFontSize: '1.6rem',
    mapChar: (char) => char,
  },
  {
    id: 'english-dancing-script',
    name: 'Dancing Script',
    category: 'Calligraphy',
    subcategory: 'English',
    isFontPreview: true,
    previewFont: '"Dancing Script", cursive',
    previewFontSize: '1.5rem',
    mapChar: (char) => char,
  },
  {
    id: 'english-pacifico',
    name: 'Pacifico',
    category: 'Calligraphy',
    subcategory: 'English',
    isFontPreview: true,
    previewFont: '"Pacifico", cursive',
    previewFontSize: '1.4rem',
    mapChar: (char) => char,
  },
  {
    id: 'english-allura',
    name: 'Allura',
    category: 'Calligraphy',
    subcategory: 'English',
    isFontPreview: true,
    previewFont: '"Allura", cursive',
    previewFontSize: '1.7rem',
    mapChar: (char) => char,
  },

  // Calligraphy — Malayalam (Unicode)
  {
    id: 'malayalam-spaced',
    name: 'Malayalam Spaced',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamSpacedCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-ornate',
    name: 'Malayalam Ornate',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamOrnateCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-classic',
    name: 'Malayalam Classic',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamClassicCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-flower',
    name: 'Malayalam Flower',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamFlowerCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-dot',
    name: 'Malayalam Dotted',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamDotCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-wave',
    name: 'Malayalam Wave',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamWaveCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-banner',
    name: 'Malayalam Banner',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamBannerCalligraphy,
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-underline',
    name: 'Malayalam Underline',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isWholeText: true,
    transform: malayalamUnderlineCalligraphy,
    mapChar: (char) => char,
  },

  // Calligraphy — Malayalam (Web fonts)
  {
    id: 'malayalam-noto-sans',
    name: 'Noto Sans Malayalam',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isFontPreview: true,
    previewFont: '"Noto Sans Malayalam", sans-serif',
    previewFontSize: '1.35rem',
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-noto-serif',
    name: 'Noto Serif Malayalam',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isFontPreview: true,
    previewFont: '"Noto Serif Malayalam", serif',
    previewFontSize: '1.35rem',
    mapChar: (char) => char,
  },
  {
    id: 'malayalam-anjali',
    name: 'Anjali Old Lipi',
    category: 'Calligraphy',
    subcategory: 'Malayalam',
    isFontPreview: true,
    previewFont: '"AnjaliOldLipi", "Noto Sans Malayalam", sans-serif',
    previewFontSize: '1.35rem',
    mapChar: (char) => char,
  },

  // Calligraphy — Arabic (Unicode)
  {
    id: 'arabic-kashida',
    name: 'Arabic Kashida',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicKashidaCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-ornate',
    name: 'Arabic Ornate',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicOrnateCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-parenthetical',
    name: 'Arabic Parenthetical',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicParentheticalCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-spaced',
    name: 'Arabic Spaced',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicSpacedCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-star',
    name: 'Arabic Star Frame',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicStarCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-crescent',
    name: 'Arabic Crescent',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicCrescentCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-diamond',
    name: 'Arabic Diamond',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicDiamondCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-flourish',
    name: 'Arabic Flourish',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isWholeText: true,
    transform: arabicFlourishCalligraphy,
    direction: 'rtl',
    mapChar: (char) => char,
  },

  // Calligraphy — Arabic (Web fonts)
  {
    id: 'arabic-amiri',
    name: 'Amiri',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isFontPreview: true,
    previewFont: '"Amiri", serif',
    previewFontSize: '1.5rem',
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-scheherazade',
    name: 'Scheherazade New',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isFontPreview: true,
    previewFont: '"Scheherazade New", serif',
    previewFontSize: '1.45rem',
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-noto-naskh',
    name: 'Noto Naskh Arabic',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isFontPreview: true,
    previewFont: '"Noto Naskh Arabic", serif',
    previewFontSize: '1.4rem',
    direction: 'rtl',
    mapChar: (char) => char,
  },
  {
    id: 'arabic-lateef',
    name: 'Lateef',
    category: 'Calligraphy',
    subcategory: 'Arabic',
    isFontPreview: true,
    previewFont: '"Lateef", serif',
    previewFontSize: '1.6rem',
    direction: 'rtl',
    mapChar: (char) => char,
  },
];

export const categories = [
  'All',
  ...new Set(fontStyles.map((s) => s.category)),
];
