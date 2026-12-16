import React, { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Award,
  Crown,
  Globe2,
  LogIn,
  Medal,
  RefreshCw,
  Star,
  Trophy,
} from 'lucide-react';
import { LeaderboardEntry, PlayerProgress } from '../../types/game';
import { COUNTRIES } from '../../data/countries';
import { getLevelInfo } from '../../data/achievements';
import { fetchTopLeaderboard, syncLeaderboardEntry } from '../../services/leaderboard';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';

interface LeaderboardPageProps {
  progress: PlayerProgress;
  authUser: User | null;
  authLoading: boolean;
  onGoogleLogin: () => void;
}

export const LeaderboardPage: React.FC<LeaderboardPageProps> = ({
  progress,
  authUser,
  authLoading,
  onGoogleLogin,
}) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadBoard = useCallback(async () => {
    if (!authUser) return;
    setLoading(true);
    setError(null);
    try {
      await syncLeaderboardEntry(authUser.uid, progress).catch(() => {});
      const list = await fetchTopLeaderboard();
      setEntries(list);
    } catch {
      setError('Belum dapat memuat papan peringkat saat ini. Coba muat ulang sebentar lagi.');
    } finally {
      setLoading(false);
    }
  }, [authUser, progress]);

  useEffect(() => {
    if (authUser) {
      loadBoard();
    }
  }, [authUser, loadBoard]);

  const myLevel = getLevelInfo(progress.xp);
  const myRankIdx = authUser ? entries.findIndex((e) => e.ownerId === authUser.uid) : -1;

  const top3 = entries.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean) as LeaderboardEntry[];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-slate-800 flex items-center gap-2.5">
            <Trophy className="w-8 h-8 text-[#FFD65A] fill-[#FFD65A]" />
            Papan Peringkat Penjelajah
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Kumpulkan XP dari petualangan sejarah {COUNTRIES.length} negara dan mini games untuk naik peringkat!
          </p>
        </div>

        {authUser && (
          <button
            onClick={loadBoard}
            disabled={loading}
            className="game-btn-3d cursor-pointer px-4 py-2.5 rounded-2xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-700 font-display font-bold text-sm flex items-center gap-2 shadow-sm whitespace-nowrap self-start sm:self-auto"
          >
            <RefreshCw className={`w-4 h-4 text-[#55B9F5] ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Memuat...' : 'Perbarui Peringkat'}
          </button>
        )}
      </div>

      {/* My Current Card */}
      <div className="bg-gradient-to-r from-[#55B9F5] to-[#3B96DE] rounded-3xl p-5 sm:p-6 text-white shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/95 flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
            <ExplorerCharacter
              avatarId={progress.avatarId}
              mood="celebrating"
              size="sm"
              reduceMotion={progress.settings.reduceMotion}
            />
          </div>
          <div>
            <p className="text-xs font-extrabold text-sky-100 uppercase">Profil Penjelajahmu</p>
            <h2 className="font-display font-bold text-2xl">{progress.playerName}</h2>
            <p className="text-xs font-bold text-sky-100">
              Level {myLevel.level} · {myLevel.title}
              {myRankIdx >= 0 && ` · Peringkat #${myRankIdx + 1}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 tabular-nums">
          <div className="text-center">
            <p className="text-xs font-bold text-sky-100">Total XP</p>
            <p className="font-display font-bold text-2xl">{progress.xp}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-sky-100">Bintang</p>
            <p className="font-display font-bold text-2xl flex items-center gap-1 justify-center">
              <Star className="w-5 h-5 text-[#FFD65A] fill-[#FFD65A]" />
              {progress.stars}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-sky-100">Negara</p>
            <p className="font-display font-bold text-2xl">
              {progress.visitedCountries.length}/{COUNTRIES.length}
            </p>
          </div>
        </div>
      </div>

      {!authUser ? (
        <div className="bg-white rounded-3xl p-8 text-center shadow-sm border border-slate-200 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#FF9D50] flex items-center justify-center mx-auto">
            <Award className="w-9 h-9" />
          </div>
          <h2 className="font-display font-bold text-2xl text-slate-800">
            Masuk Google untuk Bergabung di Papan Peringkat!
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Dengan masuk menggunakan akun Google, skor XP, bintang, dan jumlah negara yang kamu kunjungi akan tampil aman (hanya nama panggilan & avatarmu) di Papan Peringkat Global.
          </p>
          <button
            onClick={onGoogleLogin}
            disabled={authLoading}
            className="game-btn-3d cursor-pointer px-6 py-3.5 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] text-white font-display font-bold text-base shadow-[0_4px_0_#C25E14] inline-flex items-center gap-2"
          >
            <LogIn className="w-5 h-5" />
            {authLoading ? 'Memproses...' : 'Masuk dengan Google'}
          </button>
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 text-center space-y-3">
          <p className="font-bold text-sm text-rose-700">{error}</p>
          <button
            onClick={loadBoard}
            className="px-4 py-2 rounded-xl bg-white border border-rose-200 text-xs font-extrabold text-rose-700 cursor-pointer"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <>
          {/* Top 3 Podium */}
          {podiumOrder.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              {podiumOrder.map((entry) => {
                const rank = entries.findIndex((e) => e.ownerId === entry.ownerId) + 1;
                const isFirst = rank === 1;
                const isMe = entry.ownerId === authUser.uid;
                const medalColors =
                  rank === 1
                    ? 'border-[#FFD65A] bg-gradient-to-b from-amber-50 to-white'
                    : rank === 2
                    ? 'border-slate-300 bg-gradient-to-b from-slate-50 to-white'
                    : 'border-orange-200 bg-gradient-to-b from-orange-50 to-white';

                return (
                  <div
                    key={entry.ownerId}
                    className={`rounded-3xl p-5 border-2 shadow-sm text-center flex flex-col items-center relative ${medalColors} ${
                      isFirst ? 'sm:py-7 shadow-md' : ''
                    } ${isMe ? 'ring-2 ring-[#55B9F5]' : ''}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-lg mb-2 shadow-sm ${
                        rank === 1
                          ? 'bg-[#FFD65A] text-amber-950'
                          : rank === 2
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-orange-200 text-orange-900'
                      }`}
                    >
                      {rank === 1 ? <Crown className="w-5 h-5" /> : `#${rank}`}
                    </div>

                    <ExplorerCharacter
                      avatarId={entry.avatarId}
                      mood={rank === 1 ? 'celebrating' : 'excited'}
                      size="sm"
                      reduceMotion={progress.settings.reduceMotion}
                    />

                    <h3 className="font-display font-bold text-lg text-slate-800 mt-2 truncate max-w-full">
                      {entry.playerName}
                      {isMe && ' (Kamu)'}
                    </h3>
                    <p className="text-xs font-bold text-slate-500">
                      Level {entry.level} · {entry.visitedCount}/{COUNTRIES.length} Negara
                    </p>
                    <p className="mt-2 font-display font-bold text-xl text-[#2589D8] tabular-nums">
                      {entry.xp} XP
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Full Ranking List */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-slate-800">
                25 Penjelajah Teratas
              </h2>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                {entries.length} pemain terdaftar
              </span>
            </div>

            {entries.length === 0 && !loading ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Belum ada data peringkat. Klik &quot;Perbarui Peringkat&quot; untuk mendaftarkan skormu!
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {entries.map((entry, idx) => {
                  const rank = idx + 1;
                  const isMe = entry.ownerId === authUser.uid;
                  return (
                    <div
                      key={entry.ownerId}
                      className={`px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 ${
                        isMe ? 'bg-sky-50/80' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 tabular-nums ${
                            rank === 1
                              ? 'bg-[#FFD65A] text-amber-950'
                              : rank === 2
                              ? 'bg-slate-200 text-slate-800'
                              : rank === 3
                              ? 'bg-orange-200 text-orange-900'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {rank <= 3 ? <Medal className="w-4 h-4" /> : rank}
                        </span>

                        <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center overflow-hidden shrink-0">
                          <ExplorerCharacter
                            avatarId={entry.avatarId}
                            mood="idle"
                            size="sm"
                            reduceMotion
                            className="scale-75"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="font-display font-bold text-base text-slate-800 truncate">
                            {entry.playerName}{' '}
                            {isMe && (
                              <span className="text-xs font-extrabold text-[#2589D8]">(Kamu)</span>
                            )}
                          </p>
                          <p className="text-xs font-bold text-slate-500 flex items-center gap-2">
                            <span>Lv.{entry.level}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <Globe2 className="w-3 h-3 text-emerald-500" />
                              {entry.visitedCount}/{COUNTRIES.length}
                            </span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              {entry.stars}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0 tabular-nums">
                        <p className="font-display font-bold text-lg text-[#2589D8]">
                          {entry.xp} XP
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
