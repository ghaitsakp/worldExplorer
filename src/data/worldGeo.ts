import { geoNaturalEarth1, geoPath, geoGraticule10, GeoPermissibleObjects } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ContinentName } from '../types/game';

export interface GeoCountryMeta {
  isoId: string;
  lonLat: [number, number];
}

export type LandContinent = Exclude<ContinentName, 'Semua'>;

/**
 * Koordinat geografis akurat [longitude, latitude] & kode ISO 3166-1 numerik (world-atlas)
 * untuk 62 negara yang dapat dijelajahi di World Explorer.
 */
export const COUNTRY_GEO_META: Record<string, GeoCountryMeta> = {
  // Asia
  indonesia: { isoId: '360', lonLat: [113.9213, -2.5489] },
  japan: { isoId: '392', lonLat: [138.2529, 36.2048] },
  china: { isoId: '156', lonLat: [104.1954, 35.8617] },
  india: { isoId: '356', lonLat: [78.9629, 20.5937] },
  south_korea: { isoId: '410', lonLat: [127.7669, 35.9078] },
  thailand: { isoId: '764', lonLat: [100.9925, 15.87] },
  vietnam: { isoId: '704', lonLat: [108.2772, 14.0583] },
  malaysia: { isoId: '458', lonLat: [101.9758, 4.2105] },
  singapore: { isoId: '702', lonLat: [103.8198, 1.3521] }, // Pulau kecil: ditampilkan lewat pin koordinat presisi
  philippines: { isoId: '608', lonLat: [121.774, 12.8797] },
  saudi_arabia: { isoId: '682', lonLat: [45.0792, 23.8859] },
  turkey: { isoId: '792', lonLat: [35.2433, 38.9637] },
  uae: { isoId: '784', lonLat: [53.8478, 23.4241] },
  pakistan: { isoId: '586', lonLat: [69.3451, 30.3753] },
  nepal: { isoId: '524', lonLat: [84.124, 28.3949] },
  maldives: { isoId: '462', lonLat: [73.5093, 4.1755] }, // Kepulauan atol: ditampilkan lewat pin koordinat presisi
  bhutan: { isoId: '064', lonLat: [90.4336, 27.5142] },

  // Eropa
  uk: { isoId: '826', lonLat: [-2.2, 53.8] },
  france: { isoId: '250', lonLat: [2.2137, 46.2276] },
  italy: { isoId: '380', lonLat: [12.5674, 42.5] },
  greece: { isoId: '300', lonLat: [21.8243, 39.0742] },
  spain: { isoId: '724', lonLat: [-3.7492, 40.4637] },
  russia: { isoId: '643', lonLat: [37.6173, 55.7558] }, // Moskow sebagai titik awal Eropa-Asia Rusia
  germany: { isoId: '276', lonLat: [10.4515, 51.1657] },
  netherlands: { isoId: '528', lonLat: [5.2913, 52.1326] },
  portugal: { isoId: '620', lonLat: [-8.2245, 39.3999] },
  switzerland: { isoId: '756', lonLat: [8.2275, 46.8182] },
  sweden: { isoId: '752', lonLat: [16.5, 61.5] },
  norway: { isoId: '578', lonLat: [8.5, 61.0] },
  poland: { isoId: '616', lonLat: [19.1451, 51.9194] },
  ireland: { isoId: '372', lonLat: [-8.2439, 53.4129] },
  iceland: { isoId: '352', lonLat: [-19.0208, 64.9631] },

  // Afrika
  egypt: { isoId: '818', lonLat: [30.8025, 26.8206] },
  morocco: { isoId: '504', lonLat: [-7.0926, 31.7917] },
  kenya: { isoId: '404', lonLat: [37.9062, 0.0236] },
  south_africa: { isoId: '710', lonLat: [24.9916, -29.0] },
  nigeria: { isoId: '566', lonLat: [8.6753, 9.082] },
  ethiopia: { isoId: '231', lonLat: [40.4897, 9.145] },
  tanzania: { isoId: '834', lonLat: [34.8888, -6.369] },
  ghana: { isoId: '288', lonLat: [-1.0232, 7.9465] },
  seychelles: { isoId: '690', lonLat: [55.4513, -4.6191] }, // Kepulauan granit: ditampilkan lewat pin koordinat presisi
  madagascar: { isoId: '450', lonLat: [46.8691, -18.7669] },

  // Amerika Utara & Tengah
  usa: { isoId: '840', lonLat: [-98.5795, 39.8283] },
  canada: { isoId: '124', lonLat: [-106.3468, 56.1304] },
  mexico: { isoId: '484', lonLat: [-102.5528, 23.6345] },
  cuba: { isoId: '192', lonLat: [-77.7812, 21.5218] },
  costa_rica: { isoId: '188', lonLat: [-83.7534, 9.7489] },
  bahamas: { isoId: '044', lonLat: [-77.3963, 25.0343] },

  // Amerika Selatan
  brazil: { isoId: '076', lonLat: [-51.9253, -14.235] },
  argentina: { isoId: '032', lonLat: [-63.6167, -38.4161] },
  peru: { isoId: '604', lonLat: [-75.0152, -9.19] },
  chile: { isoId: '152', lonLat: [-70.6693, -33.4489] },
  colombia: { isoId: '170', lonLat: [-74.2973, 4.5709] },

  // Australia & Oseania
  australia: { isoId: '036', lonLat: [133.7751, -25.2744] },
  new_zealand: { isoId: '554', lonLat: [172.8859, -41.5] },
  fiji: { isoId: '242', lonLat: [178.065, -17.7134] },
  marshall_islands: { isoId: '584', lonLat: [171.1845, 7.1315] }, // Atol Pasifik: ditampilkan lewat pin koordinat presisi
  nauru: { isoId: '520', lonLat: [166.9315, -0.5228] }, // Pulau karang tunggal: ditampilkan lewat pin koordinat presisi
  palau: { isoId: '585', lonLat: [134.5825, 7.515] }, // Kepulauan Palau: ditampilkan lewat pin koordinat presisi
  tuvalu: { isoId: '798', lonLat: [179.194, -8.5211] }, // Kepulauan atol: ditampilkan lewat pin koordinat presisi
  kiribati: { isoId: '296', lonLat: [172.979, 1.4518] }, // Kepulauan atol: ditampilkan lewat pin koordinat presisi
  vanuatu: { isoId: '548', lonLat: [166.9592, -15.3767] },
};

export const ISO_TO_PLAYABLE_COUNTRY_ID: Record<string, string> = Object.fromEntries(
  Object.entries(COUNTRY_GEO_META).map(([countryId, meta]) => [meta.isoId, countryId])
);

const ISO_TO_CONTINENT: Record<string, LandContinent> = {
  // Asia
  '004': 'Asia', '031': 'Asia', '050': 'Asia', '051': 'Asia', '064': 'Asia',
  '096': 'Asia', '104': 'Asia', '116': 'Asia', '144': 'Asia', '156': 'Asia',
  '158': 'Asia', '196': 'Asia', '268': 'Asia', '275': 'Asia', '356': 'Asia',
  '360': 'Asia', '364': 'Asia', '368': 'Asia', '376': 'Asia', '392': 'Asia',
  '398': 'Asia', '400': 'Asia', '408': 'Asia', '410': 'Asia', '414': 'Asia',
  '417': 'Asia', '418': 'Asia', '422': 'Asia', '458': 'Asia', '496': 'Asia',
  '512': 'Asia', '524': 'Asia', '586': 'Asia', '608': 'Asia', '626': 'Asia',
  '634': 'Asia', '682': 'Asia', '702': 'Asia', '704': 'Asia', '760': 'Asia',
  '762': 'Asia', '764': 'Asia', '784': 'Asia', '792': 'Asia', '795': 'Asia',
  '860': 'Asia', '887': 'Asia',

  // Eropa
  '008': 'Eropa', '040': 'Eropa', '056': 'Eropa', '070': 'Eropa', '100': 'Eropa',
  '112': 'Eropa', '191': 'Eropa', '203': 'Eropa', '208': 'Eropa', '233': 'Eropa',
  '246': 'Eropa', '250': 'Eropa', '276': 'Eropa', '300': 'Eropa', '348': 'Eropa',
  '352': 'Eropa', '372': 'Eropa', '380': 'Eropa', '428': 'Eropa', '440': 'Eropa',
  '442': 'Eropa', '498': 'Eropa', '499': 'Eropa', '528': 'Eropa', '578': 'Eropa',
  '616': 'Eropa', '620': 'Eropa', '642': 'Eropa', '643': 'Eropa', '688': 'Eropa',
  '703': 'Eropa', '705': 'Eropa', '724': 'Eropa', '752': 'Eropa', '756': 'Eropa',
  '804': 'Eropa', '807': 'Eropa', '826': 'Eropa',

  // Afrika
  '012': 'Afrika', '024': 'Afrika', '072': 'Afrika', '108': 'Afrika', '120': 'Afrika',
  '140': 'Afrika', '148': 'Afrika', '178': 'Afrika', '180': 'Afrika', '204': 'Afrika',
  '226': 'Afrika', '231': 'Afrika', '232': 'Afrika', '262': 'Afrika', '266': 'Afrika',
  '270': 'Afrika', '288': 'Afrika', '324': 'Afrika', '384': 'Afrika', '404': 'Afrika',
  '426': 'Afrika', '430': 'Afrika', '434': 'Afrika', '450': 'Afrika', '454': 'Afrika',
  '466': 'Afrika', '478': 'Afrika', '504': 'Afrika', '508': 'Afrika', '516': 'Afrika',
  '562': 'Afrika', '566': 'Afrika', '624': 'Afrika', '646': 'Afrika', '686': 'Afrika',
  '694': 'Afrika', '706': 'Afrika', '710': 'Afrika', '716': 'Afrika', '728': 'Afrika',
  '729': 'Afrika', '732': 'Afrika', '748': 'Afrika', '768': 'Afrika', '788': 'Afrika',
  '800': 'Afrika', '818': 'Afrika', '834': 'Afrika', '854': 'Afrika', '894': 'Afrika',

  // Amerika Utara & Tengah + Karibia + Greenland
  '044': 'Amerika Utara', '084': 'Amerika Utara', '124': 'Amerika Utara', '188': 'Amerika Utara',
  '192': 'Amerika Utara', '214': 'Amerika Utara', '222': 'Amerika Utara', '304': 'Amerika Utara',
  '320': 'Amerika Utara', '332': 'Amerika Utara', '340': 'Amerika Utara', '388': 'Amerika Utara',
  '484': 'Amerika Utara', '558': 'Amerika Utara', '591': 'Amerika Utara', '630': 'Amerika Utara',
  '780': 'Amerika Utara', '840': 'Amerika Utara',

  // Amerika Selatan
  '032': 'Amerika Selatan', '068': 'Amerika Selatan', '076': 'Amerika Selatan',
  '152': 'Amerika Selatan', '170': 'Amerika Selatan', '218': 'Amerika Selatan',
  '238': 'Amerika Selatan', '328': 'Amerika Selatan', '600': 'Amerika Selatan',
  '604': 'Amerika Selatan', '740': 'Amerika Selatan', '858': 'Amerika Selatan',
  '862': 'Amerika Selatan',

  // Australia & Oseania
  '036': 'Australia & Oseania', '090': 'Australia & Oseania', '242': 'Australia & Oseania',
  '540': 'Australia & Oseania', '548': 'Australia & Oseania', '554': 'Australia & Oseania',
  '598': 'Australia & Oseania',

  // Antarktika & wilayah sub-Antartika
  '010': 'Antarktika', '260': 'Antarktika',
};

const NAME_TO_CONTINENT: Record<string, LandContinent> = {
  'N. Cyprus': 'Asia',
  Somaliland: 'Afrika',
  Kosovo: 'Eropa',
};

export function getFeatureContinent(id?: string, name?: string): LandContinent {
  if (id && ISO_TO_CONTINENT[id]) return ISO_TO_CONTINENT[id];
  if (name && NAME_TO_CONTINENT[name]) return NAME_TO_CONTINENT[name];
  return 'Asia';
}

export const MAP_VIEWBOX_WIDTH = 1000;
export const MAP_VIEWBOX_HEIGHT = 520;

export const worldProjection = geoNaturalEarth1().fitExtent(
  [
    [14, 14],
    [MAP_VIEWBOX_WIDTH - 14, MAP_VIEWBOX_HEIGHT - 14],
  ],
  { type: 'Sphere' }
);

export const worldGeoPath = geoPath(worldProjection);
export const graticulePathD = worldGeoPath(geoGraticule10()) || '';
export const spherePathD = worldGeoPath({ type: 'Sphere' }) || '';

export interface ParsedWorldCountryFeature {
  key: string;
  isoId: string;
  atlasName: string;
  continent: LandContinent;
  playableCountryId?: string;
  pathD: string;
  isAntarctica: boolean;
}

const typedTopology = worldAtlas as unknown as Topology<{
  countries: GeometryCollection<{ name?: string }>;
}>;

const countriesFeatureCollection = feature(typedTopology, typedTopology.objects.countries);

export const WORLD_FEATURES: ParsedWorldCountryFeature[] = countriesFeatureCollection.features
  .map((feat, idx) => {
    const isoId = feat.id != null ? String(feat.id) : '';
    const atlasName = feat.properties?.name || `Wilayah ${idx + 1}`;
    const pathD = worldGeoPath(feat as GeoPermissibleObjects) || '';
    return {
      key: isoId || `named-${atlasName}-${idx}`,
      isoId,
      atlasName,
      continent: getFeatureContinent(isoId, atlasName),
      playableCountryId: isoId ? ISO_TO_PLAYABLE_COUNTRY_ID[isoId] : undefined,
      pathD,
      isAntarctica: isoId === '010',
    };
  })
  .filter((f) => Boolean(f.pathD));

export const ATLAS_ISO_SET = new Set(
  WORLD_FEATURES.map((f) => f.isoId).filter(Boolean)
);

export const COUNTRY_BORDERS_PATH_D =
  worldGeoPath(
    mesh(typedTopology, typedTopology.objects.countries, (a, b) => a !== b)
  ) || '';

export function projectCountryCoords(countryId: string, fallback?: { x: number; y: number }): { x: number; y: number } {
  const meta = COUNTRY_GEO_META[countryId];
  if (meta) {
    const projected = worldProjection(meta.lonLat);
    if (projected) {
      return { x: projected[0], y: projected[1] };
    }
  }
  return fallback || { x: 500, y: 260 };
}

export interface ContinentCameraPreset {
  zoom: number;
  /** SVG-space center target [x, y] in 1000x520 coordinates */
  focus: [number, number];
}

export const CONTINENT_CAMERA_PRESETS: Record<ContinentName, ContinentCameraPreset> = {
  Semua: { zoom: 1, focus: [500, 260] },
  Asia: { zoom: 1.85, focus: [725, 195] },
  Eropa: { zoom: 2.35, focus: [535, 108] },
  Afrika: { zoom: 1.9, focus: [548, 255] },
  'Amerika Utara': { zoom: 1.9, focus: [255, 145] },
  'Amerika Selatan': { zoom: 2.05, focus: [345, 325] },
  'Australia & Oseania': { zoom: 1.8, focus: [860, 315] },
  Antarktika: { zoom: 1.65, focus: [500, 455] },
};

export const CONTINENT_LABEL_ANCHORS: {
  continent: LandContinent;
  lonLat: [number, number];
  label: string;
}[] = [
  { continent: 'Amerika Utara', lonLat: [-100, 46], label: 'AMERIKA UTARA' },
  { continent: 'Amerika Selatan', lonLat: [-60, -14], label: 'AMERIKA SELATAN' },
  { continent: 'Eropa', lonLat: [16, 54], label: 'EROPA' },
  { continent: 'Afrika', lonLat: [20, 8], label: 'AFRIKA' },
  { continent: 'Asia', lonLat: [94, 42], label: 'ASIA' },
  { continent: 'Australia & Oseania', lonLat: [134, -25], label: 'OSEANIA' },
  { continent: 'Antarktika', lonLat: [0, -79], label: 'ANTARKTIKA' },
];
