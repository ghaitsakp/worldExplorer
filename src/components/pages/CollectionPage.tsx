import React, { useState } from 'react';
import { Award, BookMarked, Compass, Flag, Landmark, Lock, Sparkles, Users, X } from 'lucide-react';
import { COUNTRIES } from '../../data/countries';
import { ACHIEVEMENTS } from '../../data/achievements';
import { PlayerProgress } from '../../types/game';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import {
  getArtifactPhotoSpec,
  getFigurePhotoSpec,
  getLandmarkPhotoSpec,
} from '../../data/realPhotoQueries';
import { PhotoSpec } from '../../utils/wikiPhotos';

interface CollectionPageProps {
  progress: PlayerProgress;
}

type CollectionCategory = 'flags' | 'figures' | 'landmarks' | 'artifacts' | 'badges';

interface SelectedModalItem {
  title: string;
  subtitle: string;
  description: string;
  countryId?: string;
  visualType?: string;
  photoSpec?: PhotoSpec;
  isPortrait?: boolean;
}

export const CollectionPage: React.FC<CollectionPageProps> = ({ progress }) => {
  const [category, setCategory] = useState<CollectionCategory>('flags');
  const [modalItem, setModalItem] = useState<SelectedModalItem | null>(null);

  const tabs: {
    id: CollectionCategory;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'flags', label: 'Bendera Negara', icon: Flag },
    { id: 'figures', label: 'Tokoh Sejarah', icon: Users },
    { id: 'landmarks', label: 'Landmark Terkenal', icon: Landmark },
    { id: 'artifacts', label: 'Artefak Kuno', icon: Sparkles },
    { id: 'badges', label: 'Lencana Prestasi', icon: Award },
  ];

  const isCountryUnlocked = (countryId: string) =>
    progress.visitedCountries.includes(countryId);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-slate-800 flex items-center gap-2.5">
            <BookMarked className="w-8 h-8 text-[#55B9F5]" />
            Koleksiku
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Kunjungi negara di Peta Dunia dan selesaikan petualangan sejarah untuk membuka semua kartu koleksi!
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                active
                  ? 'bg-[#55B9F5] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Country Flags */}
      {category === 'flags' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COUNTRIES.map((c) => {
            const unlocked = isCountryUnlocked(c.id);
            return (
              <button
                key={c.id}
                onClick={() =>
                  unlocked &&
                  setModalItem({
                    title: `Bendera ${c.name}`,
                    subtitle: `${c.capital} · Benua ${c.continent}`,
                    description: `${c.facts[0]} Simbol nasional: ${c.nationalSymbol}.`,
                    countryId: c.id,
                  })
                }
                className={`p-5 rounded-3xl border-2 text-center flex flex-col items-center transition-all ${
                  unlocked
                    ? 'bg-white border-sky-200 shadow-sm hover:shadow-md cursor-pointer'
                    : 'bg-slate-100/80 border-slate-200 opacity-70 cursor-not-allowed'
                }`}
              >
                <div className={`relative ${!unlocked ? 'grayscale opacity-50' : ''}`}>
                  <CountryFlag countryId={c.id} size="lg" />
                  {!unlocked && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="p-2 rounded-full bg-slate-800/75 text-white">
                        <Lock className="w-4 h-4" />
                      </span>
                    </span>
                  )}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 mt-3">{c.name}</h3>
                <p className="text-xs font-bold text-slate-500 mt-0.5">
                  {unlocked ? c.capital : `Kunjungi ${c.name} untuk buka`}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Historical Figures */}
      {category === 'figures' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRIES.flatMap((c) =>
            c.figures.slice(0, 2).map((fig) => {
              const unlocked = isCountryUnlocked(c.id);
              const figSpec = getFigurePhotoSpec(fig, c.name);
              return (
                <button
                  key={fig.id}
                  onClick={() =>
                    unlocked &&
                    setModalItem({
                      title: fig.name,
                      subtitle: `${c.name} · ${fig.era}`,
                      description: `${fig.role}. ${fig.description}`,
                      countryId: c.id,
                      photoSpec: figSpec,
                      isPortrait: true,
                    })
                  }
                  className={`p-5 rounded-3xl border-2 text-left flex items-start gap-4 transition-all ${
                    unlocked
                      ? 'bg-white border-purple-200 shadow-sm hover:shadow-md cursor-pointer'
                      : 'bg-slate-100/80 border-slate-200 opacity-75 cursor-not-allowed'
                  }`}
                >
                  {unlocked ? (
                    <RealPhoto
                      spec={figSpec}
                      alt={fig.name}
                      className="w-16 h-16 rounded-2xl shrink-0 border border-purple-100"
                      imgClassName="object-cover object-top"
                      fallback={
                        <div
                          className="w-full h-full flex items-center justify-center text-white font-display font-bold text-lg"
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
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-slate-300 flex items-center justify-center text-white shrink-0">
                      <Lock className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-500">
                      {c.name} · {fig.era}
                    </p>
                    <h3 className="font-display font-bold text-lg text-slate-800 truncate">
                      {fig.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {unlocked ? fig.description : `Kunjungi ${c.name} di Peta Dunia untuk membuka kartu ini.`}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}

      {/* 3. Famous Landmarks */}
      {category === 'landmarks' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRIES.map((c) => {
            const lm = c.landmarks[0];
            const unlocked = isCountryUnlocked(c.id);
            const lmSpec = getLandmarkPhotoSpec(lm, c.name);
            return (
              <button
                key={lm.id}
                onClick={() =>
                  unlocked &&
                  setModalItem({
                    title: lm.name,
                    subtitle: `${c.name} · ${lm.location} (${lm.era})`,
                    description: lm.description,
                    countryId: c.id,
                    visualType: lm.visualType,
                    photoSpec: lmSpec,
                  })
                }
                className={`p-5 rounded-3xl border-2 text-left flex flex-col transition-all ${
                  unlocked
                    ? 'bg-white border-emerald-200 shadow-sm hover:shadow-md cursor-pointer'
                    : 'bg-slate-100/80 border-slate-200 opacity-75 cursor-not-allowed'
                }`}
              >
                <div className={`relative w-full ${!unlocked ? 'grayscale opacity-50' : ''}`}>
                  {unlocked ? (
                    <RealPhoto
                      spec={lmSpec}
                      alt={lm.name}
                      className="w-full h-40 border border-slate-100"
                      showBadge
                      fallback={
                        <LandmarkIllustration visualType={lm.visualType} className="w-full h-40" />
                      }
                    />
                  ) : (
                    <LandmarkIllustration visualType={lm.visualType} className="w-full h-40" />
                  )}
                  {!unlocked && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="p-2.5 rounded-full bg-slate-800/75 text-white">
                        <Lock className="w-5 h-5" />
                      </span>
                    </span>
                  )}
                </div>
                <p className="text-xs font-extrabold text-[#FF9D50] mt-3">
                  {c.name} · {lm.location}
                </p>
                <h3 className="font-display font-bold text-xl text-slate-800 mt-0.5">
                  {lm.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {unlocked ? lm.description : `Kunjungi ${c.name} untuk membuka landmark ini.`}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* 4. Ancient Artifacts */}
      {category === 'artifacts' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRIES.map((c) => {
            const art = c.artifact;
            const hasChapterInCountry = progress.completedChapters.some((ch) =>
              ch.startsWith(`${c.id}:`)
            );
            const unlocked = hasChapterInCountry;
            const artSpec = getArtifactPhotoSpec(art, c.name);
            return (
              <button
                key={art.id}
                onClick={() =>
                  unlocked &&
                  setModalItem({
                    title: art.name,
                    subtitle: `${c.name} · ${art.era}`,
                    description: art.description,
                    countryId: c.id,
                    photoSpec: artSpec,
                  })
                }
                className={`p-5 rounded-3xl border-2 text-left flex items-start gap-4 transition-all ${
                  unlocked
                    ? 'bg-white border-amber-200 shadow-sm hover:shadow-md cursor-pointer'
                    : 'bg-slate-100/80 border-slate-200 opacity-75 cursor-not-allowed'
                }`}
              >
                {unlocked ? (
                  <RealPhoto
                    spec={artSpec}
                    alt={art.name}
                    className="w-20 h-20 rounded-2xl shrink-0 border border-amber-200"
                    fallback={
                      <div className="w-full h-full bg-[#FFD65A] text-amber-900 flex items-center justify-center">
                        <Sparkles className="w-7 h-7" />
                      </div>
                    }
                  />
                ) : (
                  <div className="w-20 h-20 rounded-2xl bg-slate-300 text-slate-500 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                )}
                <div>
                  <p className="text-xs font-extrabold text-amber-700">
                    {c.name} · {art.era}
                  </p>
                  <h3 className="font-display font-bold text-lg text-slate-800 mt-0.5">
                    {art.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {unlocked
                      ? art.description
                      : `Selesaikan minimal 1 bab sejarah ${c.name} untuk membuka artefak ini!`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 5. Achievement Badges */}
      {category === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-5 rounded-3xl border-2 flex items-center gap-4 ${
                  unlocked
                    ? 'bg-white border-[#FFD65A] shadow-sm'
                    : 'bg-slate-100/80 border-slate-200 opacity-75'
                }`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: unlocked ? ach.color : '#94A3B8' }}
                >
                  {unlocked ? <Compass className="w-7 h-7" /> : <Lock className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-800">{ach.title}</h3>
                  <p className="text-xs text-slate-600 mt-0.5">{ach.description}</p>
                  <p className="text-xs font-extrabold mt-1.5 text-emerald-600">
                    {unlocked ? 'Sudah Dikoleksi' : 'Belum Terbuka'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Collector Detail Modal */}
      {modalItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalItem(null)}
        >
          <div
            className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border-2 border-sky-100 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold text-[#2589D8]">{modalItem.subtitle}</p>
                <h2 className="font-display font-bold text-2xl text-slate-800 mt-0.5">
                  {modalItem.title}
                </h2>
              </div>
              <button
                onClick={() => setModalItem(null)}
                aria-label="Tutup"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalItem.photoSpec ? (
              <RealPhoto
                spec={modalItem.photoSpec}
                alt={modalItem.title}
                className="w-full h-52 border border-slate-200"
                imgClassName={
                  modalItem.isPortrait ? 'object-cover object-top' : 'object-cover'
                }
                showBadge
                fallback={
                  modalItem.visualType ? (
                    <LandmarkIllustration
                      visualType={modalItem.visualType}
                      className="w-full h-52"
                    />
                  ) : modalItem.countryId ? (
                    <div className="w-full h-full bg-sky-50 flex items-center justify-center">
                      <CountryFlag countryId={modalItem.countryId} size="lg" />
                    </div>
                  ) : null
                }
              />
            ) : modalItem.visualType ? (
              <LandmarkIllustration visualType={modalItem.visualType} className="w-full h-44" />
            ) : (
              modalItem.countryId && (
                <div className="py-4 bg-sky-50 rounded-2xl flex justify-center">
                  <CountryFlag countryId={modalItem.countryId} size="lg" />
                </div>
              )
            )}

            <p className="text-sm text-slate-700 leading-relaxed">{modalItem.description}</p>

            <button
              onClick={() => setModalItem(null)}
              className="w-full py-3 rounded-2xl bg-[#55B9F5] text-white font-display font-bold text-base cursor-pointer"
            >
              Tutup Kartu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
