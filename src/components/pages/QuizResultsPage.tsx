import React from 'react';
import { motion } from 'motion/react';
import { Award, Coins, Compass, RotateCcw, Sparkles, Star } from 'lucide-react';
import { PlayerProgress, QuizSessionResult } from '../../types/game';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { ACHIEVEMENTS } from '../../data/achievements';

interface QuizResultsPageProps {
  result: QuizSessionResult;
  progress: PlayerProgress;
  onPlayAgain: () => void;
  onBackToMiniGames: () => void;
  onGoToMap: () => void;
}

export const QuizResultsPage: React.FC<QuizResultsPageProps> = ({
  result,
  progress,
  onPlayAgain,
  onBackToMiniGames,
  onGoToMap,
}) => {
  const accuracy = Math.round((result.score / Math.max(1, result.total)) * 100);
  const isGreat = accuracy >= 60;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={progress.settings.reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-sky-100 text-center space-y-6"
      >
        <div>
          <p className="text-xs font-extrabold text-[#9A83F5] uppercase tracking-wide">
            {result.gameTitle}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-800 mt-1">
            {isGreat ? 'Petualangan Sukses!' : 'Usaha yang Bagus!'}
          </h1>
        </div>

        {/* Stars */}
        <div className="flex items-center justify-center gap-3">
          {[1, 2, 3].map((starNum) => {
            const earned = starNum <= result.starsEarned;
            return (
              <Star
                key={starNum}
                className={`w-11 h-11 transition-transform ${
                  earned
                    ? 'text-[#FFD65A] fill-[#FFD65A] drop-shadow-sm scale-105'
                    : 'text-slate-200 fill-slate-100'
                }`}
              />
            );
          })}
        </div>

        <ExplorerCharacter
          avatarId={progress.avatarId}
          mood={isGreat ? 'celebrating' : 'excited'}
          size="lg"
          reduceMotion={progress.settings.reduceMotion}
          speechBubble={
            isGreat
              ? `Keren, ${progress.playerName}! Pengetahuan duniamu makin luas!`
              : 'Jangan menyerah! Ayo coba lagi agar bintangmu penuh!'
          }
        />

        {/* Score & Rewards */}
        <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <div>
            <p className="text-xs font-bold text-slate-500">Skor Benar</p>
            <p className="font-display font-bold text-2xl text-slate-800 tabular-nums">
              {result.score}/{result.total}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">XP Diperoleh</p>
            <p className="font-display font-bold text-2xl text-[#2589D8] tabular-nums flex items-center justify-center gap-1">
              <Sparkles className="w-5 h-5 text-[#55B9F5]" />+{result.xpEarned}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Koin Emas</p>
            <p className="font-display font-bold text-2xl text-amber-600 tabular-nums flex items-center justify-center gap-1">
              <Coins className="w-5 h-5 text-[#FFD65A] fill-[#FFD65A]" />+{result.coinsEarned}
            </p>
          </div>
        </div>

        {result.alreadyMasteredNotice && (
          <p className="text-xs font-bold text-slate-500 bg-amber-50 p-3 rounded-xl border border-amber-200">
            Aktivitas ini sudah pernah kamu kuasai sebelumnya, jadi hadiah utama hanya diberikan satu kali. Coba negara atau mini-game lain untuk panen XP baru!
          </p>
        )}

        {result.newlyUnlockedBadges.length > 0 && (
          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
            <p className="font-display font-bold text-base text-purple-900 flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-[#9A83F5]" />
              Lencana Baru Terbuka!
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {result.newlyUnlockedBadges.map((id) => {
                const def = ACHIEVEMENTS.find((a) => a.id === id);
                return (
                  <span
                    key={id}
                    className="px-3 py-1 rounded-xl bg-white text-xs font-extrabold text-purple-800 shadow-sm"
                  >
                    {def?.title || id}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onPlayAgain}
            className="flex-1 game-btn-3d cursor-pointer py-3.5 px-5 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] text-white font-display font-bold text-base shadow-[0_4px_0_#C25E14] flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Main Lagi
          </button>
          <button
            onClick={onBackToMiniGames}
            className="flex-1 game-btn-3d cursor-pointer py-3.5 px-5 rounded-2xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white font-display font-bold text-base shadow-[0_4px_0_#2589D8]"
          >
            Pilih Mini Game Lain
          </button>
          <button
            onClick={onGoToMap}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-display font-bold text-base cursor-pointer flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4" />
            Peta Dunia
          </button>
        </div>
      </motion.div>
    </div>
  );
};
