import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, HelpCircle, MapPin, XCircle } from 'lucide-react';
import { COUNTRIES } from '../../data/countries';
import { CountryData, QuizQuestion } from '../../types/game';
import { CountryFlag } from '../visuals/CountryFlag';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import { RealWorldMap } from '../visuals/RealWorldMap';
import { getLandmarkPhotoSpec, getQuestionPhotoSpec } from '../../data/realPhotoQueries';

interface CommonGameProps {
  reduceMotion: boolean;
  onSound: (type: 'correct' | 'wrong' | 'click') => void;
  onComplete: (payload: {
    score: number;
    total: number;
    guessedCountryIds?: string[];
    foundCountryIds?: string[];
    historyCorrectCount?: number;
  }) => void;
  onExit: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* =========================================================
   GAME 1: TEBAK BENDERA (GUESS THE FLAG)
   ========================================================= */
export const GuessFlagGame: React.FC<CommonGameProps> = ({
  reduceMotion,
  onSound,
  onComplete,
  onExit,
}) => {
  const rounds = useMemo(() => shuffle(COUNTRIES).slice(0, 5), []);
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correctIds, setCorrectIds] = useState<string[]>([]);

  const target = rounds[index];
  const options = useMemo(() => {
    const distractors = shuffle(COUNTRIES.filter((c) => c.id !== target.id)).slice(0, 3);
    return shuffle([target, ...distractors]);
  }, [target]);

  const handlePick = (opt: CountryData) => {
    if (selectedId) return;
    setSelectedId(opt.id);
    const isCorrect = opt.id === target.id;
    onSound(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      setScore((s) => s + 1);
      setCorrectIds((prev) => [...prev, target.id]);
    }
  };

  const handleNext = () => {
    if (index + 1 < rounds.length) {
      setIndex((i) => i + 1);
      setSelectedId(null);
    } else {
      onComplete({
        score,
        total: rounds.length,
        guessedCountryIds: correctIds,
      });
    }
  };

  const isCorrect = selectedId === target.id;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold text-[#FF9D50]">
            Tebak Bendera · Soal {index + 1} dari {rounds.length}
          </p>
          <h2 className="font-display font-bold text-2xl text-slate-800">
            Bendera negara manakah ini?
          </h2>
        </div>
        <button
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Keluar
        </button>
      </div>

      <motion.div
        key={target.id}
        initial={reduceMotion ? false : { scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="py-6 bg-sky-50 rounded-3xl border border-sky-100 flex flex-col items-center justify-center"
      >
        <CountryFlag countryId={target.id} size="lg" className="scale-125 shadow-md" />
        <p className="mt-6 text-xs font-bold text-slate-500">
          Petunjuk: Ibu kotanya adalah {target.capital}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {options.map((opt) => {
          const picked = selectedId === opt.id;
          const right = opt.id === target.id;
          let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300';
          if (selectedId) {
            if (right) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
            else if (picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-slate-50 border-slate-100 text-slate-400';
          }
          return (
            <button
              key={opt.id}
              onClick={() => handlePick(opt)}
              className={`p-4 rounded-2xl border-2 font-display font-bold text-lg cursor-pointer transition-all flex items-center justify-between ${cls}`}
            >
              <span>{opt.name}</span>
              {selectedId && right && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              {selectedId && picked && !right && <XCircle className="w-5 h-5 text-rose-600" />}
            </button>
          );
        })}
      </div>

      {selectedId && (
        <div
          className={`p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isCorrect ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'
          }`}
        >
          <div>
            <p className="font-extrabold text-sm text-slate-800">
              {isCorrect ? 'Benar! Hebat sekali!' : `Jawaban yang tepat adalah ${target.name}.`}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 mt-0.5">{target.facts[0]}</p>
          </div>
          <button
            onClick={handleNext}
            className="game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#55B9F5] text-white font-display font-bold text-sm shadow-[0_4px_0_#2589D8] flex items-center gap-2 shrink-0"
          >
            {index + 1 < rounds.length ? 'Soal Berikutnya' : 'Lihat Hasil'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   GAME 2: TEMUKAN NEGARA (FIND THE COUNTRY ON REAL MAP)
   ========================================================= */
export const FindCountryGame: React.FC<CommonGameProps> = ({
  reduceMotion,
  onSound,
  onComplete,
  onExit,
}) => {
  const rounds = useMemo(() => shuffle(COUNTRIES).slice(0, 5), []);
  const [index, setIndex] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);

  const target = rounds[index];

  const handlePinClick = (countryId: string) => {
    if (pickedId) return;
    setPickedId(countryId);
    const ok = countryId === target.id;
    onSound(ok ? 'correct' : 'wrong');
    if (ok) {
      setScore((s) => s + 1);
      setFoundIds((prev) => [...prev, target.id]);
    }
  };

  const handleNext = () => {
    if (index + 1 < rounds.length) {
      setIndex((i) => i + 1);
      setPickedId(null);
    } else {
      onComplete({
        score,
        total: rounds.length,
        foundCountryIds: foundIds,
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-md border border-slate-200 max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <CountryFlag countryId={target.id} size="sm" />
          <div>
            <p className="text-xs font-extrabold text-[#2589D8]">
              Temukan Negara · Ronde {index + 1} dari {rounds.length}
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-800">
              Di manakah letak negara <span className="text-[#FF9D50]">{target.name}</span>?
            </h2>
          </div>
        </div>
        <button
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Keluar
        </button>
      </div>

      {/* Interactive Real Geographic World Map */}
      <div className="rounded-3xl overflow-hidden border-2 border-sky-200 h-[300px] sm:h-[390px]">
        <RealWorldMap
          mode="quiz"
          countries={COUNTRIES}
          onSelectCountry={handlePinClick}
          reduceMotion={reduceMotion}
          quizTargetCountryId={target.id}
          quizPickedCountryId={pickedId}
        />
      </div>

      {pickedId ? (
        <div
          className={`p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            pickedId === target.id
              ? 'bg-emerald-50 border border-emerald-200'
              : 'bg-rose-50 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-20 h-14 shrink-0">
              <RealPhoto
                spec={getLandmarkPhotoSpec(target.landmarks[0], target.name)}
                alt={target.landmarks[0].name}
                className="w-full h-full"
                fallback={
                  <LandmarkIllustration
                    visualType={target.landmarks[0].visualType}
                    className="w-full h-full"
                  />
                }
              />
            </div>
            <div>
              <p className="font-extrabold text-sm text-slate-800">
                {pickedId === target.id
                  ? `Tepat! ${target.name} berada di benua ${target.continent}.`
                  : `Ups! Pin hijau menunjukkan lokasi ${target.name} di benua ${target.continent}.`}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Ibu kota: {target.capital} · Landmark: {target.landmarks[0].name}
              </p>
            </div>
          </div>
          <button
            onClick={handleNext}
            className="game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#55B9F5] text-white font-display font-bold text-sm shadow-[0_4px_0_#2589D8] flex items-center gap-2 shrink-0"
          >
            {index + 1 < rounds.length ? 'Cari Negara Lain' : 'Lihat Hasil'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <p className="text-center text-xs font-bold text-slate-500 flex items-center justify-center gap-1.5">
          <MapPin className="w-4 h-4 text-[#FF9D50]" />
          Petunjuk: {target.name} berada di benua {target.continent}! Ketuk wilayah negara atau pin di peta.
        </p>
      )}
    </div>
  );
};

/* =========================================================
   GAME 3: KUIS SEJARAH (HISTORY QUIZ WITH REAL PHOTOS)
   ========================================================= */
export const HistoryQuizGame: React.FC<
  CommonGameProps & { countryId?: string }
> = ({ countryId, reduceMotion, onSound, onComplete, onExit }) => {
  const questions: QuizQuestion[] = useMemo(() => {
    if (countryId) {
      const country = COUNTRIES.find((c) => c.id === countryId);
      return country ? country.quiz : [];
    }
    const all = COUNTRIES.flatMap((c) => c.quiz);
    return shuffle(all).slice(0, 5);
  }, [countryId]);

  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const q = questions[idx];
  const qCountry = COUNTRIES.find((c) => c.id === q?.countryId);

  if (!q) return null;

  const photoSpec = getQuestionPhotoSpec(q.question, q.explanation, qCountry, idx);

  const handleSelect = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    const ok = optIdx === q.correctIndex;
    onSound(ok ? 'correct' : 'wrong');
    if (ok) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      onComplete({
        score,
        total: questions.length,
        historyCorrectCount: score,
      });
    }
  };

  const isCorrect = selectedOpt === q.correctIndex;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {qCountry && <CountryFlag countryId={qCountry.id} size="sm" />}
          <div>
            <p className="text-xs font-extrabold text-[#9A83F5]">
              Kuis Sejarah {qCountry?.name} · Soal {idx + 1}/{questions.length}
            </p>
            <h2 className="font-display font-bold text-xl text-slate-800">
              Uji Pengetahuan Sejarahmu
            </h2>
          </div>
        </div>
        <button
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Keluar
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2">
        {questions.map((item, i) => (
          <div
            key={item.id}
            className={`h-2.5 flex-1 rounded-full ${
              i < idx ? 'bg-[#65D69A]' : i === idx ? 'bg-[#9A83F5]' : 'bg-slate-100'
            }`}
          />
        ))}
      </div>

      <motion.div
        key={q.id}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 sm:p-5 rounded-2xl bg-purple-50/70 border border-purple-100 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
      >
        <div className="sm:col-span-5">
          <RealPhoto
            spec={photoSpec}
            alt={`Ilustrasi soal sejarah ${qCountry?.name || ''}`}
            className="w-full h-40 sm:h-44 border border-purple-200/70 shadow-sm"
            showBadge
            fallback={
              <LandmarkIllustration
                visualType={qCountry?.landmarks[0]?.visualType || 'world'}
                className="w-full h-40 sm:h-44"
              />
            }
          />
        </div>

        <div className="sm:col-span-7 flex items-start gap-3">
          <ExplorerCharacter
            avatarId="nadia"
            mood={selectedOpt === null ? 'thinking' : isCorrect ? 'celebrating' : 'idle'}
            size="sm"
            reduceMotion={reduceMotion}
            className="hidden md:inline-flex shrink-0"
          />
          <div>
            <p className="text-xs font-bold text-purple-600 flex items-center gap-1 mb-1">
              <HelpCircle className="w-3.5 h-3.5" /> Pertanyaan
            </p>
            <p className="font-display font-bold text-lg sm:text-xl text-slate-800 leading-snug">
              {q.question}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="space-y-3">
        {q.options.map((opt, oIdx) => {
          const picked = selectedOpt === oIdx;
          const right = oIdx === q.correctIndex;
          let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300';
          if (selectedOpt !== null) {
            if (right) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
            else if (picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-slate-50 border-slate-100 text-slate-400';
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(oIdx)}
              className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm sm:text-base cursor-pointer transition-all flex items-center justify-between gap-3 ${cls}`}
            >
              <span>
                <span className="inline-block w-7 font-display text-slate-400">
                  {String.fromCharCode(65 + oIdx)}.
                </span>
                {opt}
              </span>
              {selectedOpt !== null && right && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              {selectedOpt !== null && picked && !right && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {selectedOpt !== null && (
        <div
          className={`p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isCorrect ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'
          }`}
        >
          <div>
            <p className="font-extrabold text-sm text-slate-800">
              {isCorrect ? 'Benar sekali! +10 XP menantimu!' : 'Belum tepat, yuk pelajari penjelasannya!'}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">{q.explanation}</p>
          </div>
          <button
            onClick={handleNext}
            className="game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#9A83F5] text-white font-display font-bold text-sm shadow-[0_4px_0_#6C52D3] flex items-center gap-2 shrink-0"
          >
            {idx + 1 < questions.length ? 'Lanjut' : 'Selesai'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
