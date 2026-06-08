import { detectPrimaryScript } from './detectScript.js';
import {
  malayalamOrnateCalligraphy,
  malayalamClassicCalligraphy,
  malayalamFlowerCalligraphy,
  malayalamSpacedCalligraphy,
  malayalamDotCalligraphy,
  malayalamWaveCalligraphy,
  malayalamBannerCalligraphy,
  malayalamUnderlineCalligraphy,
  arabicOrnateCalligraphy,
  arabicStarCalligraphy,
  arabicSpacedCalligraphy,
  arabicFlourishCalligraphy,
  arabicCrescentCalligraphy,
  arabicDiamondCalligraphy,
  arabicParentheticalCalligraphy,
  arabicKashidaCalligraphy,
  englishScriptCalligraphy,
  englishBoldScriptCalligraphy,
  englishFlourishCalligraphy,
  englishBrushCalligraphy,
  englishWeddingCalligraphy,
  englishOldEnglishCalligraphy,
  englishElegantCalligraphy,
  englishCopperplateCalligraphy,
} from './calligraphy.js';

const CALIGRAPHY_CROSS = {
  'english-script-calligraphy': {
    malayalam: malayalamOrnateCalligraphy,
    arabic: arabicOrnateCalligraphy,
    english: englishScriptCalligraphy,
  },
  'english-bold-script-calligraphy': {
    malayalam: malayalamClassicCalligraphy,
    arabic: arabicStarCalligraphy,
    english: englishBoldScriptCalligraphy,
  },
  'english-copperplate': {
    malayalam: malayalamDotCalligraphy,
    arabic: arabicSpacedCalligraphy,
    english: englishCopperplateCalligraphy,
  },
  'english-brush': {
    malayalam: malayalamSpacedCalligraphy,
    arabic: arabicSpacedCalligraphy,
    english: englishBrushCalligraphy,
  },
  'english-flourish': {
    malayalam: malayalamFlowerCalligraphy,
    arabic: arabicFlourishCalligraphy,
    english: englishFlourishCalligraphy,
  },
  'english-wedding': {
    malayalam: malayalamFlowerCalligraphy,
    arabic: arabicCrescentCalligraphy,
    english: englishWeddingCalligraphy,
  },
  'english-old-english': {
    malayalam: malayalamClassicCalligraphy,
    arabic: arabicDiamondCalligraphy,
    english: englishOldEnglishCalligraphy,
  },
  'english-elegant-frame': {
    malayalam: malayalamWaveCalligraphy,
    arabic: arabicParentheticalCalligraphy,
    english: englishElegantCalligraphy,
  },
  'malayalam-spaced': {
    english: englishBrushCalligraphy,
    arabic: arabicSpacedCalligraphy,
    malayalam: malayalamSpacedCalligraphy,
  },
  'malayalam-ornate': {
    english: englishFlourishCalligraphy,
    arabic: arabicOrnateCalligraphy,
    malayalam: malayalamOrnateCalligraphy,
  },
  'malayalam-classic': {
    english: englishOldEnglishCalligraphy,
    arabic: arabicDiamondCalligraphy,
    malayalam: malayalamClassicCalligraphy,
  },
  'malayalam-flower': {
    english: englishWeddingCalligraphy,
    arabic: arabicFlourishCalligraphy,
    malayalam: malayalamFlowerCalligraphy,
  },
  'malayalam-dot': {
    english: englishCopperplateCalligraphy,
    arabic: arabicOrnateCalligraphy,
    malayalam: malayalamDotCalligraphy,
  },
  'malayalam-wave': {
    english: englishElegantCalligraphy,
    arabic: arabicParentheticalCalligraphy,
    malayalam: malayalamWaveCalligraphy,
  },
  'malayalam-banner': {
    english: englishElegantCalligraphy,
    arabic: arabicParentheticalCalligraphy,
    malayalam: malayalamBannerCalligraphy,
  },
  'malayalam-underline': {
    english: englishCopperplateCalligraphy,
    arabic: arabicKashidaCalligraphy,
    malayalam: malayalamUnderlineCalligraphy,
  },
  'arabic-kashida': {
    english: englishBrushCalligraphy,
    malayalam: malayalamSpacedCalligraphy,
    arabic: arabicKashidaCalligraphy,
  },
  'arabic-ornate': {
    english: englishFlourishCalligraphy,
    malayalam: malayalamOrnateCalligraphy,
    arabic: arabicOrnateCalligraphy,
  },
  'arabic-parenthetical': {
    english: englishElegantCalligraphy,
    malayalam: malayalamWaveCalligraphy,
    arabic: arabicParentheticalCalligraphy,
  },
  'arabic-spaced': {
    english: englishBrushCalligraphy,
    malayalam: malayalamSpacedCalligraphy,
    arabic: arabicSpacedCalligraphy,
  },
  'arabic-star': {
    english: englishFlourishCalligraphy,
    malayalam: malayalamClassicCalligraphy,
    arabic: arabicStarCalligraphy,
  },
  'arabic-crescent': {
    english: englishWeddingCalligraphy,
    malayalam: malayalamFlowerCalligraphy,
    arabic: arabicCrescentCalligraphy,
  },
  'arabic-diamond': {
    english: englishOldEnglishCalligraphy,
    malayalam: malayalamClassicCalligraphy,
    arabic: arabicDiamondCalligraphy,
  },
  'arabic-flourish': {
    english: englishFlourishCalligraphy,
    malayalam: malayalamFlowerCalligraphy,
    arabic: arabicFlourishCalligraphy,
  },
};

export function resolveWholeTextTransform(text, style) {
  const routes = CALIGRAPHY_CROSS[style.id];
  if (routes) {
    const script = detectPrimaryScript(text);
    const fn = routes[script] || routes.english || routes.malayalam || routes.arabic;
    if (fn) return fn(text);
  }
  return style.transform(text);
}
