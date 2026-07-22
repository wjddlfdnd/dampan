const DDRAGON_BASE = "https://ddragon.leagueoflegends.com";
const CDRAGON_DATA_BASE = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/ko_kr";
const CDRAGON_ASSET_BASE = "https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default";
const API_BASE = location.protocol === "file:" ? "http://127.0.0.1:8787" : "";
const API_ENABLED = location.protocol !== "file:" || new URLSearchParams(location.search).get("riot") === "1";
const DEFAULT_RIOT_ID = "Hide on bush#KR1";
const LOCAL_ASSETS = {
  championFallbacks: {
    Zed: "assets/champions/Zed.png",
    Leblanc: "assets/champions/Leblanc.png",
    Kaisa: "assets/champions/Kaisa.png",
    Vayne: "assets/champions/Vayne.png",
    Volibear: "assets/champions/Volibear.png",
    Lux: "assets/champions/Lux.png",
    Ahri: "assets/champions/Ahri.png",
    Jinx: "assets/champions/Jinx.png",
    Blitzcrank: "assets/champions/Blitzcrank.png",
    LeeSin: "assets/champions/LeeSin.png"
  },
  lanes: {
    TOP: "assets/lanes/TOP.svg",
    JUNGLE: "assets/lanes/JUNGLE.svg",
    MID: "assets/lanes/MID.svg",
    ADC: "assets/lanes/ADC.svg",
    SUP: "assets/lanes/SUP.svg"
  },
  skills: ["assets/figma/raw_08.png", "assets/figma/raw_09.png", "assets/figma/raw_14.png", "assets/figma/raw_18.png"],
  spells: ["assets/spells/flash.png", "assets/spells/ignite.png"],
  spellIcons: {
    1: "assets/spells/cleanse.png",
    3: "assets/spells/exhaust.png",
    4: "assets/spells/flash.png",
    6: "assets/spells/ghost.png",
    7: "assets/spells/heal.png",
    11: "assets/spells/smite.png",
    12: "assets/spells/teleport.png",
    14: "assets/spells/ignite.png",
    21: "assets/spells/barrier.png"
  },
  items: ["assets/figma/raw_04.png", "assets/figma/raw_06.png", "assets/figma/raw_10.png", "assets/figma/raw_11.png", "assets/figma/raw_13.png", "assets/figma/raw_16.png", "assets/figma/raw_18.png", "assets/figma/raw_19.png"]
};
const FIGMA_ASSETS = {
  lanes: {
    TOP: "assets/figma/raw_01.png",
    JUNGLE: "assets/figma/raw_02.png",
    MID: "assets/figma/raw_05.png",
    ADC: "assets/figma/raw_17.png",
    SUP: "assets/figma/raw_20.png"
  },
  runeTabs: [
    "assets/figma/raw_07.png",
    "assets/figma/raw_13.png",
    "assets/figma/raw_16.png",
    "assets/figma/raw_20.png"
  ],
  runes: [
    "assets/figma/raw_07.png",
    "assets/figma/raw_08.png",
    "assets/figma/raw_09.png",
    "assets/figma/raw_12.png",
    "assets/figma/raw_13.png",
    "assets/figma/raw_15.png",
    "assets/figma/raw_16.png",
    "assets/figma/raw_18.png",
    "assets/figma/raw_19.png",
    "assets/figma/raw_20.png",
    "assets/figma/raw_07.png",
    "assets/figma/raw_08.png",
    "assets/figma/raw_09.png",
    "assets/figma/raw_12.png",
    "assets/figma/raw_13.png",
    "assets/figma/raw_15.png",
    "assets/figma/raw_16.png",
    "assets/figma/raw_18.png",
    "assets/figma/raw_19.png",
    "assets/figma/raw_20.png",
    "assets/figma/raw_07.png",
    "assets/figma/raw_08.png",
    "assets/figma/raw_09.png",
    "assets/figma/raw_12.png",
    "assets/figma/raw_13.png",
    "assets/figma/raw_15.png"
  ]
};
const CHAMPION_KO_NAMES = {
  Zed: "제드",
  Leblanc: "르블랑",
  Kaisa: "카이사",
  Vayne: "베인",
  Volibear: "볼리베어",
  Lux: "럭스",
  Ahri: "아리",
  Jinx: "징크스",
  Blitzcrank: "블리츠크랭크",
  LeeSin: "리 신"
};
const CHAMPION_SKILL_FALLBACKS = {
  Zed: [
    { name: "예리한 표창", imageUrl: "assets/skills/Zed/Q.png" },
    { name: "살아있는 그림자", imageUrl: "assets/skills/Zed/W.png" },
    { name: "그림자 베기", imageUrl: "assets/skills/Zed/E.png" },
    { name: "죽음의 표식", imageUrl: "assets/skills/Zed/R.png" }
  ],
  Leblanc: [
    { name: "악의의 인장", imageUrl: "assets/skills/Leblanc/Q.png" },
    { name: "왜곡", imageUrl: "assets/skills/Leblanc/W.png" },
    { name: "환영 사슬", imageUrl: "assets/skills/Leblanc/E.png" },
    { name: "모방", imageUrl: "assets/skills/Leblanc/R.png" }
  ],
  Kaisa: [
    { name: "이케시아 폭우", imageUrl: "assets/skills/Kaisa/Q.png" },
    { name: "공허추적자", imageUrl: "assets/skills/Kaisa/W.png" },
    { name: "고속 충전", imageUrl: "assets/skills/Kaisa/E.png" },
    { name: "사냥본능", imageUrl: "assets/skills/Kaisa/R.png" }
  ],
  Vayne: [
    { name: "구르기", imageUrl: "assets/skills/Vayne/Q.png" },
    { name: "은화살", imageUrl: "assets/skills/Vayne/W.png" },
    { name: "선고", imageUrl: "assets/skills/Vayne/E.png" },
    { name: "결전의 시간", imageUrl: "assets/skills/Vayne/R.png" }
  ],
  Volibear: [
    { name: "번개 강타", imageUrl: "assets/skills/Volibear/Q.png" },
    { name: "광란의 상처", imageUrl: "assets/skills/Volibear/W.png" },
    { name: "천공 분열", imageUrl: "assets/skills/Volibear/E.png" },
    { name: "폭풍을 부르는 자", imageUrl: "assets/skills/Volibear/R.png" }
  ],
  Lux: [
    { name: "빛의 속박", imageUrl: "assets/skills/Lux/Q.png" },
    { name: "프리즘 보호막", imageUrl: "assets/skills/Lux/W.png" },
    { name: "광휘의 특이점", imageUrl: "assets/skills/Lux/E.png" },
    { name: "최후의 섬광", imageUrl: "assets/skills/Lux/R.png" }
  ],
  Ahri: [
    { name: "현혹의 구슬", imageUrl: "assets/skills/Ahri/Q.png" },
    { name: "여우불", imageUrl: "assets/skills/Ahri/W.png" },
    { name: "매혹", imageUrl: "assets/skills/Ahri/E.png" },
    { name: "혼령 질주", imageUrl: "assets/skills/Ahri/R.png" }
  ],
  Jinx: [
    { name: "휘릭휘릭!", imageUrl: "assets/skills/Jinx/Q.png" },
    { name: "빠직!", imageUrl: "assets/skills/Jinx/W.png" },
    { name: "와작와작 뻥!", imageUrl: "assets/skills/Jinx/E.png" },
    { name: "초강력 초토화 로켓!", imageUrl: "assets/skills/Jinx/R.png" }
  ],
  Blitzcrank: [
    { name: "로켓 손", imageUrl: "assets/skills/Blitzcrank/Q.png" },
    { name: "폭주", imageUrl: "assets/skills/Blitzcrank/W.png" },
    { name: "강철 주먹", imageUrl: "assets/skills/Blitzcrank/E.png" },
    { name: "정전기장", imageUrl: "assets/skills/Blitzcrank/R.png" }
  ],
  LeeSin: [
    { name: "음파", imageUrl: "assets/skills/LeeSin/Q.png" },
    { name: "방호", imageUrl: "assets/skills/LeeSin/W.png" },
    { name: "폭풍", imageUrl: "assets/skills/LeeSin/E.png" },
    { name: "용의 분노", imageUrl: "assets/skills/LeeSin/R.png" }
  ]
};
function svgData(label, colorA = "#8e57ca", colorB = "#29272a") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${colorA}"/><stop offset="1" stop-color="${colorB}"/></linearGradient></defs><rect width="160" height="160" rx="22" fill="url(#g)"/><circle cx="118" cy="38" r="26" fill="rgba(255,255,255,.14)"/><text x="80" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="800" fill="#fff">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function championPortraitSvg(champion) {
  const roleColors = {
    Assassin: ["#8e57ca", "#211a2d"],
    Mage: ["#5e81ff", "#2b2140"],
    Marksman: ["#d3be7f", "#241f2f"],
    Fighter: ["#c44c6a", "#2d1f25"],
    Tank: ["#5effa9", "#1d2b28"],
    Support: ["#bba3c5", "#28232e"]
  };
  const role = champion.tags?.find((tag) => roleColors[tag]) || "Mage";
  const [colorA, colorB] = roleColors[role];
  const initial = (champion.name || champion.id || "?").replace(/[^A-Za-z0-9]/g, "").slice(0, 1).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${colorA}"/><stop offset="1" stop-color="${colorB}"/></linearGradient><radialGradient id="glow" cx=".68" cy=".28" r=".55"><stop stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="180" height="180" rx="24" fill="url(#bg)"/><circle cx="126" cy="48" r="48" fill="url(#glow)"/><path d="M34 138c18-36 44-58 78-66 15-4 28-13 38-29-2 48-28 85-76 111-15 8-30 8-40-16Z" fill="#fff" opacity=".14"/><text x="90" y="111" text-anchor="middle" font-family="Arial,sans-serif" font-size="68" font-weight="900" fill="#fff">${initial}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function championDisplayName(champion) {
  return CHAMPION_KO_NAMES[champion.id] || champion.name || champion.id;
}

function fallbackChampionSkills(champion) {
  const fallback = CHAMPION_SKILL_FALLBACKS[champion.id];
  if (fallback) return fallback;
  return ["Q", "W", "E", "R"].map((key, index) => ({
    name: `${championDisplayName(champion)} ${key}`,
    imageUrl: LOCAL_ASSETS.skills[index] || svgData(key, ["#5e81ff", "#5effa9", "#ffc95e", "#8e57ca"][index], "#29272a")
  }));
}

function fallbackChampionData() {
  return [
    { id: "Zed", name: "제드", title: "Master of Shadows", tags: ["Assassin"] },
    { id: "Leblanc", name: "르블랑", title: "The Deceiver", tags: ["Mage", "Assassin"] },
    { id: "Kaisa", name: "카이사", title: "Daughter of the Void", tags: ["Marksman"] },
    { id: "Vayne", name: "베인", title: "The Night Hunter", tags: ["Marksman"] },
    { id: "Volibear", name: "볼리베어", title: "The Relentless Storm", tags: ["Fighter", "Tank"] },
    { id: "Lux", name: "럭스", title: "The Lady of Luminosity", tags: ["Mage", "Support"] },
    { id: "Ahri", name: "아리", title: "The Nine-Tailed Fox", tags: ["Mage", "Assassin"] },
    { id: "Jinx", name: "징크스", title: "The Loose Cannon", tags: ["Marksman"] },
    { id: "Blitzcrank", name: "블리츠크랭크", title: "The Great Steam Golem", tags: ["Tank", "Support"] },
    { id: "LeeSin", name: "리 신", title: "The Blind Monk", tags: ["Fighter", "Assassin"] }
  ].map((champion) => ({
    ...champion,
    imageUrl: LOCAL_ASSETS.championFallbacks[champion.id] || svgData(champion.name.slice(0, 1), "#8e57ca", "#29272a"),
    splashUrl: LOCAL_ASSETS.championFallbacks[champion.id] || svgData(champion.name.slice(0, 1), "#8e57ca", "#29272a"),
    spells: fallbackChampionSkills(champion)
  }));
}

function fallbackItemData() {
  return Object.fromEntries(
    ["Sword", "Bow", "Wand", "Boots", "Armor", "Gem", "Blade", "Rune"].map((label, index) => [
      `fallback-${index + 1}`,
      {
        imageUrl: LOCAL_ASSETS.items[index % LOCAL_ASSETS.items.length] || svgData(label, ["#8e57ca", "#d3be7f", "#5e81ff", "#5effa9"][index % 4], "#29272a"),
        tags: index === 3 || index === 4 ? ["Boots"] : ["Damage", "AttackSpeed", "SpellDamage"],
        maps: { "11": true }
      }
    ])
  );
}

const ROLE_LABELS = {
  Assassin: "암살자",
  Mage: "메이지",
  Marksman: "원거리 딜러",
  Fighter: "전사",
  Tank: "탱커",
  Support: "서포터"
};
const ROLE_META = {
  Assassin: { lane: "MID", role: "Assassin" },
  Mage: { lane: "MID", role: "Mage" },
  Marksman: { lane: "ADC", role: "Marksman" },
  Fighter: { lane: "TOP", role: "Fighter" },
  Tank: { lane: "TOP", role: "Tank" },
  Support: { lane: "SUP", role: "Support" }
};
const LANE_META = {
  TOP: { label: "탑", weight: 1 },
  JUNGLE: { label: "정글", weight: 1 },
  MID: { label: "미드", weight: 1 },
  ADC: { label: "원딜", weight: 1 },
  SUP: { label: "서폿", weight: 1 }
};
const RUNE_PRESETS = {
  Mage: {
    primaryTree: "Sorcery",
    secondaryTree: "Inspiration",
    primary: ["Arcane Comet", "Manaflow Band", "Transcendence", "Scorch"],
    secondary: ["Cash Back", "Triple Tonic"]
  },
  Assassin: {
    primaryTree: "Domination",
    secondaryTree: "Sorcery",
    primary: ["Electrocute", "Sudden Impact", "Grisly Mementos", "Treasure Hunter"],
    secondary: ["Axiom Arcanist", "Transcendence"]
  },
  Marksman: {
    primaryTree: "Precision",
    secondaryTree: "Inspiration",
    primary: ["Lethal Tempo", "Presence of Mind", "Legend: Bloodline", "Cut Down"],
    secondary: ["Cash Back", "Triple Tonic"]
  },
  Tank: {
    primaryTree: "Resolve",
    secondaryTree: "Precision",
    primary: ["Grasp of the Undying", "Shield Bash", "Bone Plating", "Revitalize"],
    secondary: ["Triumph", "Legend: Haste"]
  },
  Fighter: {
    primaryTree: "Precision",
    secondaryTree: "Resolve",
    primary: ["Conqueror", "Triumph", "Legend: Haste", "Last Stand"],
    secondary: ["Second Wind", "Overgrowth"]
  },
  Support: {
    primaryTree: "Inspiration",
    secondaryTree: "Sorcery",
    primary: ["Glacial Augment", "Hextech Flashtraption", "Biscuit Delivery", "Cosmic Insight"],
    secondary: ["Nimbus Cloak", "Celerity"]
  }
};
const BUILD_PRESETS = {
  Mage: {
    starter: ["1056", "2003"],
    recommended: ["6655", "4645", "3089"],
    core: ["6655", "4645", "3089", "3157", "3135"],
    boots: ["3020", "3158"],
    tags: ["SpellDamage", "Mana", "AbilityHaste"]
  },
  Assassin: {
    starter: ["1055", "2003"],
    recommended: ["6699", "6696", "6694"],
    core: ["6699", "6696", "6694", "3814", "6692"],
    boots: ["3158", "3111"],
    tags: ["Damage", "ArmorPenetration", "AbilityHaste"]
  },
  Marksman: {
    starter: ["1086", "2003", "2003"],
    recommended: ["2523", "3046", "3031"],
    core: ["2523", "3046", "3031", "3085", "3036"],
    boots: ["3006", "3047"],
    tags: ["Damage", "CriticalStrike", "AttackSpeed"]
  },
  Fighter: {
    starter: ["1055", "2003"],
    recommended: ["3078", "3053", "6333"],
    core: ["3078", "3053", "6333", "3071", "3161"],
    boots: ["3047", "3006"],
    tags: ["Damage", "Health", "AbilityHaste"]
  },
  Tank: {
    starter: ["1054", "2003"],
    recommended: ["3068", "3047", "3084"],
    core: ["3068", "3047", "3084", "3075", "2502"],
    boots: ["3047", "3111"],
    tags: ["Health", "Armor", "MagicResistance"]
  },
  Support: {
    starter: ["3869", "2003", "2003"],
    recommended: ["3190", "3050", "2524"],
    core: ["3190", "3050", "2524", "3876", "3065"],
    boots: ["3009", "3158"],
    tags: ["Health", "Armor", "MagicResistance"]
  }
};
const CHAMPION_RUNE_PRESETS = {
  Zed: {
    primaryTree: "Inspiration",
    secondaryTree: "Precision",
    primary: ["First Strike", "Cash Back", "Triple Tonic", "Approach Velocity"],
    secondary: ["Presence of Mind", "Legend: Bloodline"]
  },
  Leblanc: {
    primaryTree: "Domination",
    secondaryTree: "Precision",
    primary: ["Electrocute", "Sudden Impact", "Grisly Mementos", "Relentless Hunter"],
    secondary: ["Absorb Life", "Cut Down"]
  },
  Ahri: {
    primaryTree: "Domination",
    secondaryTree: "Sorcery",
    primary: ["Electrocute", "Taste of Blood", "Grisly Mementos", "Ultimate Hunter"],
    secondary: ["Manaflow Band", "Transcendence"]
  },
  Kaisa: {
    primaryTree: "Precision",
    secondaryTree: "Inspiration",
    primary: ["Lethal Tempo", "Presence of Mind", "Legend: Bloodline", "Coup de Grace"],
    secondary: ["Magical Footwear", "Biscuit Delivery"]
  },
  Vayne: {
    primaryTree: "Precision",
    secondaryTree: "Resolve",
    primary: ["Lethal Tempo", "Triumph", "Legend: Alacrity", "Coup de Grace"],
    secondary: ["Conditioning", "Overgrowth"]
  },
  Jinx: {
    primaryTree: "Precision",
    secondaryTree: "Inspiration",
    primary: ["Lethal Tempo", "Presence of Mind", "Legend: Bloodline", "Cut Down"],
    secondary: ["Cash Back", "Triple Tonic"]
  },
  Volibear: {
    primaryTree: "Precision",
    secondaryTree: "Resolve",
    primary: ["Lethal Tempo", "Triumph", "Legend: Haste", "Last Stand"],
    secondary: ["Demolish", "Revitalize"]
  },
  LeeSin: {
    primaryTree: "Precision",
    secondaryTree: "Inspiration",
    primary: ["Conqueror", "Triumph", "Legend: Alacrity", "Coup de Grace"],
    secondary: ["Magical Footwear", "Cosmic Insight"]
  },
  Lux: {
    primaryTree: "Sorcery",
    secondaryTree: "Domination",
    primary: ["Arcane Comet", "Manaflow Band", "Transcendence", "Scorch"],
    secondary: ["Cheap Shot", "Ultimate Hunter"]
  },
  Blitzcrank: {
    primaryTree: "Inspiration",
    secondaryTree: "Sorcery",
    primary: ["Glacial Augment", "Hextech Flashtraption", "Biscuit Delivery", "Cosmic Insight"],
    secondary: ["Nimbus Cloak", "Celerity"]
  }
};
const CHAMPION_BUILDS = {
  Zed: { starter: ["1055", "2003"], recommended: ["6699", "6696", "6694"], core: ["6699", "6696", "6694", "3814", "6692", "6698"], boots: ["3158", "3111", "3047"], tags: ["Damage", "ArmorPenetration", "AbilityHaste"] },
  Leblanc: { starter: ["1056", "2003"], recommended: ["6655", "4645", "3089"], core: ["6655", "4645", "3089", "3157", "4646", "3135"], boots: ["3020", "3158", "3111"], tags: ["SpellDamage", "MagicPenetration", "AbilityHaste"] },
  Ahri: { starter: ["1056", "2003"], recommended: ["3118", "4645", "3157"], core: ["3118", "4645", "3157", "3089", "6655", "3135"], boots: ["3020", "3158", "3111"], tags: ["SpellDamage", "Mana", "AbilityHaste"] },
  Kaisa: { starter: ["1055", "2003"], recommended: ["6672", "3124", "3115"], core: ["6672", "3124", "3115", "3087", "3302", "3153"], boots: ["3006", "3047", "3111"], tags: ["Damage", "AttackSpeed", "CriticalStrike"] },
  Vayne: { starter: ["1086", "2003", "2003"], recommended: ["3153", "3124", "3302"], core: ["3153", "3124", "3302", "3073", "3031", "3026"], boots: ["3006", "3009", "3047"], tags: ["Damage", "AttackSpeed", "CriticalStrike"] },
  Jinx: { starter: ["1086", "2003", "2003"], recommended: ["2523", "3046", "3031"], core: ["2523", "3046", "3031", "3085", "3036", "3072"], boots: ["3006", "3047", "3111"], tags: ["Damage", "CriticalStrike", "AttackSpeed"] },
  Volibear: { starter: ["1056", "2003", "2003"], recommended: ["2510", "6675", "3065"], core: ["2510", "6675", "3065", "3075", "2502", "4633"], boots: ["3047", "3111", "3006"], tags: ["Health", "Damage", "AbilityHaste"] },
  LeeSin: { starter: ["1101", "2003"], recommended: ["6610", "3071", "6333"], core: ["6610", "3071", "6333", "3156", "6692", "3065"], boots: ["3047", "3158", "3111"], tags: ["Damage", "Health", "AbilityHaste"] },
  Lux: { starter: ["3871", "2003", "2003"], recommended: ["6655", "4645", "3089"], core: ["6655", "4645", "3089", "3157", "3135", "3102"], boots: ["3020", "3158", "3009"], tags: ["SpellDamage", "Mana", "AbilityHaste"] },
  Blitzcrank: { starter: ["3869", "2003", "2003"], recommended: ["3190", "3050", "2524"], core: ["3190", "3050", "2524", "3876", "3869", "3065"], boots: ["3009", "3158", "3047"], tags: ["Health", "Armor", "MagicResistance"] }
};
const CHAMPION_PRESETS = {
  Zed: { role: "Assassin", lane: "MID", tierBase: 2, spells: ["4", "14"], skillOrder: "Q E W Q Q R Q E Q E R E E W W", rune: CHAMPION_RUNE_PRESETS.Zed, build: CHAMPION_BUILDS.Zed },
  Leblanc: { role: "Mage", lane: "MID", tierBase: 3, spells: ["4", "14"], skillOrder: "W Q E W W R W Q W Q R Q Q E E", rune: CHAMPION_RUNE_PRESETS.Leblanc, build: CHAMPION_BUILDS.Leblanc },
  Ahri: { role: "Mage", lane: "MID", tierBase: 1, spells: ["4", "14"], skillOrder: "Q W E Q Q R Q W Q W R W W E E", rune: CHAMPION_RUNE_PRESETS.Ahri, build: CHAMPION_BUILDS.Ahri },
  Kaisa: { role: "Marksman", lane: "ADC", tierBase: 1, spells: ["4", "21"], skillOrder: "Q E W Q Q R Q E Q E R E E W W", rune: CHAMPION_RUNE_PRESETS.Kaisa, build: CHAMPION_BUILDS.Kaisa },
  Vayne: { role: "Marksman", lane: "ADC", tierBase: 4, spells: ["4", "21"], skillOrder: "Q W E W W R W Q W Q R Q Q E E", rune: CHAMPION_RUNE_PRESETS.Vayne, build: CHAMPION_BUILDS.Vayne },
  Jinx: { role: "Marksman", lane: "ADC", tierBase: 1, spells: ["4", "21"], skillOrder: "Q W E Q Q R Q W Q W R W W E E", rune: CHAMPION_RUNE_PRESETS.Jinx, build: CHAMPION_BUILDS.Jinx },
  Volibear: { role: "Fighter", lane: "TOP", tierBase: 3, spells: ["4", "14"], skillOrder: "W Q E W W R W Q W Q R Q Q E E", rune: CHAMPION_RUNE_PRESETS.Volibear, build: CHAMPION_BUILDS.Volibear },
  LeeSin: { role: "Fighter", lane: "JUNGLE", tierBase: 2, spells: ["4", "11"], skillOrder: "Q W E Q Q R Q W Q W R W W E E", rune: CHAMPION_RUNE_PRESETS.LeeSin, build: CHAMPION_BUILDS.LeeSin },
  Lux: { role: "Mage", lane: "SUP", tierBase: 2, spells: ["4", "7"], skillOrder: "E Q W E E R E Q E Q R Q Q W W", rune: CHAMPION_RUNE_PRESETS.Lux, build: CHAMPION_BUILDS.Lux },
  Blitzcrank: { role: "Support", lane: "SUP", tierBase: 2, spells: ["4", "14"], skillOrder: "Q W E Q Q R Q W Q W R W W E E", rune: CHAMPION_RUNE_PRESETS.Blitzcrank, build: CHAMPION_BUILDS.Blitzcrank }
};

const FALLBACK_CHAMPIONS = fallbackChampionData();
const state = {
  version: "",
  runeVersion: "",
  champions: [],
  items: {},
  summonerSpells: {},
  runeStyles: [],
  runeByName: new Map(),
  summoner: null,
  recommendations: [],
  carousel: {
    recommended: 0,
    most: 0
  },
  selectedChampion: null,
  lastRiotId: DEFAULT_RIOT_ID,
  championDetails: new Map(),
  dataReady: false
};

function $(selector) {
  return document.querySelector(selector);
}

function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function stableHash(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function laneSvgData(lane) {
  const meta = {
    TOP: { label: "TOP", color: "#d3be7f" },
    JUNGLE: { label: "JG", color: "#5effa9" },
    MID: { label: "MID", color: "#8e57ca" },
    ADC: { label: "BOT", color: "#5e81ff" },
    SUP: { label: "SUP", color: "#ffffff" }
  }[lane] || { label: lane, color: "#ffffff" };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect x="8" y="8" width="80" height="80" rx="18" fill="#29272a"/><rect x="16" y="16" width="64" height="64" rx="14" fill="${meta.color}" opacity=".22"/><text x="48" y="56" text-anchor="middle" font-family="Arial,sans-serif" font-size="${meta.label.length > 2 ? 22 : 28}" font-weight="900" fill="${meta.color}">${meta.label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function laneIconUrl(lane) {
  return LOCAL_ASSETS.lanes[lane] || laneSvgData(lane);
}

function championSquare(champion) {
  if (champion.imageUrl) return champion.imageUrl;
  return `${DDRAGON_BASE}/cdn/${state.version}/img/champion/${champion.image.full}`;
}

function recommendationPortrait(champion) {
  if (state.version !== "fallback" && champion.imageUrl) return champion.imageUrl;
  if (state.version !== "fallback" && champion.image?.full) return championSquare(champion);
  return LOCAL_ASSETS.championFallbacks[champion.id] || championPortraitSvg(champion);
}

function championSplash(champion) {
  if (champion.splashUrl) return champion.splashUrl;
  return `${DDRAGON_BASE}/cdn/img/champion/splash/${champion.id}_0.jpg`;
}

function itemImage(itemId) {
  if (state.items[itemId]?.imageUrl) return state.items[itemId].imageUrl;
  if (/^\d+$/.test(String(itemId))) return `assets/items/${itemId}.png`;
  return `${DDRAGON_BASE}/cdn/${state.version}/img/item/${itemId}.png`;
}

function cdragonAsset(assetPath) {
  if (!assetPath) return "";
  let normalized = assetPath.replace(/^\/lol-game-data\/assets/i, "");
  if (normalized.startsWith("/ASSETS")) normalized = `/assets${normalized.slice("/ASSETS".length)}`;
  if (/^\/(characters|items|spells)/i.test(normalized)) normalized = `/assets${normalized}`;
  return `${CDRAGON_ASSET_BASE}${normalized.toLowerCase()}`;
}

function parseRiotId(input) {
  const value = input.trim();
  if (!value) return parseRiotId(DEFAULT_RIOT_ID);
  const [gameName, tagLine = "KR1"] = value.split("#");
  return { gameName: gameName.trim(), tagLine: tagLine.trim() || "KR1", label: `${gameName.trim()}#${tagLine.trim() || "KR1"}` };
}

function routeForPlatform(platform) {
  if (["kr", "jp1"].includes(platform)) return "asia";
  if (["euw1"].includes(platform)) return "europe";
  return "americas";
}

function setView(view) {
  document.querySelectorAll(".stage").forEach((stage) => stage.classList.toggle("is-active", stage.id === `view-${view}`));
  document.querySelectorAll("[data-target]").forEach((button) => button.classList.toggle("is-active", button.dataset.target === view || (view === "detail" && button.dataset.target === "recommend")));
}

function updateStageScale() {
  const horizontal = (window.innerWidth - 16) / 1920;
  const vertical = (window.innerHeight - 16) / 1080;
  const scale = Math.min(horizontal, vertical, 1);
  const stageLeft = Math.max((window.innerWidth - 1920 * scale) / 2, 8);
  const stageTop = Math.max((window.innerHeight - 1080 * scale) / 2, 8);
  document.documentElement.style.setProperty("--stage-scale", String(scale));
  document.documentElement.style.setProperty("--stage-left", `${stageLeft}px`);
  document.documentElement.style.setProperty("--stage-top", `${stageTop}px`);
}

function setStatus(message, isError = false) {
  const status = $("#search-status");
  status.textContent = message;
  status.classList.toggle("is-error", isError);
}

async function fetchJson(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      const error = new Error(payload?.error || `${response.status} ${response.statusText}`);
      error.status = response.status;
      error.code = payload?.code || "HTTP_ERROR";
      error.payload = payload;
      throw error;
    }
    return payload;
  } finally {
    window.clearTimeout(timer);
  }
}

async function loadDataDragon() {
  const versions = await fetchJson(`${DDRAGON_BASE}/api/versions.json`, 5000);
  state.version = versions[0];
  const [champions, items, runes] = await Promise.all([
    fetchJson(`${DDRAGON_BASE}/cdn/${state.version}/data/ko_KR/champion.json`),
    fetchJson(`${DDRAGON_BASE}/cdn/${state.version}/data/ko_KR/item.json`),
    fetchJson(`${DDRAGON_BASE}/cdn/${state.version}/data/en_US/runesReforged.json`)
  ]);
  state.champions = Object.values(champions.data);
  state.items = items.data;
  setRuneData(runes);
  state.dataSource = "ddragon";
}

function roleToTag(role) {
  const map = {
    assassin: "Assassin",
    mage: "Mage",
    marksman: "Marksman",
    support: "Support",
    tank: "Tank",
    fighter: "Fighter"
  };
  return map[role] || "Fighter";
}

function normalizeRuneName(value = "") {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function runeAssetUrl(name) {
  return `assets/runes/${normalizeRuneName(name)}.png`;
}

function runeStyleAssetUrl(name) {
  return `assets/runes/styles/${normalizeRuneName(name)}.png`;
}

function runeIconUrl(iconPath) {
  if (!iconPath) return "";
  return `${DDRAGON_BASE}/cdn/img/${iconPath}`;
}

function setRuneData(styles = []) {
  state.runeStyles = styles.map((style) => ({
    id: style.id,
    key: style.key,
    name: style.name,
    iconUrl: runeStyleAssetUrl(style.name),
    fallbackIconUrl: runeIconUrl(style.icon),
    slots: style.slots.map((slot) => ({
      runes: slot.runes.map((rune) => ({
        id: rune.id,
        key: rune.key,
        name: rune.name,
        shortDesc: rune.shortDesc || "",
        iconUrl: runeAssetUrl(rune.name),
        fallbackIconUrl: runeIconUrl(rune.icon)
      }))
    }))
  }));
  state.runeByName = new Map();
  state.runeStyles.forEach((style) => {
    state.runeByName.set(normalizeRuneName(style.name), style);
    state.runeByName.set(normalizeRuneName(style.key), style);
    style.slots.forEach((slot) => {
      slot.runes.forEach((rune) => {
        state.runeByName.set(normalizeRuneName(rune.name), rune);
        state.runeByName.set(normalizeRuneName(rune.key), rune);
      });
    });
  });
  const axiom = state.runeByName.get(normalizeRuneName("Axiom Arcanist")) || state.runeByName.get(normalizeRuneName("Axiom Acanist"));
  if (axiom) {
    state.runeByName.set(normalizeRuneName("Axiom Arcanist"), axiom);
    state.runeByName.set(normalizeRuneName("Axiom Acanist"), axiom);
  }
}

function fallbackRuneStyles() {
  const createRune = (name, index) => ({ name, key: name, iconUrl: runeAssetUrl(name), fallbackIconUrl: FIGMA_ASSETS.runes[index % FIGMA_ASSETS.runes.length] });
  return [
    {
      name: "Precision",
      iconUrl: runeStyleAssetUrl("Precision"),
      slots: [
        { runes: ["Press the Attack", "Lethal Tempo", "Fleet Footwork", "Conqueror"].map(createRune) },
        { runes: ["Absorb Life", "Triumph", "Presence of Mind"].map(createRune) },
        { runes: ["Legend: Alacrity", "Legend: Haste", "Legend: Bloodline"].map(createRune) },
        { runes: ["Coup de Grace", "Cut Down", "Last Stand"].map(createRune) }
      ]
    },
    {
      name: "Domination",
      iconUrl: runeStyleAssetUrl("Domination"),
      slots: [
        { runes: ["Electrocute", "Dark Harvest", "Hail of Blades"].map(createRune) },
        { runes: ["Cheap Shot", "Taste of Blood", "Sudden Impact"].map(createRune) },
        { runes: ["Deep Ward", "Sixth Sense", "Grisly Mementos"].map(createRune) },
        { runes: ["Treasure Hunter", "Relentless Hunter", "Ultimate Hunter"].map(createRune) }
      ]
    },
    {
      name: "Sorcery",
      iconUrl: runeStyleAssetUrl("Sorcery"),
      slots: [
        { runes: ["Summon Aery", "Arcane Comet", "Phase Rush"].map(createRune) },
        { runes: ["Axiom Arcanist", "Manaflow Band", "Nimbus Cloak"].map(createRune) },
        { runes: ["Transcendence", "Celerity", "Absolute Focus"].map(createRune) },
        { runes: ["Scorch", "Waterwalking", "Gathering Storm"].map(createRune) }
      ]
    },
    {
      name: "Resolve",
      iconUrl: runeStyleAssetUrl("Resolve"),
      slots: [
        { runes: ["Grasp of the Undying", "Aftershock", "Guardian"].map(createRune) },
        { runes: ["Demolish", "Font of Life", "Shield Bash"].map(createRune) },
        { runes: ["Conditioning", "Second Wind", "Bone Plating"].map(createRune) },
        { runes: ["Overgrowth", "Revitalize", "Unflinching"].map(createRune) }
      ]
    },
    {
      name: "Inspiration",
      iconUrl: runeStyleAssetUrl("Inspiration"),
      slots: [
        { runes: ["Glacial Augment", "Unsealed Spellbook", "First Strike"].map(createRune) },
        { runes: ["Hextech Flashtraption", "Magical Footwear", "Cash Back"].map(createRune) },
        { runes: ["Triple Tonic", "Time Warp Tonic", "Biscuit Delivery"].map(createRune) },
        { runes: ["Cosmic Insight", "Approach Velocity", "Jack of All Trades"].map(createRune) }
      ]
    }
  ];
}

function runeStyles() {
  return state.runeStyles.length ? state.runeStyles : fallbackRuneStyles();
}

function findRuneStyle(name) {
  const normalized = normalizeRuneName(name);
  return runeStyles().find((style) => normalizeRuneName(style.name) === normalized || normalizeRuneName(style.key) === normalized) || null;
}

function findRuneInStyle(style, runeName) {
  const normalized = normalizeRuneName(runeName);
  return style.slots.flatMap((slot) => slot.runes).find((rune) => normalizeRuneName(rune.name) === normalized || normalizeRuneName(rune.key) === normalized) || null;
}

function selectedRuneList(style, names, taken = new Set()) {
  const selected = [];
  names.forEach((name) => {
    const rune = findRuneInStyle(style, name);
    if (!rune) return;
    const key = normalizeRuneName(rune.name);
    if (taken.has(key)) return;
    taken.add(key);
    selected.push(rune);
  });
  return selected;
}

async function loadCommunityDragon() {
  const versions = await fetchJson(`${DDRAGON_BASE}/api/versions.json`, 5000);
  const runeVersion = versions[0];
  const [summary, items, summonerSpells, runes] = await Promise.all([
    fetchJson(`${CDRAGON_DATA_BASE}/v1/champion-summary.json`, 8000),
    fetchJson(`${CDRAGON_DATA_BASE}/v1/items.json`, 8000),
    fetchJson(`${CDRAGON_DATA_BASE}/v1/summoner-spells.json`, 8000),
    fetchJson(`${DDRAGON_BASE}/cdn/${runeVersion}/data/en_US/runesReforged.json`, 8000)
  ]);
  state.version = "community";
  state.runeVersion = runeVersion;
  state.dataSource = "community";
  state.champions = summary
    .filter((champion) => champion.id > 0)
    .map((champion) => ({
      id: champion.alias,
      key: String(champion.id),
      name: champion.name,
      title: champion.description,
      tags: (champion.roles?.length ? champion.roles : ["fighter"]).map(roleToTag),
      imageUrl: cdragonAsset(champion.squarePortraitPath),
      spells: []
    }));
  state.items = Object.fromEntries(
    items
      .filter((item) => item.id && item.iconPath && item.inStore !== false)
      .map((item) => [
        String(item.id),
        {
          tags: item.categories || [],
          maps: { "11": true },
          imageUrl: cdragonAsset(item.iconPath),
          name: item.name
        }
      ])
  );
  state.summonerSpells = Object.fromEntries(
    summonerSpells
      .filter((spell) => spell.id && spell.iconPath)
      .map((spell) => [String(spell.id), { name: spell.name, imageUrl: cdragonAsset(spell.iconPath) }])
  );
  setRuneData(runes);
}

function normalizeChampionDetail(champion, detail) {
  const merged = { ...champion, ...(detail || {}), id: champion.id };
  return {
    ...merged,
    id: champion.id,
    name: championDisplayName(merged),
    title: detail?.title || champion.title || "",
    tags: detail?.tags || champion.tags || [],
    image: detail?.image || champion.image,
    tier: champion.tier,
    winRate: champion.winRate
  };
}

async function getChampionDetail(champion) {
  if (state.championDetails.has(champion.id)) return state.championDetails.get(champion.id);
  if (state.version === "fallback") {
    state.championDetails.set(champion.id, champion);
    return champion;
  }

  try {
    if (state.dataSource === "community") {
      const payload = await fetchJson(`${CDRAGON_DATA_BASE}/v1/champions/${champion.key}.json`, 8000);
      const detail = normalizeChampionDetail(champion, {
        name: payload.name,
        title: payload.title,
        blurb: payload.shortBio,
        tags: (payload.roles?.length ? payload.roles : champion.tags).map((role) => typeof role === "string" ? roleToTag(role) : role),
        imageUrl: cdragonAsset(payload.squarePortraitPath),
        splashUrl: cdragonAsset(payload.skins?.[0]?.splashPath),
        spells: payload.spells.map((spell) => ({
          name: spell.name,
          description: spell.description,
          imageUrl: cdragonAsset(spell.abilityIconPath)
        })),
        passive: payload.passive
      });
      state.championDetails.set(champion.id, detail);
      return detail;
    }
    const payload = await fetchJson(`${DDRAGON_BASE}/cdn/${state.version}/data/ko_KR/champion/${champion.id}.json`, 5000);
    const detail = normalizeChampionDetail(champion, payload.data[champion.id]);
    state.championDetails.set(champion.id, detail);
    return detail;
  } catch {
    const fallbackSpells = fallbackChampionSkills(champion);
    const detail = normalizeChampionDetail(champion, {
      blurb: champion.title || champion.name,
      spells: fallbackSpells,
      passive: { name: "湲곕낯 吏???④낵", imageUrl: svgData("P", "#8e57ca", "#29272a") }
    });
    state.championDetails.set(champion.id, detail);
    return detail;
  }
}

function loadFallbackData() {
  state.version = "fallback";
  state.dataSource = "fallback";
  state.champions = fallbackChampionData();
  state.items = fallbackItemData();
}

async function fetchSummoner(riotId, platform) {
  if (!API_ENABLED) throw new Error("Riot proxy disabled");
  const status = await fetchJson(`${API_BASE}/api/status`, 1200);
  if (!status.hasRiotApiKey) {
    const error = new Error("RIOT_API_KEY is not set");
    error.code = "NO_RIOT_KEY";
    error.status = 503;
    throw error;
  }
  const parsed = parseRiotId(riotId);
  const routing = routeForPlatform(platform);
  const url = `${API_BASE}/api/summoner?gameName=${encodeURIComponent(parsed.gameName)}&tagLine=${encodeURIComponent(parsed.tagLine)}&platform=${encodeURIComponent(platform)}&routing=${encodeURIComponent(routing)}`;
  const data = await fetchJson(url);
  return { ...data, riotId: parsed.label, platform };
}

function fallbackSummoner(riotId, platform) {
  const parsed = parseRiotId(riotId);
  const seed = stableHash(`${parsed.label}:${platform}`);
  const tiers = ["Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond"];
  const ranks = ["IV", "III", "II", "I"];
  const champions = ["Zed", "Leblanc", "Kaisa", "Vayne", "Volibear", "Ahri", "Jinx", "LeeSin", "Lux", "Blitzcrank"];
  const lanes = ["TOP", "JUNGLE", "MID", "ADC", "SUP"];
  const recentChampionNames = champions
    .map((name) => ({ name, score: stableHash(`${seed}:${name}`) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((item) => item.name);
  const recentLanes = lanes
    .map((lane) => ({ lane, score: stableHash(`${seed}:${lane}`) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.lane);
  return {
    riotId: parsed.label,
    platform,
    profileIconId: seed % 2 ? 29 : 588,
    level: 30 + (seed % 471),
    ranked: {
      tier: tiers[seed % tiers.length],
      rank: ranks[(seed >>> 3) % ranks.length],
      leaguePoints: seed % 100,
      wins: 24 + (seed % 76),
      losses: 18 + ((seed >>> 5) % 70)
    },
    recentChampionNames,
    recentLanes,
    source: "fallback"
  };
}

function accountSeed() {
  return stableHash(`${state.summoner?.riotId || state.lastRiotId}:${state.summoner?.platform || "kr"}`);
}

function championPreset(champion) {
  return CHAMPION_PRESETS[champion.id] || {};
}

function championRunePreset(champion) {
  return championPreset(champion).rune || CHAMPION_RUNE_PRESETS[champion.id] || RUNE_PRESETS[primaryRole(champion)] || RUNE_PRESETS.Fighter;
}

function championInfoText(champion) {
  const lane = LANE_META[laneForChampion(champion)]?.label || "추천";
  const role = ROLE_LABELS[primaryRole(champion)] || primaryRole(champion);
  const rune = championRunePreset(champion);
  const keystone = rune.primary[0] || "추천 룬";
  const winRate = champion.winRate ? ` · 예상 승률 ${champion.winRate}%` : "";
  const difficulty = champion.info?.difficulty ? ` · 난이도 ${champion.info.difficulty}/10` : "";
  const skillPriority = skillOrderFor(champion).split(" ").filter((key) => key !== "R").slice(0, 3).join(" > ");
  return `${lane} ${role} · 핵심 룬 ${keystone} · 스킬 ${skillPriority}${difficulty}${winRate}`;
}

function laneForChampion(champion) {
  const preset = championPreset(champion);
  if (preset.lane) return preset.lane;
  return (ROLE_META[champion.tags[0]] || ROLE_META[champion.tags[1]] || { lane: "MID" }).lane;
}

function scoreChampion(champion, index, recentNames, recentLanes) {
  const recentBoost = recentNames.includes(champion.id) ? 80 : 0;
  const laneBoost = recentLanes.includes(laneForChampion(champion)) ? 48 : 0;
  const tagBoost = champion.tags.some((tag) => ["Assassin", "Mage", "Marksman"].includes(tag)) ? 24 : 8;
  return recentBoost + laneBoost + tagBoost + Math.max(0, 20 - index);
}

function buildRecommendations() {
  const recentNames = state.summoner?.recentChampionNames || [];
  const recentLanes = state.summoner?.recentLanes || [];
  const seed = accountSeed();
  state.recommendations = state.champions
    .map((champion, index) => ({
      champion,
      score: scoreChampion(champion, index, recentNames, recentLanes) + (stableHash(`${seed}:${champion.id}`) % 100)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ champion }, index) => ({
      ...champion,
      tier: tierForChampion(champion, index),
      winRate: 48 + (stableHash(`${seed}:${champion.id}:win`) % 17)
    }));
  state.carousel.recommended = 0;
  state.carousel.most = 0;
}

function tierForChampion(champion, index) {
  const preset = championPreset(champion);
  const base = preset.tierBase || (primaryRole(champion) === "Support" ? 3 : 2);
  const tier = Math.max(1, Math.min(5, base));
  return `${tier}티어`;
}

function profileIconUrl(profileIconId) {
  if (state.version === "fallback") return svgData("ID", "#8e57ca", "#29272a");
  if (state.dataSource === "community") return `${CDRAGON_ASSET_BASE}/v1/profile-icons/${profileIconId || 29}.jpg`;
  return `${DDRAGON_BASE}/cdn/${state.version}/img/profileicon/${profileIconId || 29}.png`;
}

function summonerSpellIconUrls(champion) {
  const spellIds = championPreset(champion).spells || ["4", "14"];
  return spellIds.map((spellId) => state.summonerSpells[spellId]?.imageUrl || LOCAL_ASSETS.spellIcons[spellId] || LOCAL_ASSETS.spells[0]);
}

function renderProfile() {
  const summoner = state.summoner || fallbackSummoner(DEFAULT_RIOT_ID, "kr");
  $("#profile-avatar").src = profileIconUrl(summoner.profileIconId);
  $("#profile-region").textContent = `${summoner.platform.toUpperCase()} ${summoner.level || 1}`;
  $("#profile-name").textContent = summoner.riotId.split("#")[0];
  const ranked = summoner.ranked;
  $("#profile-tier").textContent = ranked ? `${ranked.tier} ${ranked.rank}` : "Unranked";
  $("#profile-lp").textContent = ranked ? `${ranked.leaguePoints}LP` : "0LP";
  $("#recommend-input").value = summoner.riotId;
  $("#detail-input").value = summoner.riotId;
}

function championToken(champion) {
  const token = createElement("button", "champion-token");
  const displayName = championDisplayName(champion);
  token.type = "button";
  token.dataset.championId = champion.id;
  token.addEventListener("click", () => openChampionDetail(champion.id));
  const img = createElement("img");
  img.src = recommendationPortrait(champion);
  img.alt = displayName;
  const label = createElement("span", "", champion.tier || "추천");
  token.append(img, label);
  return token;
}

function carouselSlice(items, page, offset = 0) {
  const pageCount = 3;
  const pageSize = 4;
  const step = Math.max(1, Math.ceil(Math.max(0, items.length - pageSize) / (pageCount - 1)));
  const start = Math.min(offset + page * step, Math.max(0, items.length - pageSize));
  return items.slice(start, start + pageSize);
}

function renderDots(target, carouselName) {
  target.replaceChildren(...[0, 1, 2].map((index) => {
    const dot = createElement("span", state.carousel[carouselName] === index ? "is-active" : "");
    dot.setAttribute("aria-hidden", "true");
    return dot;
  }));
}

function clearCarouselMotion(strip) {
  strip.classList.remove("is-exiting-next", "is-exiting-prev", "is-entering-next", "is-entering-prev");
  strip.dataset.animating = "";
}

function renderCarousel(carouselName, direction = 0) {
  const isMost = carouselName === "most";
  const strip = $(isMost ? "#most-strip" : "#recommended-strip");
  const dots = $(isMost ? "#most-dots" : "#recommended-dots");
  const offset = isMost ? 1 : 0;
  clearCarouselMotion(strip);
  strip.replaceChildren(...carouselSlice(state.recommendations, state.carousel[carouselName], offset).map(championToken));
  if (direction) {
    strip.classList.add(direction > 0 ? "is-entering-next" : "is-entering-prev");
    strip.dataset.animating = "true";
    window.setTimeout(() => clearCarouselMotion(strip), 280);
  }
  renderDots(dots, carouselName);
}

function moveCarousel(carouselName, direction) {
  const isMost = carouselName === "most";
  const strip = $(isMost ? "#most-strip" : "#recommended-strip");
  if (strip.dataset.animating === "true") return;
  strip.dataset.animating = "true";
  strip.classList.add(direction > 0 ? "is-exiting-next" : "is-exiting-prev");
  window.setTimeout(() => {
    state.carousel[carouselName] = (state.carousel[carouselName] + direction + 3) % 3;
    renderCarousel(carouselName, direction);
  }, 160);
}

function renderStrips() {
  renderCarousel("recommended");
  renderCarousel("most");
}

function renderLaneAnalysis() {
  const target = $("#lane-analysis");
  const grouped = new Map();
  state.recommendations.slice(0, 6).forEach((champion) => {
    const lane = laneForChampion(champion);
    const primary = { lane, label: LANE_META[lane]?.label || "추천" };
    if (!grouped.has(lane)) grouped.set(lane, { ...primary, champions: [] });
    grouped.get(lane).champions.push(champion);
  });
  const rows = [...grouped.values()].slice(0, 2);
  target.replaceChildren(...rows.map((row, index) => {
    const laneRow = createElement("div", "lane-row");
    const label = createElement("div", "lane-label");
    label.innerHTML = `<img class="lane-icon" src="${laneIconUrl(row.lane)}" alt="${row.label} 라인" /><strong>${row.label}</strong><span>${index === 0 ? "56%" : "32%"}</span>`;
    const strip = createElement("div", "small-strip");
    row.champions.concat(state.recommendations).slice(0, 5).forEach((champion) => {
      const img = createElement("img", "icon");
      img.src = recommendationPortrait(champion);
      img.alt = championDisplayName(champion);
      strip.append(img);
    });
    laneRow.append(label, strip);
    return laneRow;
  }));
}

function renderChampionCards() {
  const target = $("#champion-cards");
  target.replaceChildren(...state.recommendations.slice(0, 4).map((champion) => {
    const card = createElement("button", "champion-card");
    const displayName = championDisplayName(champion);
    card.type = "button";
    card.dataset.championId = champion.id;
    card.addEventListener("click", () => openChampionDetail(champion.id));
    card.innerHTML = `
      <img src="${recommendationPortrait(champion)}" alt="${displayName}" />
      <h3>${displayName}</h3>
      <p class="tier">${champion.tier}</p>
      <div class="win-row"><span>승률</span><span>${champion.winRate}%</span></div>
      <div class="progress"><span style="width: ${champion.winRate}%"></span></div>
    `;
    return card;
  }));
}

function renderRecommendations() {
  renderProfile();
  renderStrips();
  renderLaneAnalysis();
  renderChampionCards();
}

function getItemIds(limit, tags = []) {
  return Object.entries(state.items)
    .filter(([, item]) => item.maps?.["11"] && (!tags.length || tags.some((tag) => item.tags?.includes(tag))))
    .slice(0, limit)
    .map(([id]) => id);
}

function uniqueIds(ids) {
  return [...new Set(ids.filter((id) => id && (state.items[id] || /^\d+$/.test(String(id)))))];
}

function primaryRole(champion) {
  const preset = championPreset(champion);
  if (preset.role) return preset.role;
  return champion.tags.find((tag) => BUILD_PRESETS[tag]) || "Fighter";
}

function fillItemIds(preferredIds, tags, limit) {
  const preferred = uniqueIds(preferredIds);
  const fallback = getItemIds(limit + 4, tags).filter((id) => !preferred.includes(id));
  return preferred.concat(fallback).slice(0, limit);
}

function rotateItemIds(ids, seed, keepFirst = 0) {
  if (ids.length <= keepFirst + 1) return ids;
  const head = ids.slice(0, keepFirst);
  const tail = ids.slice(keepFirst);
  const offset = seed % tail.length;
  return head.concat(tail.slice(offset), tail.slice(0, offset));
}

function recommendedBuild(champion) {
  const rolePreset = BUILD_PRESETS[primaryRole(champion)] || BUILD_PRESETS.Fighter;
  const preset = { ...rolePreset, ...(championPreset(champion).build || {}) };
  const seed = stableHash(`${accountSeed()}:${champion.id}:items`);
  const starter = fillItemIds(preset.starter, preset.tags, 2);
  const recommended = rotateItemIds(fillItemIds(preset.recommended, preset.tags, 3), seed, 1);
  const core = rotateItemIds(fillItemIds(preset.core, preset.tags, 6), seed >>> 3, 2);
  const boots = rotateItemIds(fillItemIds(preset.boots, ["Boots"], 3), seed >>> 6, 0);
  return { starter, recommended, core, boots };
}

function skillOrderFor(champion) {
  const preset = championPreset(champion);
  if (preset.skillOrder) return preset.skillOrder;
  const role = primaryRole(champion);
  if (role === "Mage") return "Q W E Q Q R Q W Q W R W W E E";
  if (role === "Marksman") return "Q E W Q Q R Q E Q E R E E W W";
  if (role === "Support") return "Q W E Q Q R Q W Q W R W W E E";
  return "E W Q W W R W Q W Q R Q Q E E";
}

function renderIconRow(target, sources, className = "item-icon", fallbackSources = null) {
  const fallbacks = fallbackSources || (className.includes("item") ? LOCAL_ASSETS.items : LOCAL_ASSETS.skills);
  target.replaceChildren(...sources.map((src, index) => {
    const img = createElement("img", className);
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbacks[index % fallbacks.length];
    };
    img.src = src;
    img.alt = "";
    return img;
  }));
}

function applyImageFallbacks(target, fallbackSources) {
  target.querySelectorAll("img").forEach((img, index) => {
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackSources[index % fallbackSources.length];
    };
  });
}

function renderChampionDetail(champion) {
  state.selectedChampion = champion;
  const displayName = championDisplayName(champion);
  $("#detail-splash").onerror = () => {
    $("#detail-splash").onerror = null;
    $("#detail-splash").src = championSquare(champion) || svgData(displayName.slice(0, 1), "#8e57ca", "#29272a");
  };
  $("#detail-splash").src = championSplash(champion);
  $("#detail-splash").alt = `${displayName} 일러스트`;
  $("#detail-tier").textContent = champion.tier || "추천 챔피언";
  $("#detail-name").textContent = displayName;
  $("#detail-summary").textContent = "";
  $("#detail-summary").hidden = true;

  renderIconRow($("#spell-row"), summonerSpellIconUrls(champion), "skill-icon", LOCAL_ASSETS.spells);

  const skillIcons = $("#skill-icons");
  const spells = champion.spells?.length ? champion.spells : fallbackChampionSkills(champion);
  skillIcons.replaceChildren(...["Q", "W", "E", "R"].map((key, index) => {
    const wrap = createElement("div", "skill-wrap");
    const img = createElement("img", "skill-icon");
    const spell = spells[index];
    img.onerror = () => {
      img.onerror = null;
      img.src = svgData(key, ["#5e81ff", "#5effa9", "#ffc95e", "#8e57ca"][index], "#29272a");
    };
    img.src = spell?.imageUrl || spell?.image?.full && `${DDRAGON_BASE}/cdn/${state.version}/img/spell/${spell.image.full}` || LOCAL_ASSETS.skills[index % LOCAL_ASSETS.skills.length];
    img.alt = spell?.name || `${displayName} ${key}`;
    const badge = createElement("span", `skill-badge ${["blue", "green", "yellow", "purple"][index]}`, key);
    wrap.append(img, badge);
    return wrap;
  }));
  $("#skill-names").replaceChildren(...spells.map((spell, index) => createElement("span", "", spell?.name || `${displayName} ${["Q", "W", "E", "R"][index]}`)));
  $("#skill-order").textContent = skillOrderFor(champion);

  const build = recommendedBuild(champion);
  renderIconRow($("#start-items"), build.starter.map(itemImage));
  renderIconRow($("#recommend-items"), build.recommended.map(itemImage));
  renderIconRow($("#core-items"), build.core.map(itemImage));
  renderBuildList(build.core);
  renderBootsList(build.boots);
  renderRunes(champion);
  renderRoles(champion);
}

function renderBuildList(itemIds) {
  const target = $("#build-list");
  const seed = stableHash(`${accountSeed()}:${state.selectedChampion?.id || ""}:build-metrics`);
  const rows = [
    [`${62 + (seed % 18)}.${seed % 10}%`, `${24 + ((seed >>> 4) % 28)}.${(seed >>> 2) % 10}%`, `${35 + (seed % 70)} 게임`, itemIds.slice(0, 3)],
    [`${58 + ((seed >>> 5) % 20)}.${(seed >>> 3) % 10}%`, `${12 + ((seed >>> 7) % 22)}.${(seed >>> 4) % 10}%`, `${18 + ((seed >>> 6) % 58)} 게임`, itemIds.slice(1, 4)],
    [`${54 + ((seed >>> 9) % 24)}.${(seed >>> 5) % 10}%`, `${6 + ((seed >>> 11) % 14)}.${(seed >>> 6) % 10}%`, `${9 + ((seed >>> 10) % 42)} 게임`, itemIds.slice(2, 5)]
  ];
  target.replaceChildren(...rows.map(([win, pick, games, ids]) => {
    const row = createElement("div", "build-row");
    row.innerHTML = `
      <div class="icon-row">${ids.map((id) => `<img class="item-icon" src="${itemImage(id)}" alt="" />`).join("")}</div>
      <div class="metric-text"><span>승률 <strong>${win}</strong></span><span>픽률 <strong>${pick}</strong></span></div>
      <span class="games">${games}</span>
    `;
    return row;
  }));
  applyImageFallbacks(target, LOCAL_ASSETS.items);
}

function renderBootsList(itemIds) {
  const target = $("#boots-list");
  const seed = stableHash(`${accountSeed()}:${state.selectedChampion?.id || ""}:boots`);
  target.replaceChildren(...itemIds.map((id) => {
    const rowSeed = stableHash(`${seed}:${id}`);
    const row = createElement("div", "boots-row");
    row.innerHTML = `
      <img class="item-icon" src="${itemImage(id)}" alt="" />
      <div class="metric-text"><span>승률 <strong>${55 + (rowSeed % 23)}.${rowSeed % 10}%</strong></span></div>
      <span class="games">${80 + (rowSeed % 320)} 게임</span>
    `;
    return row;
  }));
  applyImageFallbacks(target, LOCAL_ASSETS.items);
}

function renderRoles(champion) {
  const target = $("#role-tabs");
  const roles = ["TOP", "JUNGLE", "MID", "ADC", "SUP"];
  const active = laneForChampion(champion);
  target.replaceChildren(...roles.map((role) => {
    const tab = createElement("span", `role-tab${role === active ? " selected" : ""}`);
    tab.innerHTML = `<img src="${laneIconUrl(role)}" alt="${LANE_META[role].label} 라인" /><span>${LANE_META[role].label}</span>`;
    return tab;
  }));
}

function renderRunes(champion) {
  const targetTabs = $("#rune-tabs");
  const targetGrid = $("#rune-grid");
  const targetSummary = $("#rune-summary");
  const preset = championRunePreset(champion);
  const styles = runeStyles();
  const primaryStyle = findRuneStyle(preset.primaryTree) || styles[0];
  const secondaryStyle = findRuneStyle(preset.secondaryTree) || styles.find((style) => style.name !== primaryStyle.name) || styles[1] || primaryStyle;
  const takenRunes = new Set();
  const selectedPrimary = selectedRuneList(primaryStyle, preset.primary, takenRunes).slice(0, 4);
  const selectedSecondary = selectedRuneList(secondaryStyle, preset.secondary, takenRunes).slice(0, 2);
  const primaryNames = new Set(selectedPrimary.map((rune) => normalizeRuneName(rune.name)));
  const secondaryNames = new Set(selectedSecondary.map((rune) => normalizeRuneName(rune.name)));

  targetSummary.replaceChildren();
  targetSummary.hidden = true;
  targetTabs.replaceChildren();
  targetTabs.hidden = true;

  const makeRuneNode = (rune, selected, index) => {
    const fallbackSrc = rune.fallbackIconUrl || FIGMA_ASSETS.runes[index % FIGMA_ASSETS.runes.length];
    const runeNode = createElement("span", `rune${selected ? " selected" : ""}`);
    runeNode.title = rune.name;
    runeNode.dataset.runeName = rune.name;
    runeNode.innerHTML = `<img src="${rune.iconUrl || fallbackSrc}" alt="${rune.name}" />`;
    const img = runeNode.querySelector("img");
    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackSrc;
    };
    return runeNode;
  };

  const makeRuneSection = (style, selectedNames, mode) => {
    const section = createElement("div", `rune-section ${mode}`);
    const rows = mode === "secondary" ? style.slots.slice(1) : style.slots;
    rows.forEach((slot, slotIndex) => {
      const row = createElement("div", "rune-choice-row");
      row.replaceChildren(...slot.runes.map((rune, runeIndex) => {
        const selected = selectedNames.has(normalizeRuneName(rune.name));
        return makeRuneNode(rune, selected, slotIndex * 4 + runeIndex);
      }));
      section.append(row);
    });
    return section;
  };

  const shardRows = [
    [
      { label: "Adaptive Force", selected: false },
      { label: "Attack Speed", selected: true },
      { label: "Ability Haste", selected: false }
    ],
    [
      { label: "Adaptive Force", selected: true },
      { label: "Move Speed", selected: false },
      { label: "Health Scaling", selected: false }
    ],
    [
      { label: "Health", selected: false },
      { label: "Health Scaling", selected: true },
      { label: "Tenacity", selected: false }
    ]
  ];
  const shardSection = createElement("div", "rune-section rune-shards");
  shardRows.forEach((rowItems) => {
    const row = createElement("div", "rune-choice-row shard-row");
    row.replaceChildren(...rowItems.map((item) => {
      const shard = createElement("span", `rune-shard${item.selected ? " selected" : ""}`);
      shard.title = item.label;
      shard.setAttribute("aria-label", item.label);
      return shard;
    }));
    shardSection.append(row);
  });

  targetGrid.replaceChildren(
    makeRuneSection(primaryStyle, primaryNames, "primary"),
    makeRuneSection(secondaryStyle, secondaryNames, "secondary"),
    shardSection
  );
}
async function openChampionDetail(championId) {
  const champion = state.recommendations.find((item) => item.id === championId) || state.champions.find((item) => item.id === championId);
  if (!champion) return;
  $("#detail-name").textContent = championDisplayName(champion);
  $("#detail-summary").textContent = "";
  $("#detail-summary").hidden = true;
  const detail = await getChampionDetail(champion);
  renderChampionDetail(detail);
  setView("detail");
}

async function handleSearch(event) {
  event.preventDefault();
  if (!state.dataReady) {
    setStatus("梨뷀뵾???곗씠?곕? 遺덈윭?ㅻ뒗 以묒엯?덈떎. ?좎떆 ???ㅼ떆 寃?됲빐二쇱꽭??", true);
    setView("search");
    return;
  }
  const form = event.currentTarget;
  const input = form.querySelector("input");
  const region = $("#region-select").value;
  const riotId = input.value || state.lastRiotId;
  state.lastRiotId = parseRiotId(riotId).label;
  $("#riot-id-input").value = state.lastRiotId;
  $("#recommend-input").value = state.lastRiotId;
  $("#detail-input").value = state.lastRiotId;
  setStatus("Riot ID瑜?議고쉶?섎뒗 以묒엯?덈떎...");

  try {
    state.summoner = await fetchSummoner(state.lastRiotId, region);
    setStatus("Riot API 데이터로 추천을 갱신했습니다.");
  } catch (error) {
    if (API_ENABLED && error.code === "NO_RIOT_KEY") {
      state.summoner = null;
      setStatus("Riot API ?ㅺ? ?놁뼱 ?ㅼ젣 怨꾩젙??寃利앺븷 ???놁뒿?덈떎. .env??RIOT_API_KEY瑜??ｊ퀬 ?ㅼ떆 ?ㅽ뻾?댁＜?몄슂.", true);
      setView("search");
      return;
    }
    if (API_ENABLED && (error.code === "ACCOUNT_NOT_FOUND" || error.status === 404)) {
      state.summoner = null;
      setStatus("존재하지 않는 Riot ID입니다. 게임이름#태그라인을 확인해주세요.", true);
      setView("search");
      return;
    }
    if (API_ENABLED && (error.code === "RIOT_KEY_INVALID" || error.status === 401 || error.status === 403)) {
      state.summoner = null;
      setStatus("Riot API ?ㅺ? 留뚮즺?섏뿀嫄곕굹 沅뚰븳???놁뒿?덈떎. ???ㅻ줈 援먯껜?댁＜?몄슂.", true);
      setView("search");
      return;
    }
    state.summoner = fallbackSummoner(state.lastRiotId, region);
    setStatus("로컬 파일 모드에서는 예시 전적 기반으로 추천을 표시합니다.", true);
  }

  buildRecommendations();
  renderRecommendations();
  renderChampionDetail(state.recommendations[0]);
  setView("recommend");
}

async function init() {
  updateStageScale();
  window.addEventListener("resize", updateStageScale);
  document.querySelectorAll("[data-target]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.target)));
  document.querySelectorAll("[data-carousel]").forEach((button) => {
    button.addEventListener("click", () => moveCarousel(button.dataset.carousel, Number(button.dataset.dir)));
  });
  $("#summoner-form").addEventListener("submit", handleSearch);
  $("#recommend-search").addEventListener("submit", handleSearch);
  $("#detail-search").addEventListener("submit", handleSearch);
  $("#riot-id-input").value = DEFAULT_RIOT_ID;
  $("#recommend-input").value = DEFAULT_RIOT_ID;
  $("#detail-input").value = DEFAULT_RIOT_ID;

  if (location.protocol === "file:" && new URLSearchParams(location.search).get("riot") !== "1") {
    loadFallbackData();
  } else {
    try {
      await loadDataDragon();
    } catch {
      try {
        await loadCommunityDragon();
      } catch {
        loadFallbackData();
      }
    }
  }
  state.dataReady = true;

  try {
    state.summoner = fallbackSummoner(DEFAULT_RIOT_ID, "kr");
    buildRecommendations();
    renderRecommendations();
    renderChampionDetail(state.recommendations[0]);
    setStatus(state.dataSource === "fallback" ? "Data Dragon ?곌껐???쒗븳?섏뼱 ?덉떆 ?먯뀑?쇰줈 ?숈옉?⑸땲?? Riot ID瑜?寃?됲빐蹂댁꽭??" : `${state.dataSource === "community" ? "CommunityDragon" : "Data Dragon"} ?곗씠?곕? 遺덈윭?붿뒿?덈떎. Riot ID瑜?寃?됲빐蹂댁꽭??`);
  } catch (error) {
    setStatus("珥덇린 ?곗씠?곕? 援ъ꽦?섏? 紐삵뻽?듬땲??", true);
  }
}

init();



