import React from 'react';
import { Award, CheckCircle2, Clock, Compass, Flag, Globe2, Lock, Scroll, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, LEVEL_TABLE, getLevelInfo } from '../../data/achievements';
import { PlayerProgress } from '../../types/game';

interface AchievementsPageProps {
  progress: PlayerProgress;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({ progress }) => {
  const currentLevel = getLevelInfo(progress.xp);

  const getCurrentProgressForAchievement = (id: string): number => {
    switch (id) {
      case 'first_explorer':
        return Math.min(1, progress.visitedCountries.length);
      case 'flag_master':
        return Math.min(10, progress.guessedFlags.length);
      case 'history_detective':
        return Math.min(10, progress.historyQuestionsAnswered);
      case 'world_traveler':
        return Math.min(10, progress.visitedCountries.length);
      case 'culture_expert':
        return Math.min(5, progress.completedCultureChallenges + Math.floor(progress.matchedLandmarksCount / 4));
      case 'time_keeper':
        return Math.min(3, progress.completedTimelines);
      default:
        return 0;
    }
  };

  const renderIcon = (icon: string, className: string) => {
    switch (icon) {
      case 'compass':
        return <Compass className={className} />;
      case 'flag':
        return <Flag className={className} />;
      case 'scroll':
        return <Scroll className={className} />;
      case 'globe':
        return <Globe2 className={className} />;
      case 'clock':
        return <Clock className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div>
        <h1 className="font-display font-bold text-3xl text-slate-800">
          Pusat Prestasi & Level Penjelajah
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Kumpulkan XP dan buka semua lencana petualanganmu!
        </p>
      </div>

      {/* Level Progression Ladder */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm"
              style={{ backgroundColor: currentLevel.badgeColor }}
            >
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-slate-500">Level Saat Ini</p>
              <h2 className="font-display font-bold text-2xl text-slate-800">
                Level {currentLevel.level} · {currentLevel.title}
              </h2>
            </div>
          </div>
          <p className="font-display font-bold text-lg text-[#2589D8] tabular-nums">
            Total {progress.xp} XP
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {LEVEL_TABLE.map((lvl) => {
            const reached = progress.xp >= lvl.minXp;
            const isCurrent = currentLevel.level === lvl.level;
            return (
              <div
                key={lvl.level}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  isCurrent
                    ? 'bg-sky-50 border-[#55B9F5] shadow-sm'
                    : reached
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-slate-50 border-slate-200 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold text-white"
                    style={{ backgroundColor: reached ? lvl.badgeColor : '#94A3B8' }}
                  >
                    Lv.{lvl.level}
                  </span>
                  {reached ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400" />
                  )}
                </div>
                <p className="font-display font-bold text-sm text-slate-800 mt-2">
                  {lvl.title}
                </p>
                <p className="text-xs font-bold text-slate-500 mt-0.5 tabular-nums">
                  {lvl.minXp} XP
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-slate-800">
          Lencana Prestasi ({progress.unlockedAchievements.length}/{ACHIEVEMENTS.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            const currentVal = unlocked ? ach.target : getCurrentProgressForAchievement(ach.id);
            const pct = Math.min(100, Math.round((currentVal / ach.target) * 100));

            return (
              <div
                key={ach.id}
                className={`rounded-3xl p-5 border-2 transition-all ${
                  unlocked
                    ? 'bg-white border-[#FFD65A] shadow-md'
                    : 'bg-white/75 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-sm shrink-0"
                    style={{ backgroundColor: unlocked ? ach.color : '#CBD5E1' }}
                  >
                    {renderIcon(ach.icon, 'w-7 h-7')}
                  </div>
                  <span
                    className={`text-xs font-extrabold ${
                      unlocked ? 'text-emerald-600' : 'text-slate-400'
                    }`}
                  >
                    {unlocked ? 'Terbuka!' : 'Terkunci'}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-slate-800 mt-4">
                  {ach.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {ach.description}
                </p>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1.5 tabular-nums">
                    <span>Progres</span>
                    <span>
                      {currentVal}/{ach.target}
                    </span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: unlocked ? '#65D69A' : '#55B9F5',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
