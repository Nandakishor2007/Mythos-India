export const LANG_STORAGE_KEY = 'mythos_india_lang_v1';

export function loadStoredLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ml' ? 'ml' : 'en';
  } catch {
    return 'en';
  }
}

export function saveStoredLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

export const UI_STRINGS = {
  en: {
    entranceEyebrow: 'Kerala Folklore Archive',
    enterCurtainBtn: 'Enter the Mist',
    archive: 'Archive',
    saved: 'Saved',
    sound: 'Sound',
    muted: 'Muted',
    play: 'Play',
    mute: 'Mute',
    nextTrack: 'Next Track',
    mode: 'Mode',
    shuffle: 'Shuffle',
    order: 'Order',
    rain: 'Rain',
    on: 'On',
    off: 'Off',
    enterMist: 'Enter the mist →',
    scrollGently: 'Scroll gently',
    readLegend: 'Read the legend →',
    returnBtn: '← Return',
    archiveKicker: 'The Archive',
    legendsCount: 'Legends',
    savedChronicles: 'Saved Chronicles',
    legendsAndFolklore: 'Legends & Folklore',
    searchPlaceholder: 'Search a name or region…',
    emptySaved: 'Nothing saved yet. Bookmark any story as you read.',
    emptySearch: 'No legends match that phrase.',
    mistMode: 'Mist',
    nightMode: 'Night',
    tocStory: 'Story',
    tocOrigins: 'Origins & Variations',
    tocLore: 'Supernatural Lore',
    tocHistory: 'History vs. Folklore',
    originsTitle: 'How the Telling Shifts',
    loreTitle: 'Notes from the Threshold',
    historyTitle: 'Where Memory Meets Record',
    oralMythLabel: 'Oral Myth & Ritual',
    documentedHistoryLabel: 'Documented History',
    noteLabel: 'Note',
    continueKicker: 'Continue into the Mist',
    relatedLegends: 'Related Legends',
    filters: {
      all: 'All',
      Kerala: 'Kerala',
      'Mythical Beings': 'Mythical Beings',
      'Haunted Mysteries': 'Haunted',
      'Ancient & Regional': 'Regional & Ancient',
      saved: 'Saved',
    },
  },
  ml: {
    entranceEyebrow: 'കേരളീയ ഐതിഹ്യ ശേഖരം',
    enterCurtainBtn: 'മൂടൽമഞ്ഞിലേക്ക് പ്രവേശിക്കുക',
    archive: 'ശേഖരം',
    saved: 'സൂക്ഷിച്ചവ',
    sound: 'ശബ്ദം',
    muted: 'നിശ്ശബ്ദം',
    play: 'കേൾക്കുക',
    mute: 'നിശ്ശബ്ദമാക്കുക',
    nextTrack: 'അടുത്ത സംഗീതം',
    mode: 'രീതി',
    shuffle: 'ക്രമരഹിതം',
    order: 'ക്രമത്തിൽ',
    rain: 'മഴ',
    on: 'ഓൺ',
    off: 'ഓഫ്',
    enterMist: 'മൂടൽമഞ്ഞിലേക്ക് →',
    scrollGently: 'പതുക്കെ നീങ്ങുക',
    readLegend: 'ഐതിഹ്യം വായിക്കുക →',
    returnBtn: '← മടങ്ങുക',
    archiveKicker: 'ഐതിഹ്യശേഖരം',
    legendsCount: 'കഥകൾ',
    savedChronicles: 'സൂക്ഷിച്ച ഇതിഹാസങ്ങൾ',
    legendsAndFolklore: 'ഐതിഹ്യങ്ങളും നാടോടിക്കഥകളും',
    searchPlaceholder: 'പേരോ ദേശമോ തിരയുക…',
    emptySaved: 'ഇതുവരെ കഥകളൊന്നും സൂക്ഷിച്ചിട്ടില്ല. വായനയ്ക്കിടെ ഏതെങ്കിലും കഥ അടയാളപ്പെടുത്തുക.',
    emptySearch: 'ഈ തിരയലുമായി പൊരുത്തപ്പെടുന്ന ഐതിഹ്യങ്ങളില്ല.',
    mistMode: 'മഞ്ഞ്',
    nightMode: 'രാത്രി',
    tocStory: 'കഥ',
    tocOrigins: 'ഉത്ഭവവും വകഭേദങ്ങളും',
    tocLore: 'അതിമാനുഷിക വിവരണം',
    tocHistory: 'ചരിത്രവും ഐതിഹ്യവും',
    originsTitle: 'ആഖ്യാനങ്ങളിലെ മാറ്റങ്ങൾ',
    loreTitle: 'നിഗൂഢതയുടെ കുറിപ്പുകൾ',
    historyTitle: 'ഓർമ്മയും രേഖകളും സംഗമിക്കുന്നിടം',
    oralMythLabel: 'വാമൊഴി ഐതിഹ്യവും അനുഷ്ഠാനവും',
    documentedHistoryLabel: 'രേഖപ്പെടുത്തിയ ചരിത്രം',
    noteLabel: 'കുറിപ്പ്',
    continueKicker: 'മൂടൽമഞ്ഞിലേക്ക് തുടരുക',
    relatedLegends: 'ബന്ധപ്പെട്ട ഐതിഹ്യങ്ങൾ',
    filters: {
      all: 'എല്ലാം',
      Kerala: 'കേരളം',
      'Mythical Beings': 'പുരാണസത്വങ്ങൾ',
      'Haunted Mysteries': 'നിഗൂഢസ്ഥലങ്ങൾ',
      'Ancient & Regional': 'പ്രാദേശികം & പ്രാചീനം',
      saved: 'സൂക്ഷിച്ചവ',
    },
  },
};

export const FOLKLORE_GLOSSARY = {
  kavu: {
    id: 'kavu',
    titleEn: 'Kavu (Sarpa Kavu)',
    titleMl: 'കാവ് (സർപ്പക്കാവ്)',
    descEn:
      'An untouched sacred grove beside ancestral Kerala homes, preserved for centuries as a living sanctuary for serpent deities and endemic forest flora.',
    descMl:
      'നൂറ്റാണ്ടുകളായി കോടാലി വീഴാതെ സംരക്ഷിക്കപ്പെടുന്ന കേരളത്തിലെ വിശുദ്ധ വനഭാഗങ്ങൾ; നാഗാരാധനയുടെയും ജൈവവൈവിധ്യത്തിന്റെയും കേന്ദ്രം.',
  },
  tharavadu: {
    id: 'tharavadu',
    titleEn: 'Tharavadu',
    titleMl: 'തറവാട്',
    descEn:
      'An ancestral Kerala joint-family homestead built around an open-sky nalukettu courtyard where lineage rituals and evening lamps were kept.',
    descMl:
      'നടുമുറ്റമുള്ള നാലുകെട്ട് വാസ്തുവിദ്യയിൽ പണിത കേരളത്തിലെ പുരാതന കൂട്ടുകുടുംബ ഭവനം; കുലദൈവങ്ങളുടെയും പൂർവ്വികരുടെയും ആസ്ഥാനം.',
  },
  yakshi: {
    id: 'yakshi',
    titleEn: 'Yakshi',
    titleMl: 'യക്ഷി',
    descEn:
      'An ancient grove-and-water spirit of Indian lore, reimagined in Kerala ballads as a luminous, tragic figure bound to palmyra palms and night-blooming pala trees.',
    descMl:
      'കാവുകളിലും പനമരച്ചുവടുകളിലും ഏഴിലമ്പാലപ്പൂക്കളുടെ ഗന്ധത്തോടൊപ്പം സഞ്ചരിക്കുന്നതായി കരുതപ്പെടുന്ന നിഗൂഢ വനദേവതയും കർമ്മപ്രതികാര രൂപവും.',
  },
  odiyan: {
    id: 'odiyan',
    titleEn: 'Odiyan',
    titleMl: 'ഒടിയൻ',
    descEn:
      'A nocturnal shapeshifter of Palakkad and Valluvanad folklore, veiled in dark hides and Odividya sorcery along unlit paddy-field embankments.',
    descMl:
      'പാലക്കാട്, വള്ളുവനാട് പ്രദേശങ്ങളിലെ രാത്രിവഴികളിൽ ഒടിവിദ്യയിലൂടെ മൃഗരൂപം ധരിച്ചിരുന്നതായി പറയപ്പെടുന്ന നിഗൂഢ സഞ്ചാരി.',
  },
  nilavilakku: {
    id: 'nilavilakku',
    titleEn: 'Nilavilakku',
    titleMl: 'നിലവിളക്ക്',
    descEn:
      'A traditional tall Kerala bronze oil lamp lit at dusk in homes and sanctums—its steady golden wick symbolizing clarity pushing back the night.',
    descMl:
      'സന്ധ്യയ്ക്ക് വീടുകളിലും ക്ഷേത്രങ്ങളിലും തെളിയിക്കുന്ന പരമ്പരാഗത ഓട്ടുവിളക്ക്; ഇരുട്ടിനെ അകറ്റുന്ന ജ്ഞാനത്തിന്റെയും പ്രാർത്ഥനയുടെയും പ്രതീകം.',
  },
  padippura: {
    id: 'padippura',
    titleEn: 'Padippura',
    titleMl: 'പടിപ്പുര',
    descEn:
      'The traditional clay-tiled timber gatehouse marking the quiet threshold between an ancestral Kerala homestead and the outer road.',
    descMl:
      'കേരളത്തിലെ പഴയ തറവാടുകളുടെയും ക്ഷേത്രങ്ങളുടെയും പ്രവേശനകവാടത്തിൽ നിർമ്മിച്ചിരുന്ന ഓടുമേഞ്ഞ പരമ്പരാഗത പ്രവേശനപ്പുര.',
  },
  ambalakkulam: {
    id: 'ambalakkulam',
    titleEn: 'Ambalakkulam',
    titleMl: 'അമ്പലക്കുളം',
    descEn:
      'A stepped laterite temple pond resting beside Kerala shrines, used for ritual immersion before entering the lamp-lit sanctum.',
    descMl:
      'ക്ഷേത്രങ്ങളോട് ചേർന്നുള്ള പടവുകളോടുകൂടിയ വിശുദ്ധ കുളം; ദർശനത്തിനു മുൻപ് ശുദ്ധിയാകാനും വിളക്കുവെക്കാനുമുള്ള ഇടം.',
  },
  theyyam: {
    id: 'theyyam',
    titleEn: 'Theyyam',
    titleMl: 'തെയ്യം',
    descEn:
      'North Malabar’s living ritual dance where performers in towering crimson headdresses embody ancestral heroes and local deities in torchlight.',
    descMl:
      'വടക്കേ മലബാറിലെ കാവുകളിൽ തീവെട്ടികളുടെ വെളിച്ചത്തിൽ ചെണ്ടമേളത്തോടെ കെട്ടിയാടുന്ന ദൈവിക അനുഷ്ഠാന കലാരൂപം.',
  },
};
