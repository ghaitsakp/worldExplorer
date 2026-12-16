import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Gamepad2, Globe2 } from 'lucide-react';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { COUNTRIES } from '../../data/countries';
import { AvatarId } from '../../types/game';

interface OnboardingPageProps {
  avatarId: AvatarId;
  reduceMotion: boolean;
  onFinish: () => void;
}

const SLIDES = [
  {
    title: 'Selamat Datang, Penjelajah!',
    description:
      `Di WORLD EXPLORER, kamu bisa terbang mengelilingi peta dunia interaktif dan mengunjungi ${COUNTRIES.length} negara dari berbagai benua hingga pulau-pulau kepulauan tersembunyi!`,
    icon: Globe2,
    color: '#55B9F5',
    mood: 'excited' as const,
    bubble: 'Peta dunia sudah siap! Tinggal pilih negara tujuanmu!',
  },
  {
    title: 'Jelajahi Kisah Sejarah Seru',
    description:
      'Setiap negara menyimpan cerita peradaban, tokoh hebat, dan benda kuno interaktif yang bisa kamu sentuh dan pelajari.',
    icon: BookOpen,
    color: '#9A83F5',
    mood: 'pointing' as const,
    bubble: 'Sentuh benda-benda di cerita sejarah untuk menemukan fakta rahasia!',
  },
  {
    title: 'Mainkan 6 Mini Games & Kumpulkan Hadiah',
    description:
      'Uji pengetahuanmu lewat Tebak Bendera, Cari Negara, Kuis Sejarah, dan banyak lagi untuk meraih XP, Koin Emas, dan Lencana!',
    icon: Gamepad2,
    color: '#65D69A',
    mood: 'celebrating' as const,
    bubble: 'Kumpulkan semua kartu koleksimu dan jadilah Master Penjelajah!',
  },
];

export const OnboardingPage: React.FC<OnboardingPageProps> = ({
  avatarId,
  reduceMotion,
  onFinish,
}) => {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EBF6FF] to-[#FFFDF5] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        key={step}
        initial={reduceMotion ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-sky-100 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          {SLIDES.map((s, idx) => (
            <button
              key={s.title}
              onClick={() => setStep(idx)}
              aria-label={`Langkah ${idx + 1}`}
              className={`h-3 rounded-full transition-all cursor-pointer ${
                idx === step ? 'w-10 bg-[#55B9F5]' : 'w-3 bg-slate-200 hover:bg-slate-300'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col items-center">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md mb-4"
            style={{ backgroundColor: current.color }}
          >
            <Icon className="w-8 h-8" />
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-800 mb-3">
            {current.title}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-lg leading-relaxed mb-6">
            {current.description}
          </p>

          <ExplorerCharacter
            avatarId={avatarId}
            mood={current.mood}
            size="lg"
            reduceMotion={reduceMotion}
            speechBubble={current.bubble}
          />
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            onClick={onFinish}
            className="px-4 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer whitespace-nowrap"
          >
            Lewati Pengenalan
          </button>

          {step < SLIDES.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              className="game-btn-3d cursor-pointer px-6 py-3.5 rounded-2xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white font-display font-bold text-lg shadow-[0_5px_0_#2589D8] flex items-center gap-2 whitespace-nowrap"
            >
              Lanjut
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={onFinish}
              className="game-btn-3d cursor-pointer px-6 py-3.5 rounded-2xl bg-[#FF9D50] hover:bg-[#f28b38] text-white font-display font-bold text-lg shadow-[0_5px_0_#C25E14] flex items-center gap-2 whitespace-nowrap"
            >
              Pilih Karaktermu
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
