import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Coins,
  Gamepad2,
  Landmark,
  Lightbulb,
  MapPin,
  Music,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';
import { CountryData, PlayerProgress } from '../../types/game';
import { getCountryMusicTheme } from '../../data/countries';
import { WW1_THEATER_COUNTRIES } from '../../data/ww1History';
import { WW2_THEATER_COUNTRIES } from '../../data/ww2History';
import { getMusicThemeLabel } from '../../utils/audio';
import { CountryFlag } from '../visuals/CountryFlag';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import { getFigurePhotoSpec, getLandmarkPhotoSpec } from '../../data/realPhotoQueries';

interface CountryExplorerPageProps {
  country: CountryData;
  progress: PlayerProgress;
  onBackToMap: () => void;
  onStartHistory: (countryId: string) => void;
  onOpenWW2?: (era?: 'ww1' | 'ww2') => void;
  onStartCountryQuiz: (countryId: string) => void;
}

export const CountryExplorerPage: React.FC<CountryExplorerPageProps> = ({
  country,
  progress,
  onBackToMap,
  onStartHistory,
  onOpenWW2,
  onStartCountryQuiz,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'landmarks' | 'figures'>('profile');
  const [revealedFacts, setRevealedFacts] = useState<number[]>([0]);

  const completedChaptersForCountry = country.chapters.filter((ch) =>
    progress.completedChapters.includes(`${country.id}:${ch.id}`)
  ).length;
  const adventureDone = progress.completedCountryAdventures.includes(country.id);
  const ww1Connection = WW1_THEATER_COUNTRIES.find((item) => item.countryId === country.id);
  const ww2Connection = WW2_THEATER_COUNTRIES.find((item) => item.countryId === country.id);

  const toggleFact = (idx: number) => {
    setRevealedFacts((prev) =>
      prev.includes(idx) ? prev : [...prev, idx]
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-6">
      {/* Top breadcrumb back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Peta Dunia
        </button>

        <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold text-slate-600 tabular-nums">
          {progress.settings.backgroundMusic && (
            <span className="inline-flex items-center gap-1.5 text-[#FF9D50] bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
              <Music className="w-3.5 h-3.5" />
              {getMusicThemeLabel(getCountryMusicTheme(country))}
            </span>
          )}
          <span>
            Progres Sejarah: {completedChaptersForCountry}/{country.chapters.length} Bab
            {adventureDone && ' · Petualangan Tuntas!'}
          </span>
        </div>
      </div>

      {/* Country Hero Banner */}
      <motion.section
        initial={progress.settings.reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl p-6 sm:p-8 bg-gradient-to-br ${country.bgGradient} shadow-lg border-2 border-white relative overflow-hidden`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-4">
              <CountryFlag countryId={country.id} size="lg" />
              <div>
                <p className="text-xs font-extrabold text-slate-700 bg-white/80 inline-block px-2.5 py-0.5 rounded-lg">
                  Benua {country.continent}
                </p>
                <h1 className="font-display font-bold text-3xl sm:text-5xl text-slate-900 mt-1">
                  {country.name}
                </h1>
                <p className="text-sm sm:text-base font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  Ibu Kota: {country.capital}
                </p>
              </div>
            </div>

            <p className="text-slate-800 font-semibold text-sm sm:text-base bg-white/75 backdrop-blur-sm p-4 rounded-2xl leading-relaxed">
              {country.cultureSummary}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onStartHistory(country.id)}
                className="game-btn-3d cursor-pointer px-6 py-3.5 rounded-2xl bg-[#9A83F5] hover:bg-[#866ce8] text-white font-display font-bold text-base sm:text-lg shadow-[0_5px_0_#6C52D3] flex items-center gap-2 whitespace-nowrap"
              >
                <BookOpen className="w-5 h-5" />
                Mulai Petualangan Sejarah
              </button>

              <button
                onClick={() => onStartCountryQuiz(country.id)}
                className="game-btn-3d cursor-pointer px-5 py-3.5 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] text-white font-display font-bold text-base sm:text-lg shadow-[0_5px_0_#C25E14] flex items-center gap-2 whitespace-nowrap"
              >
                <Gamepad2 className="w-5 h-5" />
                Kuis Sejarah {country.name}
              </button>

              {(ww1Connection || ww2Connection) && onOpenWW2 && (
                <button
                  onClick={() => onOpenWW2(ww1Connection ? 'ww1' : 'ww2')}
                  className="cursor-pointer px-4 py-3.5 rounded-2xl bg-white/95 hover:bg-white text-slate-800 border border-slate-200 font-display font-bold text-sm sm:text-base shadow-sm flex items-center gap-2 whitespace-nowrap"
                >
                  {ww1Connection && ww2Connection
                    ? 'Sejarah PD I & II (1914–1945)'
                    : ww1Connection
                    ? `Sejarah PD I (${ww1Connection.eraNote})`
                    : `Sejarah PD II (${ww2Connection?.eraNote})`}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-4">
            <div className="w-full max-w-xs bg-white/90 p-2.5 rounded-3xl shadow-md">
              <RealPhoto
                spec={getLandmarkPhotoSpec(country.landmarks[0], country.name)}
                alt={country.landmarks[0].name}
                className="w-full h-40"
                showBadge
                fallback={
                  <LandmarkIllustration
                    visualType={country.landmarks[0].visualType}
                    className="w-full h-40"
                  />
                }
              />
              <p className="text-center text-xs font-extrabold text-slate-700 mt-2">
                {country.landmarks[0].name}
              </p>
            </div>
            <ExplorerCharacter
              avatarId={progress.avatarId}
              mood="pointing"
              size="md"
              reduceMotion={progress.settings.reduceMotion}
              speechBubble={`Ayo pelajari ${country.name} dan buka cerita sejarahnya!`}
            />
          </div>
        </div>
      </motion.section>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm w-fit">
        {[
          { id: 'profile' as const, label: 'Profil & Fakta Menarik' },
          { id: 'landmarks' as const, label: `Landmark Terkenal (${country.landmarks.length})` },
          { id: 'figures' as const, label: `Tokoh Bersejarah (${country.figures.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#55B9F5] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Country Profile Grid */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-800">
              Profil Lengkap Negara
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <div className="p-3.5 rounded-2xl bg-sky-50">
                <p className="text-xs font-bold text-sky-700">Bahasa Resmi</p>
                <p className="font-extrabold text-slate-800 mt-0.5">{country.language}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50">
                <p className="text-xs font-bold text-amber-700 flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5" /> Mata Uang
                </p>
                <p className="font-extrabold text-slate-800 mt-0.5">{country.currency}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50">
                <p className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> Jumlah Penduduk
                </p>
                <p className="font-extrabold text-slate-800 mt-0.5">{country.population}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-purple-50">
                <p className="text-xs font-bold text-purple-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Simbol Nasional
                </p>
                <p className="font-extrabold text-slate-800 mt-0.5">{country.nationalSymbol}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-orange-50 space-y-2 text-sm">
              <p className="font-extrabold text-orange-800 flex items-center gap-1.5">
                <Utensils className="w-4 h-4" /> Makanan Khas
              </p>
              <p className="text-slate-700 font-semibold">{country.famousFood}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 space-y-2 text-sm">
              <p className="font-extrabold text-slate-800 flex items-center gap-1.5">
                <Landmark className="w-4 h-4 text-[#55B9F5]" /> Landmark & Budaya
              </p>
              <p className="text-slate-600">{country.famousLandmarksSummary}</p>
            </div>
          </div>

          {/* 5 Interesting Facts Interactive Cards */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-[#FFD65A] fill-[#FFD65A]" />
                5 Fakta Menarik {country.name}
              </h2>
              <span className="text-xs font-bold text-slate-400">Ketuk kartu untuk buka</span>
            </div>

            <div className="space-y-3">
              {country.facts.map((fact, idx) => {
                const open = revealedFacts.includes(idx);
                return (
                  <button
                    key={fact}
                    onClick={() => toggleFact(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      open
                        ? 'bg-[#FFFDF2] border-[#FFD65A] shadow-sm'
                        : 'bg-slate-50 border-slate-200 hover:bg-sky-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-xl bg-[#55B9F5] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      {open ? (
                        <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                          {fact}
                        </p>
                      ) : (
                        <p className="text-sm font-bold text-sky-700">
                          Ketuk untuk membuka Fakta #{idx + 1}!
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'landmarks' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {country.landmarks.map((lm) => (
            <div
              key={lm.id}
              className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-col"
            >
              <RealPhoto
                spec={getLandmarkPhotoSpec(lm, country.name)}
                alt={lm.name}
                className="w-full h-44 mb-4 border border-slate-100"
                showBadge
                fallback={
                  <LandmarkIllustration visualType={lm.visualType} className="w-full h-44" />
                }
              />
              <p className="text-xs font-extrabold text-[#FF9D50]">
                {lm.location} · {lm.era}
              </p>
              <h3 className="font-display font-bold text-xl text-slate-800 mt-1">{lm.name}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                {lm.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'figures' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {country.figures.map((fig) => (
            <div
              key={fig.id}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <RealPhoto
                  spec={getFigurePhotoSpec(fig, country.name)}
                  alt={fig.name}
                  className="w-18 h-18 rounded-2xl shrink-0 border border-slate-200 shadow-sm"
                  imgClassName="object-cover object-top"
                  fallback={
                    <div
                      className="w-full h-full flex items-center justify-center text-white font-display font-bold text-2xl"
                      style={{ backgroundColor: fig.color }}
                    >
                      {fig.name
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </div>
                  }
                />
                <div>
                  <p className="text-xs font-extrabold text-slate-500">{fig.era}</p>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-0.5 leading-snug">
                    {fig.name}
                  </h3>
                  <p className="text-xs font-bold text-[#2589D8] mt-0.5">{fig.role}</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{fig.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
