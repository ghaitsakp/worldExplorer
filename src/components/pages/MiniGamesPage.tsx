import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  Compass,
  Flag,
  Landmark,
  Sparkles,
} from 'lucide-react';
import { COUNTRIES } from '../../data/countries';
import { PlayerProgress, QuizSessionResult } from '../../types/game';
import {
  FindCountryGame,
  GuessFlagGame,
  HistoryQuizGame,
} from '../minigames/FlagMapQuizGames';
import {
  CultureExplorerGame,
  MatchLandmarkGame,
  TimelineChallengeGame,
} from '../minigames/MatchAndTimelineGames';

export type ActiveMiniGameType =
  | null
  | 'guess-flag'
  | 'find-country'
  | 'history-quiz'
  | 'match-landmark'
  | 'timeline'
  | 'culture-explorer';

interface MiniGamesPageProps {
  progress: PlayerProgress;
  initialGame?: ActiveMiniGameType;
  initialCountryId?: string;
  onSound: (type: 'correct' | 'wrong' | 'click') => void;
  onOpenWW2?: () => void;
  onFinishMiniGame: (
    gameType: QuizSessionResult['gameType'],
    gameTitle: string,
    payload: {
      countryId?: string;
      score: number;
      total: number;
      guessedCountryIds?: string[];
      foundCountryIds?: string[];
      historyCorrectCount?: number;
      landmarksMatched?: number;
      timelineCompleted?: boolean;
      cultureCompleted?: boolean;
    }
  ) => void;
}

const GAME_CARDS = [
  {
    id: 'guess-flag' as const,
    title: 'Tebak Bendera',
    desc: 'Kenali warna dan lambang bendera berbagai negara di dunia.',
    icon: Flag,
    color: '#FF9D50',
  },
  {
    id: 'find-country' as const,
    title: 'Temukan Negara',
    desc: 'Uji kejelianmu menunjuk letak negara di peta dunia interaktif.',
    icon: Compass,
    color: '#55B9F5',
  },
  {
    id: 'history-quiz' as const,
    title: 'Kuis Sejarah',
    desc: 'Jawab pertanyaan seru tentang kerajaan, penemuan, dan tokoh sejarah.',
    icon: BookOpen,
    color: '#9A83F5',
  },
  {
    id: 'match-landmark' as const,
    title: 'Cocokkan Landmark',
    desc: 'Pasangkan bangunan terkenal dunia dengan negara asalnya.',
    icon: Landmark,
    color: '#65D69A',
  },
  {
    id: 'timeline' as const,
    title: 'Urutkan Linimasa',
    desc: 'Susun peristiwa bersejarah dunia dari masa paling kuno hingga modern.',
    icon: Clock,
    color: '#3B82F6',
  },
  {
    id: 'culture-explorer' as const,
    title: 'Penjelajah Budaya',
    desc: 'Tebak negara asal makanan khas, pakaian adat, dan tradisi unik!',
    icon: Sparkles,
    color: '#F59E0B',
  },
];

export const MiniGamesPage: React.FC<MiniGamesPageProps> = ({
  progress,
  initialGame = null,
  initialCountryId,
  onSound,
  onOpenWW2,
  onFinishMiniGame,
}) => {
  const [activeGame, setActiveGame] = useState<ActiveMiniGameType>(initialGame);
  const [quizCountryId, setQuizCountryId] = useState<string | undefined>(initialCountryId);

  if (activeGame === 'guess-flag') {
    return (
      <div className="px-4 py-6">
        <GuessFlagGame
          reduceMotion={progress.settings.reduceMotion}
          onSound={onSound}
          onExit={() => setActiveGame(null)}
          onComplete={(payload) => onFinishMiniGame('guess-flag', 'Tebak Bendera', payload)}
        />
      </div>
    );
  }

  if (activeGame === 'find-country') {
    return (
      <div className="px-4 py-6">
        <FindCountryGame
          reduceMotion={progress.settings.reduceMotion}
          onSound={onSound}
          onExit={() => setActiveGame(null)}
          onComplete={(payload) => onFinishMiniGame('find-country', 'Temukan Negara', payload)}
        />
      </div>
    );
  }

  if (activeGame === 'history-quiz') {
    const cName = COUNTRIES.find((c) => c.id === quizCountryId)?.name;
    return (
      <div className="px-4 py-6">
        <HistoryQuizGame
          countryId={quizCountryId}
          reduceMotion={progress.settings.reduceMotion}
          onSound={onSound}
          onExit={() => setActiveGame(null)}
          onComplete={(payload) =>
            onFinishMiniGame(
              'history-quiz',
              cName ? `Kuis Sejarah ${cName}` : 'Kuis Sejarah Dunia',
              { ...payload, countryId: quizCountryId }
            )
          }
        />
      </div>
    );
  }

  if (activeGame === 'match-landmark') {
    return (
      <div className="px-4 py-6">
        <MatchLandmarkGame
          onSound={onSound}
          onExit={() => setActiveGame(null)}
          onComplete={(payload) =>
            onFinishMiniGame('match-landmark', 'Cocokkan Landmark', payload)
          }
        />
      </div>
    );
  }

  if (activeGame === 'timeline') {
    return (
      <div className="px-4 py-6">
        <TimelineChallengeGame
          onSound={onSound}
          onExit={() => setActiveGame(null)}
          onComplete={(payload) =>
            onFinishMiniGame('timeline', 'Urutkan Linimasa', payload)
          }
        />
      </div>
    );
  }

  if (activeGame === 'culture-explorer') {
    return (
      <div className="px-4 py-6">
        <CultureExplorerGame
          onSound={onSound}
          onExit={() => setActiveGame(null)}
          onComplete={(payload) =>
            onFinishMiniGame('culture-explorer', 'Penjelajah Budaya', payload)
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-slate-800">
            Arena Mini Games Edukatif
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pilih permainan seru di bawah ini untuk meraih XP, Koin Emas, dan Lencana Prestasi!
          </p>
        </div>

        {/* Optional Country Filter for History Quiz */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-2xl border border-slate-200 shadow-sm">
          <label htmlFor="quiz-country-select" className="text-xs font-bold text-slate-500 whitespace-nowrap">
            Topik Kuis Sejarah:
          </label>
          <select
            id="quiz-country-select"
            value={quizCountryId || 'all'}
            onChange={(e) =>
              setQuizCountryId(e.target.value === 'all' ? undefined : e.target.value)
            }
            className="text-xs font-extrabold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
          >
            <option value="all">Semua Negara (Acak)</option>
            {COUNTRIES.map((c) => (
              <option key={c.id} value={c.id}>
                Khusus {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {GAME_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-sm mb-4"
                  style={{ backgroundColor: card.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h2 className="font-display font-bold text-xl text-slate-800">{card.title}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{card.desc}</p>
              </div>

              <button
                onClick={() => {
                  onSound('click');
                  setActiveGame(card.id);
                }}
                className="mt-6 w-full game-btn-3d cursor-pointer py-3 px-4 rounded-2xl text-white font-display font-bold text-base shadow-[0_4px_0_rgba(15,23,42,0.2)]"
                style={{ backgroundColor: card.color }}
              >
                Mainkan Sekarang
              </button>
            </div>
          );
        })}
      </div>

      {onOpenWW2 && (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold text-[#9A83F5]">Topik Sejarah Khusus · 1914–1945</p>
            <h2 className="font-display font-bold text-xl text-slate-800 mt-0.5">
              Petualangan &amp; Kuis Sejarah Perang Dunia I &amp; II
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Pelajari 11 bab kisah PD I &amp; II (1914–1945), Marie Curie, Cher Ami, Enigma, Proklamasi 1945, dan uji skormu di dua kuis!
            </p>
          </div>
          <button
            onClick={() => {
              onSound('click');
              onOpenWW2();
            }}
            className="game-btn-3d cursor-pointer px-6 py-3.5 rounded-2xl bg-[#9A83F5] hover:bg-[#866ce8] text-white font-display font-bold text-sm sm:text-base shadow-[0_4px_0_#6C52D3] whitespace-nowrap shrink-0"
          >
            Buka Sejarah PD I &amp; II
          </button>
        </div>
      )}
    </div>
  );
};
