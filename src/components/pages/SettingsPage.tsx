import React from 'react';
import {
  Accessibility,
  Cloud,
  LogIn,
  LogOut,
  Music,
  RotateCcw,
  ShieldCheck,
  UserCog,
  Volume2,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { PageId, PlayerProgress } from '../../types/game';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { PWAInstallButton } from '../pwa/PWAInstallControls';

interface SettingsPageProps {
  progress: PlayerProgress;
  authUser: User | null;
  authLoading: boolean;
  authError: string | null;
  onGoogleLogin: () => void;
  onGoogleLogout: () => void;
  onUpdateSettings: (patch: Partial<PlayerProgress['settings']>) => void;
  onNavigate: (page: PageId) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  progress,
  authUser,
  authLoading,
  authError,
  onGoogleLogin,
  onGoogleLogout,
  onUpdateSettings,
  onNavigate,
}) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div>
        <h1 className="font-display font-bold text-3xl text-slate-800">Pengaturan</h1>
        <p className="text-sm text-slate-600 mt-1">
          Kelola akun Google, musik latar, suara, dan profil penjelajahmu.
        </p>
      </div>

      {/* Google Account & Cloud Sync Card */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {authUser?.photoURL ? (
              <img
                src={authUser.photoURL}
                alt={authUser.displayName || 'Foto Profil Google'}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
              />
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#2589D8] flex items-center justify-center">
                <Cloud className="w-6 h-6" />
              </div>
            )}
            <div>
              <p className="text-xs font-extrabold text-[#2589D8]">
                {authUser ? 'Akun Google Terhubung' : 'Mode Lokal (Belum Masuk)'}
              </p>
              <h2 className="font-display font-bold text-lg text-slate-800">
                {authUser ? authUser.displayName || 'Pengguna Google' : 'Simpan Progres ke Cloud'}
              </h2>
              <p className="text-xs text-slate-500">
                {authUser
                  ? authUser.email
                  : 'Masuk dengan Google agar XP, koin, dan koleksimu aman lintas perangkat.'}
              </p>
            </div>
          </div>

          {authUser ? (
            <button
              onClick={onGoogleLogout}
              disabled={authLoading}
              className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold cursor-pointer flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" />
              Keluar Akun
            </button>
          ) : (
            <button
              onClick={onGoogleLogin}
              disabled={authLoading}
              className="game-btn-3d cursor-pointer px-5 py-2.5 rounded-xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white text-xs font-extrabold shadow-[0_3px_0_#2589D8] flex items-center gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              {authLoading ? 'Menghubungkan...' : 'Masuk dengan Google'}
            </button>
          )}
        </div>
        {authError && (
          <p className="text-xs font-bold text-rose-600 bg-rose-50 p-2.5 rounded-xl">
            {authError}
          </p>
        )}
      </div>

      {/* Install PWA Card */}
      <PWAInstallButton variant="card" />

      {/* Explorer Profile Card */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <ExplorerCharacter
            avatarId={progress.avatarId}
            mood="idle"
            size="sm"
            reduceMotion={progress.settings.reduceMotion}
          />
          <div>
            <p className="text-xs font-bold text-slate-500">Profil Penjelajah Aktif</p>
            <h2 className="font-display font-bold text-xl text-slate-800">
              {progress.playerName}
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('character-select')}
            className="px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-extrabold cursor-pointer flex items-center gap-1.5"
          >
            <UserCog className="w-4 h-4" />
            Ganti Karakter / Nama
          </button>
          <button
            onClick={() => onNavigate('onboarding')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            Lihat Panduan Awal
          </button>
        </div>
      </div>

      {/* Audio, Music & Accessibility */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-[#55B9F5]" /> Musik & Audio
        </h2>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-amber-50/70 border border-amber-100 cursor-pointer">
          <div className="flex items-start gap-3">
            <Music className="w-5 h-5 text-[#FF9D50] mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-sm text-slate-800">Musik Latar Petualangan</p>
              <p className="text-xs text-slate-500">
                Melodi ceria bernuansa petualangan yang lembut selama bermain.
              </p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={progress.settings.backgroundMusic}
            onChange={(e) => onUpdateSettings({ backgroundMusic: e.target.checked })}
            className="w-5 h-5 accent-[#FF9D50] cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer">
          <div>
            <p className="font-bold text-sm text-slate-800">Efek Suara Permainan</p>
            <p className="text-xs text-slate-500">Suara koin, lonceng jawaban benar, dan animasi pesawat.</p>
          </div>
          <input
            type="checkbox"
            checked={progress.settings.soundEffects}
            onChange={(e) => onUpdateSettings({ soundEffects: e.target.checked })}
            className="w-5 h-5 accent-[#55B9F5] cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer">
          <div>
            <p className="font-bold text-sm text-slate-800">Tombol Bacakan Cerita Sejarah</p>
            <p className="text-xs text-slate-500">Menampilkan tombol suara Bahasa Indonesia pada halaman cerita sejarah.</p>
          </div>
          <input
            type="checkbox"
            checked={progress.settings.narrationVoice}
            onChange={(e) => onUpdateSettings({ narrationVoice: e.target.checked })}
            className="w-5 h-5 accent-[#55B9F5] cursor-pointer"
          />
        </label>

        <h2 className="font-display font-bold text-xl text-slate-800 flex items-center gap-2 pt-3">
          <Accessibility className="w-5 h-5 text-[#65D69A]" /> Aksesibilitas
        </h2>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer">
          <div>
            <p className="font-bold text-sm text-slate-800">Kurangi Animasi (Reduce Motion)</p>
            <p className="text-xs text-slate-500">Mengurangi gerakan animasi untuk kenyamanan mata.</p>
          </div>
          <input
            type="checkbox"
            checked={progress.settings.reduceMotion}
            onChange={(e) => onUpdateSettings({ reduceMotion: e.target.checked })}
            className="w-5 h-5 accent-[#65D69A] cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 cursor-pointer">
          <div>
            <p className="font-bold text-sm text-slate-800">Ukuran Teks Lebih Besar</p>
            <p className="text-xs text-slate-500">Memperbesar teks agar lebih mudah dibaca.</p>
          </div>
          <input
            type="checkbox"
            checked={progress.settings.largeText}
            onChange={(e) => onUpdateSettings({ largeText: e.target.checked })}
            className="w-5 h-5 accent-[#65D69A] cursor-pointer"
          />
        </label>
      </div>

      {/* Parent Dashboard Link */}
      <button
        onClick={() => onNavigate('parent')}
        className="w-full p-5 rounded-3xl bg-purple-50 hover:bg-purple-100 border border-purple-200 flex items-center justify-between cursor-pointer transition-colors"
      >
        <div className="text-left">
          <p className="font-display font-bold text-lg text-purple-900">
            Dashboard Orang Tua
          </p>
          <p className="text-xs text-purple-700">
            Pantau waktu belajar, skor kuis, dan atur batas waktu layar harian.
          </p>
        </div>
        <ShieldCheck className="w-7 h-7 text-[#9A83F5]" />
      </button>
    </div>
  );
};
