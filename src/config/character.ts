import {
  BodyBuild,
  CharacterAppearance,
  HairStyle,
  HeadgearType,
  OutfitStyle,
} from '../types';

export const SKIN_SWATCHES = [
  { name: '白皙', hex: '#f8d7be' },
  { name: '自然', hex: '#f1c29b' },
  { name: '小麥', hex: '#d89e72' },
  { name: '古銅', hex: '#b07449' },
  { name: '深古銅', hex: '#7a4b2a' },
];

export const HAIR_STYLES: { id: HairStyle; name: string }[] = [
  { id: 'spiky', name: '日系刺蝟' },
  { id: 'bob', name: '俐落短髮' },
  { id: 'ponytail', name: '帥氣馬尾' },
  { id: 'mohawk', name: '龐克雞冠' },
  { id: 'afro', name: '復古爆炸' },
  { id: 'cap', name: '反戴潮帽' },
];

export const HAIR_COLORS = [
  { name: '烏黑', hex: '#161922' },
  { name: '栗棕', hex: '#5c3a21' },
  { name: '耀金', hex: '#e6b84c' },
  { name: '銀白', hex: '#d8e0eb' },
  { name: '櫻紅', hex: '#c82838' },
  { name: '電藍', hex: '#1d78d8' },
];

export const HEADGEAR_OPTIONS: { id: HeadgearType; name: string }[] = [
  { id: 'sunglasses', name: '🕶️ 黑幫墨鏡' },
  { id: 'headband', name: '🥋 格鬥頭帶' },
  { id: 'helmet', name: '⛑️ 復古安全帽' },
  { id: 'headphones', name: '🎧 潮牌耳機' },
  { id: 'none', name: '無配飾' },
];

export const OUTFIT_STYLES: { id: OutfitStyle; name: string }[] = [
  { id: 'jacket', name: '機車皮衣' },
  { id: 'hoodie', name: '大學帽T' },
  { id: 'suit', name: '黑幫西裝' },
  { id: 'gi', name: '格鬥道服' },
  { id: 'tank', name: '沙崙背心' },
];

export const TOP_COLORS = [
  { name: '烈焰紅', hex: '#c92a22' },
  { name: '曜石黑', hex: '#1e242d' },
  { name: '寶石藍', hex: '#1d4ed8' },
  { name: '軍裝綠', hex: '#385741' },
  { name: '落日橘', hex: '#ea580c' },
  { name: '象牙白', hex: '#edf0f5' },
  { name: '暗夜紫', hex: '#6d28d9' },
  { name: '黃金黃', hex: '#d99b1e' },
];

export const PANTS_COLORS = [
  { name: '丹寧藍', hex: '#243b5e' },
  { name: '暗黑褲', hex: '#1b1f27' },
  { name: '卡其褲', hex: '#9e8b6b' },
  { name: '軍綠褲', hex: '#384a39' },
  { name: '炭灰褲', hex: '#434a54' },
  { name: '酒紅褲', hex: '#6b1d28' },
];

export const BODY_BUILDS: { id: BodyBuild; name: string }[] = [
  { id: 'slim', name: '精瘦敏捷' },
  { id: 'normal', name: '標準體格' },
  { id: 'heavy', name: '壯碩硬漢' },
];

export interface CharacterPreset {
  name: string;
  tag: string;
  appearance: CharacterAppearance;
}

export const CHARACTER_PRESETS: CharacterPreset[] = [
  {
    name: '淡江街頭騎士',
    tag: '招牌皮衣＋墨鏡',
    appearance: {
      skin: '#f1c29b',
      hairStyle: 'spiky',
      hairColor: '#161922',
      headgear: 'sunglasses',
      headgearColor: '#ef4444',
      outfit: 'jacket',
      topColor: '#c92a22',
      pantsColor: '#1b1f27',
      build: 'normal',
    },
  },
  {
    name: '淡水老街老大',
    tag: 'GTA 黑幫西裝',
    appearance: {
      skin: '#d89e72',
      hairStyle: 'bob',
      hairColor: '#161922',
      headgear: 'sunglasses',
      headgearColor: '#f59e0b',
      outfit: 'suit',
      topColor: '#1e242d',
      pantsColor: '#1b1f27',
      build: 'heavy',
    },
  },
  {
    name: '快打旋風拳王',
    tag: '白道服＋紅頭帶',
    appearance: {
      skin: '#f1c29b',
      hairStyle: 'spiky',
      hairColor: '#5c3a21',
      headgear: 'headband',
      headgearColor: '#ef4444',
      outfit: 'gi',
      topColor: '#edf0f5',
      pantsColor: '#1b1f27',
      build: 'heavy',
    },
  },
  {
    name: '真理潮流大學生',
    tag: '帽T＋馬尾＋耳機',
    appearance: {
      skin: '#f8d7be',
      hairStyle: 'ponytail',
      hairColor: '#e6b84c',
      headgear: 'headphones',
      headgearColor: '#38bdf8',
      outfit: 'hoodie',
      topColor: '#1d4ed8',
      pantsColor: '#243b5e',
      build: 'slim',
    },
  },
  {
    name: '沙崙龐克飆仔',
    tag: '龐克頭＋橘背心',
    appearance: {
      skin: '#b07449',
      hairStyle: 'mohawk',
      hairColor: '#c82838',
      headgear: 'helmet',
      headgearColor: '#f59e0b',
      outfit: 'tank',
      topColor: '#ea580c',
      pantsColor: '#384a39',
      build: 'normal',
    },
  },
];

export const DEFAULT_APPEARANCE: CharacterAppearance = { ...CHARACTER_PRESETS[0].appearance };

export function encodeAppearance(a: CharacterAppearance): string {
  return [
    a.skin,
    a.hairStyle,
    a.hairColor,
    a.headgear,
    a.headgearColor,
    a.outfit,
    a.topColor,
    a.pantsColor,
    a.build,
  ].join('|');
}

export function decodeAppearance(raw?: string): CharacterAppearance {
  if (!raw) return { ...DEFAULT_APPEARANCE };
  const p = raw.split('|');
  if (p.length < 9) return { ...DEFAULT_APPEARANCE };
  return {
    skin: p[0] || DEFAULT_APPEARANCE.skin,
    hairStyle: (p[1] as HairStyle) || DEFAULT_APPEARANCE.hairStyle,
    hairColor: p[2] || DEFAULT_APPEARANCE.hairColor,
    headgear: (p[3] as HeadgearType) || DEFAULT_APPEARANCE.headgear,
    headgearColor: p[4] || DEFAULT_APPEARANCE.headgearColor,
    outfit: (p[5] as OutfitStyle) || DEFAULT_APPEARANCE.outfit,
    topColor: p[6] || DEFAULT_APPEARANCE.topColor,
    pantsColor: p[7] || DEFAULT_APPEARANCE.pantsColor,
    build: (p[8] as BodyBuild) || DEFAULT_APPEARANCE.build,
  };
}

export function loadSavedAppearance(): CharacterAppearance {
  try {
    const raw = localStorage.getItem('tamsui_gta_char_v1');
    if (raw) return decodeAppearance(raw);
  } catch {
    // ignore
  }
  return { ...DEFAULT_APPEARANCE };
}

export function saveAppearance(a: CharacterAppearance): void {
  try {
    localStorage.setItem('tamsui_gta_char_v1', encodeAppearance(a));
  } catch {
    // ignore
  }
}

export function randomizeAppearance(): CharacterAppearance {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  return {
    skin: pick(SKIN_SWATCHES).hex,
    hairStyle: pick(HAIR_STYLES).id,
    hairColor: pick(HAIR_COLORS).hex,
    headgear: pick(HEADGEAR_OPTIONS).id,
    headgearColor: pick(TOP_COLORS).hex,
    outfit: pick(OUTFIT_STYLES).id,
    topColor: pick(TOP_COLORS).hex,
    pantsColor: pick(PANTS_COLORS).hex,
    build: pick(BODY_BUILDS).id,
  };
}
