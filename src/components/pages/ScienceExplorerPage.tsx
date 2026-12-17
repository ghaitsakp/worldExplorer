import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  Info,
  Lightbulb,
  Rocket,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { InteractiveObject, PlayerProgress, QuizSessionResult } from '../../types/game';
import { getCountryById } from '../../data/countries';
import {
  SCIENCE_CHAPTERS,
  SCIENCE_FIGURES,
  SCIENCE_INVENTIONS,
  SCIENCE_QUIZ,
} from '../../data/scienceHistory';
import { getFigurePhotoSpec, getScienceChapterPhotoSpec } from '../../data/realPhotoQueries';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import { speakIndonesian, stopSpeech } from '../../utils/audio';

interface ScienceExplorerPageProps {
  progress: PlayerProgress;
  onBackHome: () => void;
  onVisitCountry: (countryId: string) => void;
  onCompleteScienceChapter: (chapterId: string) => {
    xpGained: number;
    countryBonusXp: number;
    alreadyCompleted: boolean;
  };
  onSound: (type: 'correct' | 'wrong' | 'click') => void;
  onFinishScienceQuiz: (
    gameType: QuizSessionResult['gameType'],
    gameTitle: string,
    payload: {
      countryId?: string;
      score: number;
      total: number;
      historyCorrectCount?: number;
      timelineCompleted?: boolean;
    }
  ) => void;
}

type ScienceTab = 'chapters' | 'scientists' | 'quiz';

export const ScienceExplorerPage: React.FC<ScienceExplorerPageProps> = ({
  progress,
  onBackHome,
  onVisitCountry,
  onCompleteScienceChapter,
  onSound,
  onFinishScienceQuiz,
}) => {
  const [activeTab, setActiveTab] = useState<ScienceTab>('chapters');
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

  // Science Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  const chapter = SCIENCE_CHAPTERS[chapterIdx];
  const completedCount = SCIENCE_CHAPTERS.filter((ch) =>
    progress.completedChapters.includes(`science:${ch.id}`)
  ).length;
  const isChapterDone = progress.completedChapters.includes(`science:${chapter.id}`);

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
      const reward = onCompleteScienceChapter(chapter.id);
      setAnswerFeedback({
        correct: true,
        xpGained: reward.xpGained,
        countryBonusXp: reward.countryBonusXp,
        alreadyCompleted: reward.alreadyCompleted,
      });
    } else {
      onSound('wrong');
      setAnswerFeedback({
        correct: false,
        xpGained: 0,
        countryBonusXp: 0,
        alreadyCompleted: false,
      });
    }
  };

  const currentQuizItem = SCIENCE_QUIZ[quizIdx];

  const handleQuizOption = (idx: number) => {
    if (quizSelected !== null) return;
    setQuizSelected(idx);
    const isCorrect = idx === currentQuizItem.correctIndex;
    onSound(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleQuizNext = () => {
    if (quizSelected === null) return;
    if (quizIdx >= SCIENCE_QUIZ.length - 1) {
      onFinishScienceQuiz('science-quiz', 'Kuis Sains & Penemuan Dunia', {
        score: quizScore,
        total: SCIENCE_QUIZ.length,
        historyCorrectCount: quizScore,
      });
      return;
    }
    setQuizIdx((i) => i + 1);
    setQuizSelected(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            stopSpeech();
            onBackHome();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <div className="text-xs font-extrabold text-slate-600 tabular-nums">
          Progres Sains: {completedCount}/{SCIENCE_CHAPTERS.length} Bab
          {completedCount === SCIENCE_CHAPTERS.length && ' · Ilmuwan Cilik!'}
        </div>
      </div>

      {/* Hero Banner */}
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#ECFDF5] via-[#F2FBFF] to-[#FFFBEB] border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-extrabold text-emerald-700 tracking-wide inline-flex items-center gap-1.5">
              <Atom className="w-4 h-4 text-[#65D69A]" />
              Kategori Sains &amp; Penemuan · Luar Angkasa · Energi · Teknologi
            </p>
            <h1
              className="font-display font-bold text-3xl sm:text-4xl text-slate-900 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Sains, Antariksa &amp; Penemuan Dunia
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              Temukan rahasia Tata Surya, keajaiban listrik dan cahaya, lahirnya komputer pertama, terumbu karang Nusantara, hingga energi bersih masa depan!
            </p>

            {/* Tabs */}
            <div className="pt-2 flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 w-fit">
              {[
                { id: 'chapters' as const, label: `Eksplorasi ${SCIENCE_CHAPTERS.length} Bab`, icon: BookOpen },
                { id: 'scientists' as const, label: 'Ilmuwan & Penemuan', icon: Users },
                { id: 'quiz' as const, label: `Kuis Sains (${SCIENCE_QUIZ.length} Soal)`, icon: HelpCircle },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setIsSpeaking(false);
                      onSound('click');
                      setActiveTab(tab.id);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#65D69A] text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-4">
            <div className="w-full max-w-xs bg-white p-2.5 rounded-3xl border border-slate-200 shadow-sm">
              <RealPhoto
                spec={getScienceChapterPhotoSpec('sci-obj-webb')}
                alt="Teleskop Luar Angkasa James Webb"
                className="w-full h-36"
                showBadge
                fallback={<LandmarkIllustration visualType="liberty" className="w-full h-36" />}
              />
              <p className="text-center text-xs font-bold text-slate-600 mt-2">
                Teleskop James Webb · Mengintip Galaksi Purba
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TAB 1: SCIENCE CHAPTERS */}
      {activeTab === 'chapters' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200 overflow-x-auto">
            <div className="flex items-center gap-3 min-w-max">
              {SCIENCE_CHAPTERS.map((ch, idx) => {
                const completed = progress.completedChapters.includes(`science:${ch.id}`);
                const active = idx === chapterIdx;
                return (
                  <React.Fragment key={ch.id}>
                    <button
                      onClick={() => handleSelectChapter(idx)}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#65D69A] border-[#3CB578] text-white shadow-md scale-[1.02]'
                          : completed
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-sky-50'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-display font-bold text-xs tabular-nums ${
                          active
                            ? 'bg-white text-emerald-700'
                            : completed
                            ? 'bg-[#65D69A] text-white'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {completed ? <CheckCircle2 className="w-4 h-4" /> : ch.chapterNumber}
                      </span>
                      <div className="text-left">
                        <p className="text-[11px] font-bold opacity-85">
                          Bab {ch.chapterNumber} · {ch.period}
                        </p>
                        <p className="text-xs font-extrabold whitespace-nowrap max-w-[180px] truncate">
                          {ch.title}
                        </p>
                      </div>
                    </button>
                    {idx < SCIENCE_CHAPTERS.length - 1 && (
                      <div className="w-5 h-0.5 bg-slate-200 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <motion.div
            key={chapter.id}
            initial={progress.settings.reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Photo & Hotspots */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-extrabold text-emerald-700">
                    Bab {chapter.chapterNumber} · {chapter.period}
                  </span>
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setSceneMode('photo')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        sceneMode === 'photo'
                          ? 'bg-[#65D69A] text-white shadow-xs'
                          : 'text-slate-600 hover:bg-white/70'
                      }`}
                    >
                      Foto Asli
                    </button>
                    <button
                      type="button"
                      onClick={() => setSceneMode('illustration')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        sceneMode === 'illustration'
                          ? 'bg-[#65D69A] text-white shadow-xs'
                          : 'text-slate-600 hover:bg-white/70'
                      }`}
                    >
                      Ilustrasi
                    </button>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-slate-100 bg-sky-50">
                  {sceneMode === 'photo' ? (
                    <RealPhoto
                      spec={getScienceChapterPhotoSpec(chapter.id)}
                      alt={chapter.title}
                      className="w-full h-64 sm:h-72 rounded-none"
                      caption={chapter.title}
                      fallback={
                        <LandmarkIllustration
                          visualType={chapter.sceneTheme}
                          className="w-full h-64 sm:h-72"
                        />
                      }
                    />
                  ) : (
                    <LandmarkIllustration
                      visualType={chapter.sceneTheme}
                      className="w-full h-64 sm:h-72"
                    />
                  )}

                  {chapter.interactiveObjects.map((obj) => {
                    const active = selectedObject?.id === obj.id;
                    return (
                      <button
                        key={obj.id}
                        onClick={() => {
                          onSound('click');
                          setSelectedObject(obj);
                        }}
                        style={{ left: `${obj.x}%`, top: `${obj.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-2xl font-bold text-xs shadow-lg border-2 cursor-pointer transition-transform flex items-center gap-1.5 z-20 ${
                          active
                            ? 'bg-[#FFD65A] text-slate-900 border-white scale-110'
                            : 'bg-white/95 text-slate-800 border-[#65D69A] hover:scale-105'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#FF9D50]" />
                        <span className="whitespace-nowrap">{obj.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {selectedObject ? (
                    <motion.div
                      key={selectedObject.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row gap-3.5 items-start"
                    >
                      <div className="w-full sm:w-28 h-24 shrink-0">
                        <RealPhoto
                          spec={getScienceChapterPhotoSpec(selectedObject.id)}
                          alt={selectedObject.label}
                          className="w-full h-full border border-emerald-200"
                          showBadge
                          fallback={
                            <LandmarkIllustration
                              visualType={chapter.sceneTheme}
                              className="w-full h-full"
                            />
                          }
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-display font-bold text-sm text-emerald-900 flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-emerald-600" />
                          Penemuan Sains: {selectedObject.label}
                        </p>
                        <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                          {selectedObject.fact}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 text-xs font-bold text-slate-500 text-center">
                      Ketuk tombol penemuan di atas foto untuk membuka penjelasan sainsnya!
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Narrator */}
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200 flex items-center gap-4">
                <ExplorerCharacter
                  avatarId={progress.avatarId}
                  mood={answerFeedback?.correct ? 'celebrating' : selectedObject ? 'excited' : 'pointing'}
                  size="md"
                  reduceMotion={progress.settings.reduceMotion}
                />
                <div className="flex-1">
                  <p className="text-xs font-extrabold text-emerald-700">Asisten Laboratorium Sains</p>
                  <p className="text-sm font-bold text-slate-700 mt-0.5">
                    {answerFeedback?.correct
                      ? 'Luar biasa! Kamu memecahkan tantangan sains dan meraih XP!'
                      : chapter.summary}
                  </p>
                  {progress.settings.narrationVoice && (
                    <button
                      onClick={handleReadAloud}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-extrabold cursor-pointer"
                    >
                      {isSpeaking ? (
                        <>
                          <VolumeX className="w-4 h-4" /> Hentikan Suara
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" /> Bacakan Materi
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Story & Check Question */}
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

                <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200">
                  <p className="text-xs font-extrabold text-sky-800 flex items-center gap-1.5 mb-1">
                    <Info className="w-4 h-4" />
                    Tahukah Kamu?
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {chapter.factVsLegend}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#65D69A]" />
                    Eksperimen Tanya Jawab Bab {chapter.chapterNumber}
                  </h3>
                  <span className="text-xs font-extrabold text-emerald-600 tabular-nums">+20 XP</span>
                </div>

                <p className="font-bold text-slate-800 text-sm sm:text-base bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100">
                  {chapter.checkQuestion.question}
                </p>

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
                          Tepat sekali!{' '}
                          {answerFeedback.alreadyCompleted
                            ? '(Bab ini sudah diselesaikan sebelumnya)'
                            : `+${answerFeedback.xpGained} XP`}
                          {answerFeedback.countryBonusXp > 0 &&
                            ` + Bonus Tuntas Sains +${answerFeedback.countryBonusXp} XP!`}
                        </p>
                        <p className="mt-1">{chapter.checkQuestion.explanation}</p>
                      </>
                    ) : (
                      <p className="font-bold">
                        Belum tepat, coba baca lagi penjelasannya dan pilih jawaban lain ya!
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={() => handleSelectChapter(Math.max(0, chapterIdx - 1))}
                  disabled={chapterIdx === 0}
                  className="px-5 py-3 rounded-2xl bg-white border border-slate-200 text-sm font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-2 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Bab Sebelumnya
                </button>

                {chapterIdx < SCIENCE_CHAPTERS.length - 1 ? (
                  <button
                    onClick={() => handleSelectChapter(chapterIdx + 1)}
                    className="game-btn-3d cursor-pointer px-6 py-3 rounded-2xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white font-display font-bold text-base shadow-[0_4px_0_#2589D8] flex items-center gap-2 whitespace-nowrap"
                  >
                    Bab Berikutnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      stopSpeech();
                      setIsSpeaking(false);
                      setActiveTab('quiz');
                    }}
                    className="game-btn-3d cursor-pointer px-6 py-3 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-base shadow-[0_4px_0_#2EA065] flex items-center gap-2 whitespace-nowrap"
                  >
                    <HelpCircle className="w-4 h-4" />
                    Lanjut ke Kuis Sains
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* TAB 2: SCIENTISTS & INVENTIONS */}
      {activeTab === 'scientists' && (
        <div className="space-y-8">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-[#65D69A]" />
              Ilmuwan Hebat Dunia
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SCIENCE_FIGURES.map((fig) => (
                <div
                  key={fig.id}
                  className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-3">
                      <RealPhoto
                        spec={getFigurePhotoSpec(fig)}
                        alt={fig.name}
                        className="w-18 h-18 rounded-2xl shrink-0 border border-slate-200"
                        imgClassName="object-cover object-top"
                        fallback={
                          <div
                            className="w-full h-full flex items-center justify-center text-white font-display font-bold text-xl"
                            style={{ backgroundColor: fig.color }}
                          >
                            {fig.name
                              .split(' ')
                              .slice(0, 2)
                              .map((w) => w[0])
                              .join('')}
                          </div>
                        }
                      />
                      <div>
                        <p className="text-xs font-extrabold text-slate-500">{fig.era}</p>
                        <h3 className="font-display font-bold text-lg text-slate-800 leading-snug">
                          {fig.name}
                        </h3>
                        <p className="text-xs font-bold text-emerald-700 mt-0.5">{fig.role}</p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{fig.description}</p>
                  </div>

                  <button
                    onClick={() => onVisitCountry(fig.countryId)}
                    className="inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <CountryFlag countryId={fig.countryId} size="xs" />
                      Jelajahi {getCountryById(fig.countryId).name}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#55B9F5]" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2 mb-4">
              <Rocket className="w-6 h-6 text-[#FF9D50]" />
              Penemuan &amp; Keajaiban Sains
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SCIENCE_INVENTIONS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between gap-3"
                >
                  <div>
                    <RealPhoto
                      spec={{ wikiTitle: item.wikiTitle, searchQuery: item.searchQuery }}
                      alt={item.name}
                      className="w-full h-40 mb-3.5 border border-slate-100"
                      showBadge
                      fallback={
                        <LandmarkIllustration visualType={item.visualType} className="w-full h-40" />
                      }
                    />
                    <p className="text-xs font-extrabold text-[#FF9D50]">
                      {item.countryLabel} · {item.era}
                    </p>
                    <h3 className="font-display font-bold text-lg text-slate-800 mt-1">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                    <span className="font-extrabold inline-flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                      Manfaat Bagi Dunia:
                    </span>{' '}
                    {item.peaceLesson}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SCIENCE QUIZ */}
      {activeTab === 'quiz' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold text-emerald-700">Kuis Kategori Sains</p>
              <h2 className="font-display font-bold text-2xl text-slate-800">
                Tantangan Ilmuwan Muda
              </h2>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-xs font-bold text-slate-500">
                Soal {quizIdx + 1}/{SCIENCE_QUIZ.length}
              </p>
              <p className="font-display font-bold text-base text-emerald-600">
                Skor: {quizScore}
              </p>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#65D69A] rounded-full transition-all duration-300"
              style={{ width: `${((quizIdx + 1) / SCIENCE_QUIZ.length) * 100}%` }}
            />
          </div>

          <RealPhoto
            spec={{
              wikiTitle: currentQuizItem.wikiTitle,
              searchQuery: currentQuizItem.searchQuery,
            }}
            alt={`Ilustrasi soal sains ${quizIdx + 1}`}
            className="w-full h-48 border border-slate-200"
            showBadge
            fallback={<LandmarkIllustration visualType="liberty" className="w-full h-48" />}
          />

          <p className="font-display font-bold text-lg sm:text-xl text-slate-800 leading-snug">
            {currentQuizItem.question}
          </p>

          <div className="space-y-2.5">
            {currentQuizItem.options.map((opt, idx) => {
              const isSelected = quizSelected === idx;
              const isCorrect = idx === currentQuizItem.correctIndex;
              let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50';
              if (quizSelected !== null) {
                if (isCorrect) {
                  cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                } else if (isSelected) {
                  cls = 'bg-rose-50 border-rose-400 text-rose-900';
                }
              }
              return (
                <button
                  key={opt}
                  onClick={() => handleQuizOption(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-bold text-sm cursor-pointer transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {quizSelected !== null && (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-2xl text-sm border ${
                  quizSelected === currentQuizItem.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <p className="font-extrabold">
                  {quizSelected === currentQuizItem.correctIndex
                    ? 'Tepat sekali!'
                    : 'Hampir! Ini penjelasannya:'}
                </p>
                <p className="mt-1">{currentQuizItem.explanation}</p>
              </div>

              <button
                onClick={handleQuizNext}
                className="w-full game-btn-3d cursor-pointer py-3.5 px-6 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-base shadow-[0_5px_0_#2EA065] flex items-center justify-center gap-2"
              >
                {quizIdx < SCIENCE_QUIZ.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
