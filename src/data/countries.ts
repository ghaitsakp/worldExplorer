import { COUNTRIES_PART_1 } from './countriesPart1';
import { COUNTRIES_PART_2 } from './countriesPart2';
import { COUNTRIES_ASIA_NEW } from './countriesAsiaNew';
import { COUNTRIES_EUROPE_NEW } from './countriesEuropeNew';
import { COUNTRIES_AFRICA_NEW } from './countriesAfricaNew';
import { COUNTRIES_AMERICAS_OCEANIA_NEW } from './countriesAmericasOceaniaNew';
import { COUNTRIES_HIDDEN_GEMS } from './countriesHiddenGems';
import { CountryData, MusicThemeId } from '../types/game';

export const COUNTRIES: CountryData[] = [
  ...COUNTRIES_PART_1,
  ...COUNTRIES_PART_2,
  ...COUNTRIES_ASIA_NEW,
  ...COUNTRIES_EUROPE_NEW,
  ...COUNTRIES_AFRICA_NEW,
  ...COUNTRIES_AMERICAS_OCEANIA_NEW,
  ...COUNTRIES_HIDDEN_GEMS,
];

export function getCountryById(id: string): CountryData {
  return COUNTRIES.find((c) => c.id === id) || COUNTRIES[0];
}

const DEFAULT_MUSIC_BY_ID: Record<string, MusicThemeId> = {
  indonesia: 'gamelan',
  japan: 'east_asia',
  china: 'east_asia',
  egypt: 'middle_east',
  india: 'south_asia',
  uk: 'european_waltz',
  france: 'european_waltz',
  italy: 'mediterranean',
  greece: 'mediterranean',
  usa: 'western_upbeat',
};

export function getCountryMusicTheme(country: CountryData | undefined): MusicThemeId {
  if (!country) return 'adventure';
  return country.musicTheme || DEFAULT_MUSIC_BY_ID[country.id] || 'adventure';
}
