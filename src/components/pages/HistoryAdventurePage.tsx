import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  Info,
  Music,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CountryData, InteractiveObject, PlayerProgress } from '../../types/game';
import { getCountryMusicTheme } from '../../data/countries';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import {
  getInteractiveObjectPhotoSpec,
  getLandmarkPhotoSpec,
  getQuestionPhotoSpec,
} from '../../data/realPhotoQueries';
import { getMusicThemeLabel, speakIndonesian, stopSpeech } from '../../utils/audio';

interface HistoryAdventurePageProps {
  country: CountryData;
  progress: PlayerProgress;
  onBackToCountry: () => void;
  onCompleteChapter: (countryId: string, chapterId: string) => {
    xpGained: number;
    countryBonusXp: number;
    alreadyCompleted: boolean;
  };
  onFinishAdventureToQuiz: (countryId: string) => void;
}

export const HistoryAdventurePage: React.FC<HistoryAdventurePageProps> = ({
  country,
  progress,
  onBackToCountry,
  onCompleteChapter,
  onFinishAdventureToQuiz,
}) => {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [selectedObject, setSelectedObject] = useState<InteractiveObject | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<{
    correct: boolean;
    xpGained: number;
    countryBonusXp: number;
    alreadyCompleted: boolean;
  } | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [sceneMode, setSceneMode] = useState<'photo' | 'illustration'>('photo');

  const chapter = country.chapters[chapterIdx];
  const chapterLandmark =
    country.landmarks[Math.min(idxOrZero(chapterIdx), country.landmarks.length - 1)];
  const isChapterDone = progress.completedChapters.includes(`${country.id}:${chapter.id}`);

  const handleSelectChapter = (idx: number) => {
    stopSpeech();
    setIsSpeaking(false);
    setChapterIdx(idx);
    setSelectedObject(null);
    setSelectedAnswer(null);
    setAnswerFeedback(null);
  };

  const handleReadAloud = () => {
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    const fullText = `${chapter.title}. ${chapter.story.join(' ')} ${chapter.factVsLegend}`;
    setIsSpeaking(true);
    speakIndonesian(fullText, true);
  };

  const handleCheckAnswer = (optionIdx: number) => {
    if (answerFeedback?.correct) return;
    setSelectedAnswer(optionIdx);
    const correct = optionIdx === chapter.checkQuestion.correctIndex;
    if (correct) {
      const reward = onCompleteChapter(country.id, chapter.id);
      setAnswerFeedback({
        correct: true,
        xpGained: reward.xpGained,
        countryBonusXp: reward.countryBonusXp,
        alreadyCompleted: reward.alreadyCompleted,
      });
    } else {
      setAnswerFeedback({
        correct: false,
        xpGained: 0,
        countryBonusXp: 0,
        alreadyCompleted: false,
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            stopSpeech();
            onBackToCountry();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke {country.name}
        </button>

        <div className="flex flex-wrap items-center gap-3">
          {progress.settings.backgroundMusic && (
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FF9D50] bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
              <Music className="w-3.5 h-3.5" />
              {getMusicThemeLabel(getCountryMusicTheme(country))}
            </span>
          )}
          <CountryFlag countryId={country.id} size="xs" />
          <h1 className="font-display font-bold text-lg sm:text-xl text-slate-800">
            Petualangan Sejarah {country.name}
          </h1>
        </div>
      </div>

      {/* Animated Historical Timeline Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-3 min-w-max">
          {country.chapters.map((ch, idx) => {
            const completed = progress.completedChapters.includes(`${country.id}:${ch.id}`);
            const active = idx === chapterIdx;
            return (
              <React.Fragment key={ch.id}>
                <button
                  onClick={() => handleSelectChapter(idx)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#9A83F5] border-[#7B61E8] text-white shadow-md scale-[1.02]'
                      : completed
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-sky-50'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-display font-bold text-xs tabular-nums ${
                      active
                        ? 'bg-white text-[#7B61E8]'
                        : completed
                        ? 'bg-[#65D69A] text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {completed ? <CheckCircle2 className="w-4 h-4" /> : ch.chapterNumber}
                  </span>
                  <div className="text-left">
                    <p className="text-[11px] font-bold opacity-85">Bab {ch.chapterNumber}</p>
                    <p className="text-xs font-extrabold whitespace-nowrap max-w-[160px] truncate">
                      {ch.title}
                    </p>
                  </div>
                </button>
                {idx < country.chapters.length - 1 && (
                  <div className="w-6 h-0.5 bg-slate-200 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Storytelling Stage */}
      <motion.div
        key={chapter.id}
        initial={progress.settings.reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Interactive Visual Stage + Clickable Historical Objects */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-3xl p-4 shadow-md border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-extrabold text-[#9A83F5]">
                Bab {chapter.chapterNumber} · {chapter.period}
              </span>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSceneMode('photo')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                    sceneMode === 'photo'
                      ? 'bg-[#55B9F5] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white/70'
                  }`}
                >
                  Foto Asli
                </button>
                <button
                  type="button"
                  onClick={() => setSceneMode('illustration')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                    sceneMode === 'illustration'
                      ? 'bg-[#55B9F5] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-white/70'
                  }`}
                >
                  Ilustrasi
                </button>
              </div>
            </div>

            {/* Interactive Scene Canvas */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-100 bg-sky-50">
              {sceneMode === 'photo' ? (
                <RealPhoto
                  spec={getLandmarkPhotoSpec(chapterLandmark, country.name)}
                  alt={chapterLandmark.name}
                  className="w-full h-64 sm:h-72 rounded-none"
                  caption={chapterLandmark.name}
                  fallback={
                    <LandmarkIllustration
                      visualType={chapterLandmark.visualType}
                      className="w-full h-64 sm:h-72"
                    />
                  }
                />
              ) : (
                <LandmarkIllustration
                  visualType={chapterLandmark.visualType}
                  className="w-full h-64 sm:h-72"
                />
              )}

              {/* Interactive hotspot objects */}
              {chapter.interactiveObjects.map((obj) => {
                const active = selectedObject?.id === obj.id;
                return (
                  <button
                    key={obj.id}
                    onClick={() => setSelectedObject(obj)}
                    style={{ left: `${obj.x}%`, top: `${obj.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-2xl font-bold text-xs shadow-lg border-2 cursor-pointer transition-transform flex items-center gap-1.5 z-20 ${
                      active
                        ? 'bg-[#FFD65A] text-slate-900 border-white scale-110'
                        : 'bg-white/95 text-slate-800 border-[#55B9F5] hover:scale-105'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#FF9D50]" />
                    <span className="whitespace-nowrap">{obj.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Object Discovery Popup */}
            <AnimatePresence mode="wait">
              {selectedObject ? (
                <motion.div
                  key={selectedObject.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row gap-3.5 items-start"
                >
                  <div className="w-full sm:w-28 h-24 shrink-0">
                    <RealPhoto
                      spec={getInteractiveObjectPhotoSpec(selectedObject, country, chapterIdx)}
                      alt={selectedObject.label}
                      className="w-full h-full border border-amber-200"
                      showBadge
                      fallback={
                        <LandmarkIllustration
                          visualType={chapterLandmark.visualType}
                          className="w-full h-full"
                        />
                      }
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-bold text-sm text-amber-900 flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-[#FF9D50]" />
                      Temuan Interaktif: {selectedObject.label}
                    </p>
                    <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                      {selectedObject.fact}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 text-xs font-bold text-slate-500 text-center">
                  Ketuk salah satu tombol benda bercahaya di gambar atas untuk mengungkap foto &amp; rahasia sejarahnya!
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Narrator Character */}
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 flex items-center gap-4">
            <ExplorerCharacter
              avatarId={progress.avatarId}
              mood={answerFeedback?.correct ? 'celebrating' : selectedObject ? 'excited' : 'pointing'}
              size="md"
              reduceMotion={progress.settings.reduceMotion}
            />
            <div className="flex-1">
              <p className="text-xs font-extrabold text-[#2589D8]">Pemandu Sejarah</p>
              <p className="text-sm font-bold text-slate-700 mt-0.5">
                {answerFeedback?.correct
                  ? 'Hebat! Kamu berhasil memecahkan tantangan bab ini!'
                  : chapter.summary}
              </p>
              {progress.settings.narrationVoice && (
                <button
                  onClick={handleReadAloud}
                  className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-extrabold cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4" /> Hentikan Suara
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" /> Bacakan Cerita
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Story Paragraphs, Fact vs Legend, Chapter Knowledge Check */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold text-[#FF9D50]">{chapter.period}</p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-800 mt-0.5">
                  {chapter.title}
                </h2>
              </div>
              {isChapterDone && (
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600 shrink-0">
                  <CheckCircle2 className="w-4 h-4" /> Selesai
                </span>
              )}
            </div>

            <div className="space-y-3 text-slate-700 text-sm sm:text-base leading-relaxed">
              {chapter.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Fact vs Legend clarity box */}
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200">
              <p className="text-xs font-extrabold text-sky-800 flex items-center gap-1.5 mb-1">
                <Info className="w-4 h-4" />
                Fakta Sejarah & Legenda
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {chapter.factVsLegend}
              </p>
            </div>
          </div>

          {/* Chapter Mini Knowledge Challenge */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#9A83F5]" />
                Tantangan Bab {chapter.chapterNumber}
              </h3>
              <span className="text-xs font-extrabold text-purple-600">+20 XP</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center bg-purple-50/70 p-3.5 rounded-2xl border border-purple-100">
              <div className="w-full sm:w-32 h-24 shrink-0">
                <RealPhoto
                  spec={getQuestionPhotoSpec(
                    chapter.checkQuestion.question,
                    chapter.checkQuestion.explanation,
                    country,
                    chapterIdx
                  )}
                  alt={`Gambar pertanyaan Bab ${chapter.chapterNumber}`}
                  className="w-full h-full border border-purple-200"
                  showBadge
                  fallback={
                    <LandmarkIllustration
                      visualType={chapterLandmark.visualType}
                      className="w-full h-full"
                    />
                  }
                />
              </div>
              <p className="font-bold text-slate-800 text-sm sm:text-base">
                {chapter.checkQuestion.question}
              </p>
            </div>

            <div className="space-y-2.5">
              {chapter.checkQuestion.options.map((opt, idx) => {
                const isSelected = selectedAnswer === idx;
                const isCorrectOpt = idx === chapter.checkQuestion.correctIndex;
                let btnStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50';

                if (answerFeedback) {
                  if (isCorrectOpt && (answerFeedback.correct || isSelected)) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                  } else if (isSelected && !answerFeedback.correct) {
                    btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                  }
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleCheckAnswer(idx)}
                    className={`w-full text-left px-4 py-3 rounded-2xl border-2 font-bold text-sm cursor-pointer transition-colors ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {answerFeedback && (
              <div
                className={`p-4 rounded-2xl text-sm ${
                  answerFeedback.correct
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-rose-50 text-rose-900 border border-rose-200'
                }`}
              >
                {answerFeedback.correct ? (
                  <>
                    <p className="font-extrabold">
                      Benar sekali!{' '}
                      {answerFeedback.alreadyCompleted
                        ? '(Bab ini sudah diselesaikan sebelumnya)'
                        : `+${answerFeedback.xpGained} XP`}
                      {answerFeedback.countryBonusXp > 0 &&
                        ` + Bonus Tuntas Negara +${answerFeedback.countryBonusXp} XP!`}
                    </p>
                    <p className="mt-1">{chapter.checkQuestion.explanation}</p>
                  </>
                ) : (
                  <p className="font-bold">
                    Belum tepat, coba baca kembali ceritanya dan pilih jawaban lain ya!
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Previous / Next Chapter Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => handleSelectChapter(Math.max(0, chapterIdx - 1))}
              disabled={chapterIdx === 0}
              className="px-5 py-3 rounded-2xl bg-white border border-slate-200 text-sm font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Bab Sebelumnya
            </button>

            {chapterIdx < country.chapters.length - 1 ? (
              <button
                onClick={() => handleSelectChapter(chapterIdx + 1)}
                className="game-btn-3d cursor-pointer px-6 py-3 rounded-2xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white font-display font-bold text-base shadow-[0_4px_0_#2589D8] flex items-center gap-2"
              >
                Bab Berikutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => {
                  stopSpeech();
                  onFinishAdventureToQuiz(country.id);
                }}
                className="game-btn-3d cursor-pointer px-6 py-3 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-base shadow-[0_4px_0_#2EA065] flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Lanjut ke Kuis {country.name}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

function idxOrZero(n: number): number {
  return n >= 0 ? n : 0;
}
