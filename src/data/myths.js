import { KERALA_LEGENDS } from './keralaLegends';
import { INDIAN_LEGENDS } from './indianLegends';
import { MYTHICAL_BEINGS } from './beingsAndRealms';
import { MALAYALAM_MYTHS, PROLOGUE_ML } from './malayalamMyths';

// Audit & flatten into a strictly non-overlapping, equal-level catalog:
// - Keep all 8 standalone Kerala Folklore legends
// - Keep the 4 unique Mythical Beings that don't duplicate standalone legends
//   (yakshi-being [Mauryan/Sangam Yakshi, distinct from Kalliyankattu Neeli], apsara-being, rakshasa-being, brahmarakshas-being)
// - Keep all 13 Regional, Haunted & Ancient legends
const UNIQUE_BEINGS = MYTHICAL_BEINGS.filter((b) =>
  ['yakshi-being', 'apsara-being', 'rakshasa-being', 'brahmarakshas-being'].includes(b.id)
).map((b) =>
  b.id === 'yakshi-being'
    ? {
        ...b,
        title: 'Yakshi (Ancient Grove Spirits)',
        heroImage: `${import.meta.env.BASE_URL}assets/vindhya-yaksha.jpg`,
        portraitImage: `${import.meta.env.BASE_URL}assets/vindhya-yaksha.jpg`,
      }
    : b
);

export const ALL_MYTHS = [
  ...KERALA_LEGENDS,
  ...UNIQUE_BEINGS,
  ...INDIAN_LEGENDS,
].map((item) => {
  const ml = MALAYALAM_MYTHS[item.id] || null;
  return {
    ...item,
    ml,
    // Normalize region/category labels for clean filtering
    filterCategory:
      item.category === 'kerala'
        ? 'Kerala'
        : item.category === 'beings'
        ? 'Mythical Beings'
        : item.category === 'haunted'
        ? 'Haunted Mysteries'
        : 'Ancient & Regional',
  };
});

export const PROLOGUE_SCENE = {
  id: 'prologue',
  isPrologue: true,
  region: 'India',
  title: 'Enter the World of Myths',
  hook: 'Walk quietly through monsoon forests, forgotten desert citadels, and oral ballads kept alive beside brass oil lamps.',
  heroImage: `${import.meta.env.BASE_URL}assets/hero-temple-forest.jpg`,
  sceneMood: 'temple',
  ml: PROLOGUE_ML,
};

export const SPATIAL_SCENES = [PROLOGUE_SCENE, ...ALL_MYTHS];

export function getMythById(id) {
  return ALL_MYTHS.find((m) => m.id === id) || ALL_MYTHS[0];
}

export function getLocalizedMyth(item, lang = 'en') {
  if (!item) return item;
  if (lang !== 'ml' || !item.ml) return item;
  return {
    ...item,
    title: item.ml.title || item.title,
    subtitle: item.ml.subtitle || item.subtitle,
    hook: item.ml.hook || item.hook,
    region: item.ml.region || item.region,
    state: item.ml.state || item.state,
    summary: item.ml.summary || item.summary,
    chapters: item.ml.chapters || item.chapters,
    originAndVariations: item.ml.originAndVariations || item.originAndVariations,
    supernaturalLore: item.ml.supernaturalLore || item.supernaturalLore,
    historyVsFolklore: item.ml.historyVsFolklore || item.historyVsFolklore,
  };
}
