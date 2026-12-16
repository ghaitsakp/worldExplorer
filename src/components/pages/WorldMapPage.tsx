import React, { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Plane,
  Search,
} from 'lucide-react';
import { ContinentName, CountryData, PlayerProgress } from '../../types/game';
import { COUNTRIES } from '../../data/countries';
import { projectCountryCoords } from '../../data/worldGeo';
import { getLandmarkPhotoSpec } from '../../data/realPhotoQueries';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import { RealWorldMap } from '../visuals/RealWorldMap';

interface WorldMapPageProps {
  progress: PlayerProgress;
  onVisitCountry: (countryId: string) => void;
  onPlayTravelSound: () => void;
}

const CONTINENTS: ContinentName[] = [
  'Semua',
  'Asia',
  'Eropa',
  'Afrika',
  'Amerika Utara',
  'Amerika Selatan',
  'Australia & Oseania',
  'Antarktika',
];

export const WorldMapPage: React.FC<WorldMapPageProps> = ({
  progress,
  onVisitCountry,
  onPlayTravelSound,
}) => {
  const [selectedContinent, setSelectedContinent] = useState<ContinentName>('Semua');
  const [selectedCountry, setSelectedCountry] = useState<CountryData>(
    COUNTRIES.find((c) => c.id === progress.lastCountryId) || COUNTRIES[0]
  );
  const [hoveredCountryId, setHoveredCountryId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [travelingTo, setTravelingTo] = useState<CountryData | null>(null);

  const visibleCountries =
    selectedContinent === 'Semua'
      ? COUNTRIES
      : COUNTRIES.filter((c) => c.continent === selectedContinent);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredListCountries = COUNTRIES.filter((c) => {
    const matchCont = selectedContinent === 'Semua' || c.continent === selectedContinent;
    if (!matchCont) return false;
    if (!normalizedQuery) return true;
    return (
      c.name.toLowerCase().includes(normalizedQuery) ||
      c.capital.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleSelectCountryById = (countryId: string) => {
    const found = COUNTRIES.find((c) => c.id === countryId);
    if (found) setSelectedCountry(found);
  };

  const handleVisitClick = () => {
    if (travelingTo) return;
    onPlayTravelSound();
    if (progress.settings.reduceMotion) {
      onVisitCountry(selectedCountry.id);
      return;
    }
    setTravelingTo(selectedCountry);
    setTimeout(() => {
      onVisitCountry(selectedCountry.id);
      setTravelingTo(null);
    }, 1400);
  };

  const prevCountry = COUNTRIES.find((c) => c.id === progress.lastCountryId);
  const flightOriginCoords =
    prevCountry && prevCountry.id !== selectedCountry.id
      ? projectCountryCoords(prevCountry.id, prevCountry.mapCoords)
      : projectCountryCoords('indonesia', { x: 785, y: 315 });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Header + Continent Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-800">
            Peta Dunia Interaktif
          </h1>
          <p className="text-sm text-slate-600">
            Jelajahi garis pantai dunia yang nyata, pilih benua, atau ketuk salah satu dari {COUNTRIES.length} negara untuk berpetualang!
          </p>
        </div>

        {/* Interactive Continent Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          {CONTINENTS.map((cont) => {
            const active = selectedContinent === cont;
            return (
              <button
                key={cont}
                onClick={() => {
                  setSelectedContinent(cont);
                  const firstMatch =
                    cont === 'Semua'
                      ? COUNTRIES[0]
                      : COUNTRIES.find((c) => c.continent === cont);
                  if (firstMatch) setSelectedCountry(firstMatch);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#55B9F5] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cont}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + Country Preview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Realistic Geographic World Map */}
        <div className="lg:col-span-8 rounded-3xl border-4 border-white shadow-lg relative overflow-hidden min-h-[380px] sm:min-h-[500px] flex flex-col">
          <RealWorldMap
            mode="explore"
            countries={COUNTRIES}
            selectedContinent={selectedContinent}
            focusContinentTrigger={selectedContinent}
            selectedCountryId={selectedCountry.id}
            visitedCountryIds={progress.visitedCountries}
            hoveredCountryId={hoveredCountryId}
            onHoverCountry={setHoveredCountryId}
            onSelectCountry={handleSelectCountryById}
            reduceMotion={progress.settings.reduceMotion}
            travelOriginCoords={travelingTo ? flightOriginCoords : null}
            travelTargetCountry={travelingTo}
          />

          {visibleCountries.length === 0 && (
            <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-30 bg-white/95 px-5 py-3 rounded-2xl shadow-lg border border-sky-200 text-center max-w-sm">
              <p className="font-display font-bold text-sm text-slate-800">
                Benua {selectedContinent}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Antarktika tidak memiliki negara berdaulat — benua es ini dijaga bersama untuk riset ilmu pengetahuan dunia!
              </p>
            </div>
          )}
        </div>

        {/* Selected Country Card + Searchable 50-Country List */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-200 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <CountryFlag countryId={selectedCountry.id} size="md" />
                <div>
                  <h2 className="font-display font-bold text-2xl text-slate-800">
                    {selectedCountry.name}
                  </h2>
                  <p className="text-xs font-bold text-slate-500">
                    {selectedCountry.capital} · {selectedCountry.continent}
                  </p>
                </div>
              </div>
              {progress.visitedCountries.includes(selectedCountry.id) && (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  Dikunjungi
                </span>
              )}
            </div>

            <div className="mt-4">
              <RealPhoto
                spec={getLandmarkPhotoSpec(selectedCountry.landmarks[0], selectedCountry.name)}
                alt={selectedCountry.landmarks[0].name}
                className="w-full h-36 border border-slate-100"
                showBadge
                fallback={
                  <LandmarkIllustration
                    visualType={selectedCountry.landmarks[0].visualType}
                    className="w-full h-36"
                  />
                }
              />
              <p className="text-xs font-bold text-slate-500 mt-1.5">
                Landmark Populer: {selectedCountry.landmarks[0].name}
              </p>
            </div>

            <div className="mt-3 space-y-1.5 text-sm text-slate-600">
              <p>
                <span className="font-bold text-slate-800">Bahasa:</span>{' '}
                {selectedCountry.language}
              </p>
              <p>
                <span className="font-bold text-slate-800">Makanan Khas:</span>{' '}
                {selectedCountry.famousFood}
              </p>
              <p className="leading-relaxed text-xs sm:text-sm line-clamp-3">
                {selectedCountry.cultureSummary}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleVisitClick}
              disabled={!!travelingTo}
              className="w-full game-btn-3d cursor-pointer py-3.5 px-5 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] disabled:opacity-70 text-white font-display font-bold text-lg shadow-[0_5px_0_#C25E14] flex items-center justify-center gap-2.5 whitespace-nowrap"
            >
              <Plane className="w-5 h-5" />
              {travelingTo ? `Terbang ke ${travelingTo.name}...` : 'KUNJUNGI NEGARA'}
            </button>

            {/* Quick Country Strip with Search for 50 Countries */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#55B9F5]" />
                  {COUNTRIES.length} Negara ({filteredListCountries.length} tampil)
                </p>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari Brasil, Nauru, Palau, Maladewa..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#55B9F5]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                {filteredListCountries.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCountry(c)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      selectedCountry.id === c.id
                        ? 'bg-[#55B9F5] text-white'
                        : progress.visitedCountries.includes(c.id)
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
