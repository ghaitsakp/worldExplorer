import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { EXPLORER_AVATARS } from '../../data/achievements';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { AvatarId } from '../../types/game';

interface CharacterSelectPageProps {
  initialAvatar: AvatarId;
  initialName: string;
  reduceMotion: boolean;
  onConfirm: (avatarId: AvatarId, name: string) => void;
}

export const CharacterSelectPage: React.FC<CharacterSelectPageProps> = ({
  initialAvatar,
  initialName,
  reduceMotion,
  onConfirm,
}) => {
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarId>(initialAvatar);
  const [nickname, setNickname] = useState(
    initialName === 'Penjelajah Muda' ? '' : initialName
  );
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nickname.trim();
    if (!cleaned) {
      setError('Yuk tulis nama panggilan penjelajahmu dulu!');
      return;
    }
    onConfirm(selectedAvatar, cleaned);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EAF6FF] to-[#F7FBFF] py-8 px-4 flex items-center justify-center">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-sky-100"
      >
        <div className="text-center mb-6">
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-slate-800">
            Pilih Karakter Penjelajahmu!
          </h1>
          <p className="text-slate-600 mt-1 text-base">
            Setiap penjelajah siap menemanimu berkeliling dunia dan mengungkap sejarah.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {EXPLORER_AVATARS.map((av) => {
              const isSelected = selectedAvatar === av.id;
              return (
                <button
                  type="button"
                  key={av.id}
                  onClick={() => setSelectedAvatar(av.id)}
                  className={`relative rounded-2xl p-4 text-center transition-all cursor-pointer border-2 flex flex-col items-center ${
                    isSelected
                      ? 'bg-sky-50 border-[#55B9F5] shadow-md -translate-y-1'
                      : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#65D69A] text-white flex items-center justify-center shadow-sm">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  )}
                  <ExplorerCharacter
                    avatarId={av.id}
                    mood={isSelected ? 'celebrating' : 'idle'}
                    size="md"
                    reduceMotion={reduceMotion}
                  />
                  <h3 className="font-display font-bold text-lg text-slate-800 mt-2">
                    {av.name}
                  </h3>
                  <p className="text-xs font-bold text-sky-600">{av.title}</p>
                  <p className="text-xs text-slate-500 mt-1.5 leading-snug">
                    {av.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="max-w-md mx-auto">
            <label
              htmlFor="explorer-name"
              className="block text-sm font-bold text-slate-700 mb-2 text-center"
            >
              Nama Panggilan Penjelajah
            </label>
            <input
              id="explorer-name"
              type="text"
              maxLength={20}
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Adi, Kinara, atau Bintang"
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 focus:border-[#55B9F5] focus:outline-none text-center font-bold text-lg text-slate-800 bg-slate-50"
            />
            {error && (
              <p className="text-rose-600 text-sm font-bold text-center mt-2">{error}</p>
            )}

            <button
              type="submit"
              className="mt-5 w-full game-btn-3d cursor-pointer px-6 py-4 rounded-2xl bg-[#65D69A] hover:bg-[#4ec787] text-white font-display font-bold text-xl shadow-[0_5px_0_#2EA065] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-6 h-6" />
              Mulai Berpetualang!
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
