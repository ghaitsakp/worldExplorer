import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Atom,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Globe2,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { PageId, PlayerProgress } from '../../types/game';
import { COUNTRIES, getCountryById } from '../../data/countries';
import { WW1_CHAPTERS } from '../../data/ww1History';
import { WW2_CHAPTERS } from '../../data/ww2History';
import { SCIENCE_CHAPTERS } from '../../data/scienceHistory';
import { ACHIEVEMENTS } from '../../data/achievements';
import { ExplorerIdentityRow } from '../layout/AppShell';
import { AnimatedGlobe } from '../visuals/AnimatedGlobe';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import {
  getLandmarkPhotoSpec,
  getScienceChapterPhotoSpec,
  getWW2ChapterPhotoSpec,
} from '../../data/realPhotoQueries';
import { ActiveMiniGameType } from './MiniGamesPage';

import { User } from 'firebase/auth';

interface HomeDashboardProps {
  progress: PlayerProgress;
  authUser: User | null;
  authLoading: boolean;
  onGoogleLogin: () => void;
  onNavigate: (page: PageId) => void;
  onStartMiniGame: (game: ActiveMiniGameType) => void;
  onOpenCountry: (countryId: string) => void;
  onClaimDailyMission: (missionId: string, rewardCoins: number, rewardXp: number) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  progress,
  authUser,
  authLoading,
  onGoogleLogin,
  onNavigate,
  onStartMiniGame,
  onOpenCountry,
  onClaimDailyMission,
}) => {
  const continueCountry = getCountryById(progress.lastCountryId || 'indonesia');
  // Pick a featured country the child hasn't finished yet, or Egypt/Japan spotlight
  const featuredCountry =
    COUNTRIES.find((c) => !progress.visitedCountries.includes(c.id)) || COUNTRIES[2];

  const wwCompletedCount =
    WW1_CHAPTERS.filter((c) => progress.completedChapters.includes(`ww1:${c.id}`)).length +
    WW2_CHAPTERS.filter((c) => progress.completedChapters.includes(`ww2:${c.id}`)).length;
  const wwTotalCount = WW1_CHAPTERS.length + WW2_CHAPTERS.length;
  const scienceCompletedCount = SCIENCE_CHAPTERS.filter((c) =>
    progress.completedChapters.includes(`science:${c.id}`)
  ).length;

  const learningCategories = [
    {
      id: 'sejarah',
      title: 'Sejarah',
      subtitle: 'Peradaban, PD I & PD II',
      stat: `${wwCompletedCount}/${wwTotalCount} Bab`,
      icon: BookOpen,
      accent: '#9A83F5',
      bgTint: 'bg-purple-50 border-purple-200 hover:border-[#9A83F5]',
      iconBg: 'bg-[#9A83F5] text-white',
      textAccent: 'text-[#6C52D3]',
      onClick: () => onNavigate('ww2'),
    },
    {
      id: 'dunia',
      title: 'Dunia',
      subtitle: 'Peta 7 Benua & Geografi',
      stat: `${progress.visitedCountries.length}/${COUNTRIES.length} Negara`,
      icon: Globe2,
      accent: '#55B9F5',
      bgTint: 'bg-sky-50 border-sky-200 hover:border-[#55B9F5]',
      iconBg: 'bg-[#55B9F5] text-white',
      textAccent: 'text-[#2589D8]',
      onClick: () => onNavigate('world-map'),
    },
    {
      id: 'sains',
      title: 'Sains',
      subtitle: 'Antariksa, Energi & Bumi',
      stat: `${scienceCompletedCount}/${SCIENCE_CHAPTERS.length} Bab`,
      icon: Atom,
      accent: '#65D69A',
      bgTint: 'bg-emerald-50 border-emerald-200 hover:border-[#65D69A]',
      iconBg: 'bg-[#65D69A] text-white',
      textAccent: 'text-emerald-700',
      onClick: () => onNavigate('science'),
    },
    {
      id: 'budaya',
      title: 'Budaya & Kuliner',
      subtitle: 'Adat, Makanan & Landmark',
      stat: `${progress.completedCultureChallenges} Selesai`,
      icon: Sparkles,
      accent: '#FF9D50',
      bgTint: 'bg-orange-50 border-orange-200 hover:border-[#FF9D50]',
      iconBg: 'bg-[#FF9D50] text-white',
      textAccent: 'text-[#C25E14]',
      onClick: () => onStartMiniGame('culture-explorer'),
    },
    {
      id: 'games',
      title: 'Kuis & Games',
      subtitle: 'Tebak Bendera & Linimasa',
      stat: '6 Permainan',
      icon: Gamepad2,
      accent: '#FFD65A',
      bgTint: 'bg-amber-50 border-amber-200 hover:border-[#F59E0B]',
      iconBg: 'bg-[#FFD65A] text-slate-900',
      textAccent: 'text-amber-700',
      onClick: () => onNavigate('minigames'),
    },
  ];

  const missions = [
    {
      id: 'visit-1',
      title: 'Temukan 1 negara baru hari ini',
      current: Math.min(1, progress.dailyMissions.countriesVisitedToday.length),
      target: 1,
      rewardCoins: 20,
      rewardXp: 15,
    },
    {
      id: 'history-5',
      title: 'Jawab 5 pertanyaan sejarah atau kuis',
      current: Math.min(5, progress.dailyMissions.historyQuestionsAnsweredToday),
      target: 5,
      rewardCoins: 30,
      rewardXp: 25,
    },
    {
      id: 'flags-3',
      title: 'Kenali 3 bendera negara',
      current: Math.min(3, progress.dailyMissions.flagsGuessedToday.length),
      target: 3,
      rewardCoins: 25,
      rewardXp: 20,
    },
  ];

  const unlockedCount = progress.unlockedAchievements.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Explorer Identity & XP Bar */}
      <ExplorerIdentityRow
        progress={progress}
        authUser={authUser}
        authLoading={authLoading}
        onGoogleLogin={onGoogleLogin}
      />

      {/* Menu Pemilihan Kategori Belajar */}
      <section className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold text-[#2589D8] uppercase tracking-wide">
              Menu Belajar Interaktif
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-800">
              Pilih Kategori Belajar Hari Ini
            </h2>
          </div>
          <p className="text-xs font-bold text-slate-500">
            Ketuk salah satu bidang untuk mulai bertualang!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {learningCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={cat.onClick}
                className={`group rounded-3xl p-4 border-2 text-left cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between gap-3 ${cat.bgTint}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs ${cat.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[11px] font-extrabold tabular-nums ${cat.textAccent}`}>
                      {cat.stat}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-800 leading-tight">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-snug">{cat.subtitle}</p>
                </div>

                <span className={`inline-flex items-center gap-1 text-xs font-extrabold ${cat.textAccent}`}>
                  Mulai Belajar
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Hero Adventure Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <motion.section
          initial={progress.settings.reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 bg-gradient-to-br from-[#55B9F5] via-[#4CAEEB] to-[#3B96DE] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="relative z-10 max-w-sm text-center sm:text-left">
            <p className="text-xs font-extrabold tracking-wide text-sky-100 uppercase">
              Pusat Eksplorasi Dunia
            </p>
            <h1
              className="font-display font-bold text-3xl sm:text-4xl mt-1 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Siap Menjelajahi Negara Baru?
            </h1>
            <p className="mt-2.5 text-sky-50 text-sm sm:text-base leading-relaxed">
              Terbang melintasi 7 benua, baca cerita peradaban kuno, dan kumpulkan semua kartu koleksimu!
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <button
                onClick={() => onNavigate('world-map')}
                className="game-btn-3d cursor-pointer px-6 py-3.5 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] text-white font-display font-bold text-lg shadow-[0_5px_0_#C25E14] flex items-center gap-2 whitespace-nowrap"
              >
                <Compass className="w-5 h-5" />
                JELAJAHI DUNIA
              </button>
              <button
                onClick={() => onNavigate('minigames')}
                className="game-btn-3d cursor-pointer px-5 py-3.5 rounded-2xl bg-white hover:bg-sky-50 text-[#2589D8] font-display font-bold text-base shadow-[0_5px_0_#CBE4F9] flex items-center gap-2 whitespace-nowrap"
              >
                <Gamepad2 className="w-5 h-5" />
                Mini Games
              </button>
            </div>
          </div>

          <div className="shrink-0">
            <AnimatedGlobe size={210} reduceMotion={progress.settings.reduceMotion} showPlane />
          </div>
        </motion.section>

        {/* Continue Adventure + Featured Country */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Continue Adventure Card */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold text-[#FF9D50]">Lanjutkan Petualangan</p>
              <div className="mt-2.5 flex items-center gap-4">
                <CountryFlag countryId={continueCountry.id} size="md" />
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-800">
                    {continueCountry.name}
                  </h3>
                  <p className="text-xs font-bold text-slate-500">
                    {continueCountry.capital} · {continueCountry.continent}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                {continueCountry.cultureSummary}
              </p>
            </div>
            <button
              onClick={() => onOpenCountry(continueCountry.id)}
              className="mt-4 w-full game-btn-3d cursor-pointer py-3 px-4 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-base shadow-[0_4px_0_#2EA065] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Lanjut Jelajahi {continueCountry.name}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Featured Country Spotlight */}
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="w-28 shrink-0">
              <RealPhoto
                spec={getLandmarkPhotoSpec(featuredCountry.landmarks[0], featuredCountry.name)}
                alt={featuredCountry.landmarks[0].name}
                className="w-full h-22 border border-slate-100"
                fallback={
                  <LandmarkIllustration
                    visualType={featuredCountry.landmarks[0].visualType}
                    className="w-full h-22"
                  />
                }
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-extrabold text-[#9A83F5]">Negara Pilihan</p>
              <h3 className="font-display font-bold text-lg text-slate-800 truncate">
                {featuredCountry.name}
              </h3>
              <p className="text-xs text-slate-500 truncate">
                {featuredCountry.landmarks[0].name}
              </p>
              <button
                onClick={() => onOpenCountry(featuredCountry.id)}
                className="mt-2 text-xs font-extrabold text-[#2589D8] hover:underline cursor-pointer inline-flex items-center gap-1"
              >
                Kunjungi Negara <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Thematic Expeditions: Sejarah PD I & II + Sains & Penemuan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-32 shrink-0">
              <RealPhoto
                spec={getWW2ChapterPhotoSpec('ww1-ch-2')}
                alt="Arsip Sejarah Perang Dunia I dan II"
                className="w-full h-24 border border-slate-100"
                fallback={<LandmarkIllustration visualType="clock" className="w-full h-24" />}
              />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xs font-extrabold text-[#9A83F5] tabular-nums">
                Kategori Sejarah · 1914–1945 · {wwCompletedCount}/{wwTotalCount} Bab Selesai
              </p>
              <h2 className="font-display font-bold text-xl text-slate-800 mt-0.5">
                Sejarah Perang Dunia I &amp; II
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Kisah Gencatan Natal 1914, mobil sinar-X Marie Curie, Enigma, Anne Frank, Proklamasi 1945, hingga PBB.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('ww2')}
            className="w-full game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#9A83F5] hover:bg-[#866ce8] text-white font-display font-bold text-sm sm:text-base shadow-[0_4px_0_#6C52D3] flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            Jelajahi Sejarah PD I &amp; II
          </button>
        </section>

        <section className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-full sm:w-32 shrink-0">
              <RealPhoto
                spec={getScienceChapterPhotoSpec('sci-ch-1')}
                alt="Tata Surya dan Penemuan Sains"
                className="w-full h-24 border border-slate-100"
                fallback={<LandmarkIllustration visualType="liberty" className="w-full h-24" />}
              />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xs font-extrabold text-emerald-700 tabular-nums">
                Kategori Sains · {scienceCompletedCount}/{SCIENCE_CHAPTERS.length} Bab Selesai
              </p>
              <h2 className="font-display font-bold text-xl text-slate-800 mt-0.5">
                Sains, Antariksa &amp; Penemuan
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Jelajahi Teleskop James Webb, listrik Tesla, program pertama Ada Lovelace, terumbu karang, dan panel surya!
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('science')}
            className="w-full game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-sm sm:text-base shadow-[0_4px_0_#2EA065] flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Atom className="w-4 h-4" />
            Jelajahi Sains &amp; Penemuan
          </button>
        </section>
      </div>

      {/* Bottom 3 Sections: Daily Missions, My Achievements, My Collection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Daily Missions */}
        <section className="md:col-span-2 bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-bold text-xl text-slate-800">Misi Harian</h3>
              <p className="text-xs text-slate-500">
                Selesaikan misi hari ini untuk meraih koin dan XP ekstra!
              </p>
            </div>
            <Sparkles className="w-5 h-5 text-[#FFD65A]" />
          </div>

          <div className="space-y-3">
            {missions.map((m) => {
              const completed = m.current >= m.target;
              const claimed = progress.dailyMissions.claimedMissions.includes(m.id);
              const pct = Math.round((m.current / m.target) * 100);

              return (
                <div
                  key={m.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-800">{m.title}</span>
                      <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                        {m.current}/{m.target}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#65D69A] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  {claimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Diklaim
                    </span>
                  ) : completed ? (
                    <button
                      onClick={() => onClaimDailyMission(m.id, m.rewardCoins, m.rewardXp)}
                      className="game-btn-3d cursor-pointer px-4 py-2 rounded-xl bg-[#FFD65A] hover:bg-[#f7c83e] text-slate-900 font-display font-bold text-xs shadow-[0_3px_0_#D99B16] whitespace-nowrap shrink-0"
                    >
                      Klaim +{m.rewardCoins} Koin
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-amber-600 tabular-nums shrink-0">
                      +{m.rewardCoins} Koin · +{m.rewardXp} XP
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Achievements & Collection Quick Cards */}
        <div className="flex flex-col gap-5">
          <button
            onClick={() => onNavigate('achievements')}
            className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 hover:border-[#9A83F5] transition-colors text-left cursor-pointer flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs font-extrabold text-[#9A83F5]">Pencapaianku</p>
              <h3 className="font-display font-bold text-lg text-slate-800 mt-0.5">
                Lencana Prestasi
              </h3>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {unlockedCount} dari {ACHIEVEMENTS.length} lencana terbuka
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#9A83F5] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('collection')}
            className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 hover:border-[#55B9F5] transition-colors text-left cursor-pointer flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs font-extrabold text-[#2589D8]">Koleksiku</p>
              <h3 className="font-display font-bold text-lg text-slate-800 mt-0.5">
                Galeri Penjelajah
              </h3>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {progress.visitedCountries.length} bendera & {progress.visitedCountries.length * 3} kartu terbuka
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-[#2589D8] flex items-center justify-center shrink-0">
              <BookMarked className="w-6 h-6" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('leaderboard')}
            className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 hover:border-[#FFD65A] transition-colors text-left cursor-pointer flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs font-extrabold text-[#FF9D50]">Kompetisi Seru</p>
              <h3 className="font-display font-bold text-lg text-slate-800 mt-0.5">
                Papan Peringkat
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Lihat peringkat penjelajah & XP teratas!
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#FF9D50] flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
