const STYLABLE_RE = /[\p{L}\p{N}]/u;

export function isStylableChar(char) {
  return STYLABLE_RE.test(char);
}

const STYLE_FALLBACKS = {
  bold: (c) => `【${c}】`,
  italic: (c) => `╱${c}╲`,
  'bold-italic': (c) => `⟨${c}⟩`,
  script: (c) => `❦${c}❦`,
  'bold-script': (c) => `✿${c}✿`,
  fraktur: (c) => `✠${c}✠`,
  'bold-fraktur': (c) => `♛${c}♛`,
  sans: (c) => `｜${c}｜`,
  'sans-bold': (c) => `▰${c}▰`,
  'sans-italic': (c) => `╱${c}╱`,
  'sans-bold-italic': (c) => `▣${c}▣`,
  monospace: (c) => `⟦${c}⟧`,
  'double-struck': (c) => `◆${c}◆`,
  fullwidth: (c) => `　${c}　`,
  'small-caps': (c) => `ᵃ${c}`,
  circled: (c) => `${c}\u20DD`,
  'negative-circled': (c) => `🔴${c}`,
  squared: (c) => `${c}\u20DE`,
  parenthesized: (c) => `(${c})`,
  regional: (c) => `🏳${c}`,
  subscript: (c) => `${c}₍₎`,
  superscript: (c) => `${c}⁺`,
  fancy: (c) => `⋆${c}⋆`,
  medieval: (c) => `⚜${c}⚜`,
  cute: (c) => `♡${c}♡`,
  dotted: (c) => `${c}°`,
  'symbol-text': (c) => `※${c}※`,
  'leet-speak': (c) => `>${c}<`,
  'greek-letters': (c) => `θ${c}λ`,
  currency: (c) => `₵${c}₵`,
};

const CATEGORY_FALLBACKS = {
  'Serif-like': (c) => `▪${c}▪`,
  Script: (c) => `~${c}~`,
  Gothic: (c) => `†${c}†`,
  Sans: (c) => `┃${c}┃`,
  Monospace: (c) => `[${c}]`,
  'Double-struck': (c) => `◇${c}◇`,
  Decorative: (c) => `✦${c}✦`,
  Effects: (c) => c,
  Fun: (c) => `·${c}·`,
  Fancy: (c) => `⋆${c}⋆`,
  Symbols: (c) => `✧${c}✧`,
  'Text Arts': (c) => `◈${c}◈`,
  Calligraphy: (c) => `❀${c}❀`,
};

export function getUniversalFallback(char, style) {
  if (STYLE_FALLBACKS[style.id]) return STYLE_FALLBACKS[style.id](char);
  if (CATEGORY_FALLBACKS[style.category]) return CATEGORY_FALLBACKS[style.category](char);
  return `·${char}·`;
}

export function mapCharUniversal(char, style) {
  if (!style.mapChar) return char;

  const mapped = style.mapChar(char);
  if (mapped !== char) return mapped;

  if (isStylableChar(char)) {
    return getUniversalFallback(char, style);
  }

  return char;
}
