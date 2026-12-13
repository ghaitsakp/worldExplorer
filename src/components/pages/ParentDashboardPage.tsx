import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Clock,
  Globe2,
  Lock,
  ShieldCheck,
  Trash2,
  Unlock,
} from 'lucide-react';
import { COUNTRIES } from '../../data/countries';
import { PlayerProgress } from '../../types/game';
import { CountryFlag } from '../visuals/CountryFlag';

interface ParentDashboardPageProps {
  progress: PlayerProgress;
  onUpdateSettings: (patch: Partial<PlayerProgress['settings']>) => void;
  onResetProgress: () => void;
}

export const ParentDashboardPage: React.FC<ParentDashboardPageProps> = ({
  progress,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const [gateError, setGateError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Parent verification math challenge
  const challenge = useMemo(() => {
    const a = 6 + Math.floor(Math.random() * 4); // 6-9
    const b = 4 + Math.floor(Math.random() * 5); // 4-8
    const c = 3 + Math.floor(Math.random() * 6); // 3-8
    return { a, b, c, expected: a * b + c };
  }, []);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(answerInput.trim()) === challenge.expected) {
      setUnlocked(true);
      setGateError('');
    } else {
      setGateError('Jawaban belum tepat. Area ini khusus untuk orang tua/wali.');
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-slate-200 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#9A83F5] text-white flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-slate-800">
              Verifikasi Orang Tua
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Selesaikan soal hitung berikut untuk membuka Dashboard Orang Tua.
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100">
              <p className="font-display font-bold text-2xl text-purple-900 tabular-nums">
                ({challenge.a} × {challenge.b}) + {challenge.c} = ?
              </p>
            </div>
            <input
              type="number"
              value={answerInput}
              onChange={(e) => {
                setAnswerInput(e.target.value);
                if (gateError) setGateError('');
              }}
              placeholder="Masukkan hasil angka..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#9A83F5] focus:outline-none text-center font-bold text-lg tabular-nums"
            />
            {gateError && <p className="text-xs font-bold text-rose-600">{gateError}</p>}
            <button
              type="submit"
              className="w-full game-btn-3d cursor-pointer py-3.5 rounded-2xl bg-[#9A83F5] hover:bg-[#866ce8] text-white font-display font-bold text-base shadow-[0_4px_0_#6C52D3] flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              Buka Dashboard Orang Tua
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalMinutes = Math.floor(progress.totalLearningSeconds / 60);
  const totalRemainderSec = progress.totalLearningSeconds % 60;
  const accuracy =
    progress.totalQuizQuestions > 0
      ? Math.round((progress.correctQuizAnswers / progress.totalQuizQuestions) * 100)
      : 0;

  // Build last 7 days chart from dailySeconds
  const last7Days = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    const label = d.toLocaleDateString('id-ID', { weekday: 'short' });
    const mins = Math.round((progress.dailySeconds[key] || 0) / 60);
    return { key, label, mins };
  });
  const maxMins = Math.max(10, ...last7Days.map((d) => d.mins));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold text-[#9A83F5] flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Area Terverifikasi Orang Tua
          </p>
          <h1 className="font-display font-bold text-3xl text-slate-800">
            Laporan Belajar {progress.playerName}
          </h1>
        </div>
        <button
          onClick={() => {
            setUnlocked(false);
            setAnswerInput('');
          }}
          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center gap-1.5"
        >
          <Lock className="w-3.5 h-3.5" />
          Kunci Kembali
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#55B9F5]" /> Total Waktu Belajar
          </p>
          <p className="font-display font-bold text-2xl text-slate-800 mt-1 tabular-nums">
            {totalMinutes}m {totalRemainderSec}d
          </p>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Globe2 className="w-3.5 h-3.5 text-[#65D69A]" /> Negara Dieksplorasi
          </p>
          <p className="font-display font-bold text-2xl text-slate-800 mt-1 tabular-nums">
            {progress.visitedCountries.length} / 10
          </p>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5 text-[#9A83F5]" /> Bab Sejarah Selesai
          </p>
          <p className="font-display font-bold text-2xl text-slate-800 mt-1 tabular-nums">
            {progress.completedChapters.length} Bab
          </p>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <BarChart3 className="w-3.5 h-3.5 text-[#FF9D50]" /> Akurasi Kuis
          </p>
          <p className="font-display font-bold text-2xl text-slate-800 mt-1 tabular-nums">
            {accuracy}% ({progress.correctQuizAnswers}/{progress.totalQuizQuestions})
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Summary Chart + Country Breakdown */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h2 className="font-display font-bold text-xl text-slate-800 mb-4">
              Ringkasan Belajar Mingguan (Menit)
            </h2>
            <div className="grid grid-cols-7 gap-2 items-end h-44 pt-4">
              {last7Days.map((day) => {
                const hPct = Math.max(8, Math.round((day.mins / maxMins) * 100));
                return (
                  <div key={day.key} className="flex flex-col items-center h-full justify-end gap-1.5">
                    <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                      {day.mins}m
                    </span>
                    <div className="w-full max-w-[34px] flex-1 flex items-end">
                      <div
                        className="w-full rounded-t-xl bg-[#55B9F5] transition-all"
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-600">{day.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h2 className="font-display font-bold text-xl text-slate-800 mb-4">
              Progres per Negara
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COUNTRIES.map((c) => {
                const visited = progress.visitedCountries.includes(c.id);
                const chDone = c.chapters.filter((ch) =>
                  progress.completedChapters.includes(`${c.id}:${ch.id}`)
                ).length;
                return (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <CountryFlag countryId={c.id} size="xs" />
                      <div>
                        <p className="font-bold text-sm text-slate-800">{c.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {visited ? 'Sudah dikunjungi' : 'Belum dikunjungi'}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-purple-700 tabular-nums">
                      {chDone}/{c.chapters.length} Bab
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Screen-Time & Accessibility Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
            <h2 className="font-display font-bold text-xl text-slate-800">
              Pengaturan Waktu Layar & Aksesibilitas
            </h2>

            <div>
              <label
                htmlFor="screentime-select"
                className="block text-sm font-bold text-slate-700 mb-2"
              >
                Batas Waktu Belajar Harian
              </label>
              <select
                id="screentime-select"
                value={progress.settings.dailyScreenTimeLimitMinutes}
                onChange={(e) =>
                  onUpdateSettings({ dailyScreenTimeLimitMinutes: Number(e.target.value) })
                }
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 font-bold text-sm text-slate-800"
              >
                <option value={15}>15 Menit per hari</option>
                <option value={30}>30 Menit per hari (Disarankan)</option>
                <option value={45}>45 Menit per hari</option>
                <option value={60}>60 Menit per hari</option>
                <option value={0}>Tanpa batas pengingat</option>
              </select>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  key: 'backgroundMusic' as const,
                  label: 'Musik Latar Petualangan',
                  val: progress.settings.backgroundMusic,
                },
                {
                  key: 'soundEffects' as const,
                  label: 'Efek Suara Permainan',
                  val: progress.settings.soundEffects,
                },
                {
                  key: 'narrationVoice' as const,
                  label: 'Narasi Suara Cerita Sejarah',
                  val: progress.settings.narrationVoice,
                },
                {
                  key: 'reduceMotion' as const,
                  label: 'Kurangi Animasi (Reduce Motion)',
                  val: progress.settings.reduceMotion,
                },
                {
                  key: 'largeText' as const,
                  label: 'Ukuran Teks Lebih Besar',
                  val: progress.settings.largeText,
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 cursor-pointer"
                >
                  <span className="text-sm font-bold text-slate-700">{item.label}</span>
                  <input
                    type="checkbox"
                    checked={item.val}
                    onChange={(e) => onUpdateSettings({ [item.key]: e.target.checked })}
                    className="w-5 h-5 accent-[#55B9F5] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Child Safety & Privacy Notice */}
          <div className="bg-emerald-50 rounded-3xl p-5 border border-emerald-200 space-y-2">
            <h3 className="font-display font-bold text-base text-emerald-900">
              Keamanan & Privasi Anak
            </h3>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Progres belajar disimpan secara pribadi (lokal atau terikat eksklusif pada akun Google milik sendiri). WORLD EXPLORER tidak menampilkan iklan bertarget, tidak memiliki fitur obrolan bebas antar pengguna, dan tidak membagikan data anak ke pihak luar.
            </p>
          </div>

          {/* Reset Progress */}
          <div className="bg-white rounded-3xl p-5 border border-rose-200 space-y-3">
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="w-full py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Reset Semua Progres Belajar
              </button>
            ) : (
              <div className="space-y-3 text-center">
                <p className="text-xs font-bold text-rose-800">
                  Yakin ingin menghapus seluruh XP, koin, dan progres negara?
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 font-bold text-xs text-slate-700 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    onClick={() => {
                      setConfirmReset(false);
                      onResetProgress();
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-rose-600 font-bold text-xs text-white cursor-pointer"
                  >
                    Ya, Reset Sekarang
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
