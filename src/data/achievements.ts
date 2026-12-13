import { AchievementDef, ExplorerAvatar, LevelInfo } from '../types/game';

export const EXPLORER_AVATARS: ExplorerAvatar[] = [
  {
    id: 'raka',
    name: 'Raka',
    title: 'Penjelajah Rimba',
    description: 'Berani, suka peta kuno, dan selalu membawa kompas emasnya!',
    primaryColor: '#55B9F5',
    accentColor: '#FF9D50',
    hatColor: '#F2B84B',
    skinTone: '#F4C29F',
    hairColor: '#3B281E',
    hairStyle: 'spiky',
  },
  {
    id: 'nadia',
    name: 'Nadia',
    title: 'Detektif Sejarah',
    description: 'Cerdas membaca prasasti dan gemar memecahkan teka-teki peradaban!',
    primaryColor: '#9A83F5',
    accentColor: '#FFD65A',
    hatColor: '#E89B48',
    skinTone: '#F8D2B4',
    hairColor: '#2A1D1A',
    hairStyle: 'ponytail',
  },
  {
    id: 'bima',
    name: 'Bima',
    title: 'Navigator Samudra',
    description: 'Hafal letak benua dan selalu siap terbang ke negara baru!',
    primaryColor: '#65D69A',
    accentColor: '#55B9F5',
    hatColor: '#F7C948',
    skinTone: '#DFAC86',
    hairColor: '#1E1B18',
    hairStyle: 'curly',
  },
  {
    id: 'sari',
    name: 'Sari',
    title: 'Penjelajah Budaya',
    description: 'Suka mencicipi kuliner tradisional dan belajar festival dunia!',
    primaryColor: '#FF9D50',
    accentColor: '#65D69A',
    hatColor: '#EAB308',
    skinTone: '#EAC09A',
    hairColor: '#36231B',
    hairStyle: 'bob',
  },
];

export const LEVEL_TABLE: LevelInfo[] = [
  { level: 1, title: 'Penjelajah Pemula', minXp: 0, nextXp: 100, badgeColor: '#55B9F5' },
  { level: 2, title: 'Penjelajah Muda', minXp: 100, nextXp: 250, badgeColor: '#65D69A' },
  { level: 3, title: 'Penjelajah Dunia', minXp: 250, nextXp: 450, badgeColor: '#FF9D50' },
  { level: 4, title: 'Detektif Sejarah', minXp: 450, nextXp: 700, badgeColor: '#9A83F5' },
  { level: 5, title: 'Master Penjelajah', minXp: 700, nextXp: 1000, badgeColor: '#FFD65A' },
];

export function getLevelInfo(xp: number): LevelInfo {
  for (let i = LEVEL_TABLE.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_TABLE[i].minXp) {
      return LEVEL_TABLE[i];
    }
  }
  return LEVEL_TABLE[0];
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_explorer',
    title: 'First Explorer',
    description: 'Mengunjungi negara pertamamu di peta dunia!',
    icon: 'compass',
    color: '#55B9F5',
    target: 1,
    category: 'exploration',
  },
  {
    id: 'flag_master',
    title: 'Flag Master',
    description: 'Mengenali 10 bendera negara dengan tepat!',
    icon: 'flag',
    color: '#FF9D50',
    target: 10,
    category: 'culture',
  },
  {
    id: 'history_detective',
    title: 'History Detective',
    description: 'Menyelesaikan 10 pertanyaan kuis sejarah dengan benar!',
    icon: 'scroll',
    color: '#9A83F5',
    target: 10,
    category: 'history',
  },
  {
    id: 'world_traveler',
    title: 'World Traveler',
    description: 'Mengunjungi dan mempelajari 10 negara di WORLD EXPLORER!',
    icon: 'globe',
    color: '#65D69A',
    target: 10,
    category: 'exploration',
  },
  {
    id: 'culture_expert',
    title: 'Culture Expert',
    description: 'Menyelesaikan 5 tantangan budaya & landmark dunia!',
    icon: 'award',
    color: '#FFD65A',
    target: 5,
    category: 'culture',
  },
  {
    id: 'time_keeper',
    title: 'Penjaga Linimasa',
    description: 'Menyelesaikan 3 tantangan urutan sejarah!',
    icon: 'clock',
    color: '#55B9F5',
    target: 3,
    category: 'history',
  },
];
