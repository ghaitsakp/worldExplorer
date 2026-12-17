import React from 'react';
import {
  Atom,
  Award,
  BookMarked,
  BookOpen,
  Cloud,
  Coins,
  Compass,
  Gamepad2,
  Home,
  LogIn,
  Music,
  Settings,
  ShieldCheck,
  Star,
  Trophy,
  VolumeX,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { PageId, PlayerProgress } from '../../types/game';
import { COUNTRIES } from '../../data/countries';
import { getLevelInfo } from '../../data/achievements';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { PWAInstallButton } from '../pwa/PWAInstallControls';

interface AppShellProps {
  currentPage: PageId;
  progress: PlayerProgress;
  onNavigate: (page: PageId) => void;
  onToggleMusic: () => void;
  screenTimeExceeded: boolean;
  onDismissScreenTime: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: PageId;
  label: string;
  mobileLabel?: string;
  hideOnMobileBar?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Beranda', icon: Home },
  { id: 'world-map', label: 'Peta Dunia', mobileLabel: 'Dunia', icon: Compass },
  { id: 'ww2', label: 'Sejarah PD I & II', mobileLabel: 'Sejarah', icon: BookOpen },
  { id: 'science', label: 'Sains', icon: Atom },
  { id: 'minigames', label: 'Mini Games', mobileLabel: 'Games', icon: Gamepad2 },
  { id: 'leaderboard', label: 'Peringkat', icon: Trophy },
  { id: 'collection', label: 'Koleksi', hideOnMobileBar: true, icon: BookMarked },
  { id: 'achievements', label: 'Prestasi', hideOnMobileBar: true, icon: Award },
];

export const AppShell: React.FC<AppShellProps> = ({
  currentPage,
  progress,
  onNavigate,
  onToggleMusic,
  screenTimeExceeded,
  onDismissScreenTime,
  children,
}) => {
  const levelInfo = getLevelInfo(progress.xp);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F9FF]">
      {/* Top Bar following strict 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          onClick={() => onNavigate('home')}
          className="font-display font-bold text-xl tracking-tight text-[#2589D8] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
        >
          WORLD EXPLORER
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-bold text-slate-600">
          {NAV_ITEMS.map((item) => {
            const active =
              currentPage === item.id ||
              (item.id === 'world-map' && (currentPage === 'country' || currentPage === 'history')) ||
              (item.id === 'minigames' && currentPage === 'quiz-results');
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 transition-colors ${
                  active
                    ? 'text-[#2589D8] border-[#55B9F5]'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary player action / utility */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-3 text-xs font-extrabold text-slate-700 tabular-nums mr-1">
            <span className="inline-flex items-center gap-1 text-amber-600">
              <Coins className="w-4 h-4 text-[#FFD65A] fill-[#FFD65A]" />
              {progress.coins}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-purple-600">
              <Star className="w-4 h-4 text-[#9A83F5] fill-[#9A83F5]" />
              Lv.{levelInfo.level}
            </span>
          </div>

          <button
            onClick={onToggleMusic}
            aria-label={progress.settings.backgroundMusic ? 'Matikan Musik Latar' : 'Nyalakan Musik Latar'}
            title={progress.settings.backgroundMusic ? 'Musik Latar: Aktif' : 'Musik Latar: Mati'}
            className={`p-2 rounded-xl cursor-pointer transition-colors ${
              progress.settings.backgroundMusic
                ? 'bg-amber-50 text-[#FF9D50] hover:bg-amber-100'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            {progress.settings.backgroundMusic ? (
              <Music className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </button>

          <button
            onClick={() => onNavigate('settings')}
            aria-label="Pengaturan"
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>

          <PWAInstallButton variant="header" />

          <button
            onClick={() => onNavigate('parent')}
            className="px-3.5 py-2 rounded-xl bg-[#9A83F5] hover:bg-[#866ce8] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 shadow-sm transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            Orang Tua
          </button>
        </div>
      </header>

      {/* Screen-time friendly reminder banner */}
      {screenTimeExceeded && (
        <div className="bg-[#FFD65A] text-slate-900 px-4 py-2.5 text-sm font-bold flex flex-wrap items-center justify-center gap-3 border-b border-amber-300">
          <span>
            Waktunya istirahat sejenak, {progress.playerName}! Kamu sudah belajar{' '}
            {progress.settings.dailyScreenTimeLimitMinutes} menit hari ini.
          </span>
          <button
            onClick={onDismissScreenTime}
            className="px-3 py-1 rounded-lg bg-white text-slate-800 text-xs font-extrabold cursor-pointer shadow-sm"
          >
            Mengerti
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-8">{children}</main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-1.5 py-1.5 flex items-center justify-around">
        {NAV_ITEMS.filter((item) => !item.hideOnMobileBar).map((item) => {
          const Icon = item.icon;
          const active =
            currentPage === item.id ||
            (item.id === 'world-map' && (currentPage === 'country' || currentPage === 'history'));
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center px-2 py-1 rounded-xl text-[11px] font-bold cursor-pointer min-w-[52px] ${
                active ? 'text-[#2589D8] bg-sky-50' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="whitespace-nowrap">{item.mobileLabel || item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

// Explorer header card on Home with Google Auth status/button
export const ExplorerIdentityRow: React.FC<{
  progress: PlayerProgress;
  authUser: User | null;
  authLoading: boolean;
  onGoogleLogin: () => void;
}> = ({ progress, authUser, authLoading, onGoogleLogin }) => {
  const levelInfo = getLevelInfo(progress.xp);
  const xpSpan = Math.max(1, levelInfo.nextXp - levelInfo.minXp);
  const xpInLevel = Math.max(0, progress.xp - levelInfo.minXp);
  const pct = Math.min(100, Math.round((xpInLevel / xpSpan) * 100));

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200">
      <div className="flex items-center gap-3.5">
        <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center overflow-hidden shrink-0">
          <ExplorerCharacter
            avatarId={progress.avatarId}
            mood="idle"
            size="sm"
            reduceMotion={progress.settings.reduceMotion}
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-600">
            <span>
              Level {levelInfo.level} · {levelInfo.title}
            </span>
            {authUser && (
              <>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-600">
                  <Cloud className="w-3.5 h-3.5" /> Tersinkronisasi Google
                </span>
              </>
            )}
          </div>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-800">
            Halo, {progress.playerName}!
          </h2>
          <div className="mt-1.5 flex items-center gap-2.5">
            <div className="w-36 sm:w-48 h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#55B9F5] to-[#65D69A] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-slate-600 tabular-nums">
              {progress.xp} / {levelInfo.nextXp} XP
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:gap-6 px-2">
        <div className="text-center">
          <p className="text-xs font-bold text-slate-500">Koin Emas</p>
          <p className="font-display font-bold text-xl text-amber-600 tabular-nums flex items-center justify-center gap-1">
            <Coins className="w-5 h-5 text-[#FFD65A] fill-[#FFD65A]" />
            {progress.coins}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs font-bold text-slate-500">Bintang</p>
          <p className="font-display font-bold text-xl text-purple-600 tabular-nums flex items-center justify-center gap-1">
            <Star className="w-5 h-5 text-[#9A83F5] fill-[#9A83F5]" />
            {progress.stars}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs font-bold text-slate-500">Negara</p>
          <p className="font-display font-bold text-xl text-emerald-600 tabular-nums">
            {progress.visitedCountries.length}/{COUNTRIES.length}
          </p>
        </div>

        {!authUser && (
          <button
            onClick={onGoogleLogin}
            disabled={authLoading}
            className="game-btn-3d cursor-pointer px-4 py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[#2589D8] font-display font-bold text-xs flex items-center gap-1.5 whitespace-nowrap"
          >
            <LogIn className="w-4 h-4" />
            {authLoading ? 'Memproses...' : 'Masuk Google'}
          </button>
        )}
      </div>
    </div>
  );
};
