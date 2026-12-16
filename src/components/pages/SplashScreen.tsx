import React from 'react';
import { motion } from 'motion/react';
import { Compass, LogIn, Music, Sparkles, VolumeX } from 'lucide-react';
import { User } from 'firebase/auth';
import { AnimatedGlobe } from '../visuals/AnimatedGlobe';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { PWAInstallButton } from '../pwa/PWAInstallControls';
import { COUNTRIES } from '../../data/countries';
import { AvatarId } from '../../types/game';

interface SplashScreenProps {
  avatarId: AvatarId;
  hasCompletedOnboarding: boolean;
  reduceMotion: boolean;
  backgroundMusic: boolean;
  authUser: User | null;
  authLoading: boolean;
  authError: string | null;
  onToggleMusic: () => void;
  onGoogleLogin: () => void;
  onStart: () => void;
  onContinueDirect: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  avatarId,
  hasCompletedOnboarding,
  reduceMotion,
  backgroundMusic,
  authUser,
  authLoading,
  authError,
  onToggleMusic,
  onGoogleLogin,
  onStart,
  onContinueDirect,
}) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#55B9F5] via-[#87D4FF] to-[#E6F7FF] flex flex-col items-center justify-center px-4 py-8">
      {/* Top-left PWA Install Button */}
      <div className="absolute top-4 left-4 z-20">
        <PWAInstallButton variant="header" />
      </div>

      {/* Top-right Music Toggle */}
      <button
        onClick={onToggleMusic}
        aria-label={backgroundMusic ? 'Matikan Musik Latar' : 'Nyalakan Musik Latar'}
        className="absolute top-4 right-4 z-20 px-3.5 py-2 rounded-2xl bg-white/90 hover:bg-white text-slate-700 font-bold text-xs shadow-md flex items-center gap-1.5 cursor-pointer"
      >
        {backgroundMusic ? (
          <>
            <Music className="w-4 h-4 text-[#FF9D50]" />
            <span>Musik Aktif</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-slate-400" />
            <span>Musik Mati</span>
          </>
        )}
      </button>

      {/* Drifting Cartoon Clouds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-10 left-[6%] opacity-85 ${reduceMotion ? '' : 'animate-cloud-drift'}`}>
          <svg width="130" height="60" viewBox="0 0 130 60">
            <circle cx="32" cy="34" r="20" fill="#FFFFFF" />
            <circle cx="60" cy="24" r="24" fill="#FFFFFF" />
            <circle cx="92" cy="34" r="19" fill="#FFFFFF" />
            <rect x="28" y="34" width="68" height="20" rx="10" fill="#FFFFFF" />
          </svg>
        </div>
        <div className={`absolute top-24 right-[8%] opacity-80 ${reduceMotion ? '' : 'animate-cloud-drift'}`}>
          <svg width="110" height="52" viewBox="0 0 110 52">
            <circle cx="28" cy="30" r="16" fill="#FFFFFF" />
            <circle cx="52" cy="22" r="20" fill="#FFFFFF" />
            <circle cx="78" cy="30" r="15" fill="#FFFFFF" />
            <rect x="24" y="30" width="58" height="16" rx="8" fill="#FFFFFF" />
          </svg>
        </div>
        <svg viewBox="0 0 1440 200" className="absolute bottom-0 left-0 w-full h-32 md:h-44" preserveAspectRatio="none">
          <path d="M0,120 Q360,20 720,100 T1440,80 L1440,200 L0,200 Z" fill="#65D69A" />
          <path d="M0,150 Q420,90 880,140 T1440,120 L1440,200 L0,200 Z" fill="#34C77B" />
        </svg>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        <div className="inline-flex items-center gap-2.5 bg-white/95 px-5 py-2 rounded-full shadow-md border-2 border-[#FFD65A] mb-4">
          <Compass className="w-5 h-5 text-[#FF9D50]" />
          <span className="font-display font-bold text-sm tracking-wide text-slate-700">
            PETUALANGAN EDUKASI ANAK
          </span>
        </div>

        <h1
          className="font-display font-bold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white drop-shadow-[0_4px_0_rgba(15,23,42,0.18)]"
          style={{ textWrap: 'balance' }}
        >
          WORLD EXPLORER
        </h1>
        <p className="mt-2 text-lg sm:text-2xl font-bold text-slate-800 bg-white/75 backdrop-blur-sm px-5 py-1.5 rounded-2xl shadow-sm">
          Jelajahi Dunia, Temukan Sejarah!
        </p>

        <div className="mt-6 mb-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <AnimatedGlobe size={235} reduceMotion={reduceMotion} showPlane />
          <div className="flex flex-col items-center">
            <ExplorerCharacter
              avatarId={avatarId}
              mood="excited"
              size="lg"
              reduceMotion={reduceMotion}
              speechBubble={
                authUser
                  ? `Selamat datang kembali, ${authUser.displayName?.split(' ')[0] || 'Penjelajah'}!`
                  : `Halo teman! Ayo keliling ${COUNTRIES.length} negara dan ungkap rahasia sejarah!`
              }
            />
          </div>
        </div>

        {/* Main CTA & Google Auth */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
          <button
            onClick={onStart}
            className="game-btn-3d cursor-pointer px-8 py-4 rounded-2xl bg-[#FF9D50] hover:bg-[#ff8d35] text-white font-display font-bold text-xl shadow-[0_6px_0_#C25E14] flex items-center gap-3 whitespace-nowrap"
          >
            <Sparkles className="w-6 h-6" />
            MULAI PETUALANGAN
          </button>

          {!authUser ? (
            <button
              onClick={onGoogleLogin}
              disabled={authLoading}
              className="game-btn-3d cursor-pointer px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 disabled:opacity-70 text-slate-800 font-display font-bold text-lg shadow-[0_6px_0_#CBD5E1] flex items-center gap-2.5 whitespace-nowrap"
            >
              <LogIn className="w-5 h-5 text-[#2589D8]" />
              {authLoading ? 'Menghubungkan...' : 'Masuk dengan Google'}
            </button>
          ) : (
            hasCompletedOnboarding && (
              <button
                onClick={onContinueDirect}
                className="game-btn-3d cursor-pointer px-6 py-4 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-lg shadow-[0_6px_0_#2EA065] whitespace-nowrap"
              >
                Lanjut ke Beranda
              </button>
            )
          )}
        </div>

        {authUser && (
          <p className="mt-3 text-xs font-extrabold text-slate-800 bg-white/80 px-4 py-1.5 rounded-xl">
            Masuk sebagai {authUser.displayName || authUser.email} · Progres tersimpan di akun Google
          </p>
        )}

        {authError && (
          <p className="mt-3 text-xs font-bold text-rose-800 bg-rose-100 px-4 py-2 rounded-xl border border-rose-200">
            {authError}
          </p>
        )}
      </motion.div>
    </div>
  );
};
