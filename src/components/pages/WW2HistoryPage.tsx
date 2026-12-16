import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe2,
  HelpCircle,
  Info,
  Landmark,
  Lightbulb,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { InteractiveObject, PlayerProgress, QuizSessionResult } from '../../types/game';
import { getCountryById } from '../../data/countries';
import {
  WW1_ARTIFACTS_AND_SITES,
  WW1_CHAPTERS,
  WW1_FIGURES,
  WW1_QUIZ,
  WW1_THEATER_COUNTRIES,
  WW1_TIMELINE_EVENTS,
} from '../../data/ww1History';
import {
  WW2_ARTIFACTS_AND_SITES,
  WW2_CHAPTERS,
  WW2_FIGURES,
  WW2_QUIZ,
  WW2_THEATER_COUNTRIES,
  WW2_TIMELINE_EVENTS,
} from '../../data/ww2History';
import {
  getFigurePhotoSpec,
  getWW2ChapterPhotoSpec,
} from '../../data/realPhotoQueries';
import { ExplorerCharacter } from '../visuals/ExplorerCharacter';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import { speakIndonesian, stopSpeech } from '../../utils/audio';

export type WorldWarEra = 'ww1' | 'ww2';

interface WW2HistoryPageProps {
  progress: PlayerProgress;
  initialEra?: WorldWarEra;
  onBackHome: () => void;
  onVisitCountry: (countryId: string) => void;
  onCompleteWW2Chapter: (
    era: WorldWarEra,
    chapterId: string
  ) => {
    xpGained: number;
    countryBonusXp: number;
    alreadyCompleted: boolean;
  };
  onSound: (type: 'correct' | 'wrong' | 'click') => void;
  onFinishWW2Quiz: (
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

type WorldWarTab = 'chapters' | 'figures' | 'countries' | 'quiz';

export const WW2HistoryPage: React.FC<WW2HistoryPageProps> = ({
  progress,
  initialEra = 'ww1',
  onBackHome,
  onVisitCountry,
  onCompleteWW2Chapter,
  onSound,
  onFinishWW2Quiz,
}) => {
  const [era, setEra] = useState<WorldWarEra>(initialEra);
  const [activeTab, setActiveTab] = useState<WorldWarTab>('chapters');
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

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    setEra(initialEra);
    setChapterIdx(0);
    setSelectedObject(null);
    setSelectedAnswer(null);
    setAnswerFeedback(null);
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore(0);
  }, [initialEra]);

  const isWW1 = era === 'ww1';
  const chapters = isWW1 ? WW1_CHAPTERS : WW2_CHAPTERS;
  const figures = isWW1 ? WW1_FIGURES : WW2_FIGURES;
  const artifacts = isWW1 ? WW1_ARTIFACTS_AND_SITES : WW2_ARTIFACTS_AND_SITES;
  const theaterCountries = isWW1 ? WW1_THEATER_COUNTRIES : WW2_THEATER_COUNTRIES;
  const timelineEvents = isWW1 ? WW1_TIMELINE_EVENTS : WW2_TIMELINE_EVENTS;
  const quizItems = isWW1 ? WW1_QUIZ : WW2_QUIZ;

  const ww1CompletedCount = WW1_CHAPTERS.filter((ch) =>
    progress.completedChapters.includes(`ww1:${ch.id}`)
  ).length;
  const ww2CompletedCount = WW2_CHAPTERS.filter((ch) =>
    progress.completedChapters.includes(`ww2:${ch.id}`)
  ).length;

  const chapter = chapters[Math.min(chapterIdx, chapters.length - 1)];
  const isChapterDone = progress.completedChapters.includes(`${era}:${chapter.id}`);

  const handleSwitchEra = (nextEra: WorldWarEra) => {
    if (nextEra === era) return;
    stopSpeech();
    setIsSpeaking(false);
    onSound('click');
    setEra(nextEra);
    setChapterIdx(0);
    setSelectedObject(null);
    setSelectedAnswer(null);
    setAnswerFeedback(null);
    setQuizIdx(0);
    setQuizSelected(null);
    setQuizScore(0);
  };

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
      const reward = onCompleteWW2Chapter(era, chapter.id);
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

  const currentQuizItem = quizItems[Math.min(quizIdx, quizItems.length - 1)];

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
    const isLast = quizIdx >= quizItems.length - 1;
    if (isLast) {
      onFinishWW2Quiz(
        isWW1 ? 'ww1-quiz' : 'ww2-quiz',
        isWW1 ? 'Kuis Sejarah Perang Dunia I' : 'Kuis Sejarah Perang Dunia II',
        {
          score: quizScore,
          total: quizItems.length,
          historyCorrectCount: quizScore,
        }
      );
      return;
    }
    setQuizIdx((i) => i + 1);
    setQuizSelected(null);
  };

  const eraShortLabel = isWW1 ? 'PD I' : 'PD II';
  const eraTitle = isWW1 ? 'Perang Dunia I (1914–1918)' : 'Perang Dunia II (1939–1945)';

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
          Progres PD I: {ww1CompletedCount}/{WW1_CHAPTERS.length} Bab · PD II: {ww2CompletedCount}/
          {WW2_CHAPTERS.length} Bab
          {ww1CompletedCount === WW1_CHAPTERS.length &&
            ww2CompletedCount === WW2_CHAPTERS.length &&
            ' · Duta Perdamaian Dunia!'}
        </div>
      </div>

      {/* Hero Banner with Era Switcher */}
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#EEF6FF] via-[#F7FAFF] to-[#FFFDF5] border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-xs font-extrabold text-[#2589D8] tracking-wide">
              Arsip Sejarah Dunia · 1914 – 1945 · Seri Perdamaian
            </p>
            <h1
              className="font-display font-bold text-3xl sm:text-4xl text-slate-900 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Sejarah Perang Dunia I &amp; II
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              {isWW1
                ? 'Jelajahi peristiwa penting tahun 1914–1918 secara aman dan bermakna: kisah Gencatan Senjata Natal, mobil sinar-X Marie Curie, merpati pos Cher Ami, hingga berdirinya Liga Bangsa-Bangsa!'
                : 'Pelajari peristiwa penting tahun 1939–1945 secara aman dan bermakna: penyelamatan warga di Dunkirk, pemecah kode Enigma & radar, harapan Anne Frank, Proklamasi Kemerdekaan Indonesia 1945, hingga berdirinya PBB!'}
            </p>

            {/* Primary Era Switcher: PD I vs PD II */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleSwitchEra('ww1')}
                className={`px-4 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-display font-bold cursor-pointer transition-all whitespace-nowrap ${
                  isWW1
                    ? 'bg-[#FF9D50] border-[#E07C2E] text-white shadow-[0_3px_0_#C25E14]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-[#FF9D50]'
                }`}
              >
                Perang Dunia I (1914–1918) · {ww1CompletedCount}/{WW1_CHAPTERS.length} Bab
              </button>
              <button
                type="button"
                onClick={() => handleSwitchEra('ww2')}
                className={`px-4 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-display font-bold cursor-pointer transition-all whitespace-nowrap ${
                  !isWW1
                    ? 'bg-[#9A83F5] border-[#7B61E8] text-white shadow-[0_3px_0_#5D42CC]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-[#9A83F5]'
                }`}
              >
                Perang Dunia II (1939–1945) · {ww2CompletedCount}/{WW2_CHAPTERS.length} Bab
              </button>
            </div>

            {/* Section Tabs */}
            <div className="pt-1 flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 w-fit">
              {[
                { id: 'chapters' as const, label: `Petualangan ${chapters.length} Bab`, icon: BookOpen },
                { id: 'figures' as const, label: 'Tokoh & Penemuan', icon: Users },
                { id: 'countries' as const, label: 'Negara Terlibat', icon: Globe2 },
                { id: 'quiz' as const, label: `Kuis ${eraShortLabel} (${quizItems.length} Soal)`, icon: HelpCircle },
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
                        ? 'bg-[#55B9F5] text-white shadow-xs'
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
                spec={getWW2ChapterPhotoSpec(isWW1 ? 'ww1-ch-2' : 'ww2-ch-5')}
                alt={
                  isWW1
                    ? 'Gencatan Senjata Natal 1914 Perang Dunia I'
                    : 'Proklamasi Kemerdekaan Indonesia 1945'
                }
                className="w-full h-36"
                showBadge
                fallback={
                  <LandmarkIllustration
                    visualType={isWW1 ? 'tower' : 'monas'}
                    className="w-full h-36"
                  />
                }
              />
              <p className="text-center text-xs font-bold text-slate-600 mt-2">
                {isWW1
                  ? 'Natal 1914 · Sepak Bola Persahabatan & Awal Perdamaian'
                  : '17 Agustus 1945 · Indonesia Merdeka di Akhir PD II'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TAB 1: INTERACTIVE CHAPTER STORY */}
      {activeTab === 'chapters' && (
        <div className="space-y-6">
          {/* Chronological Timeline Bar */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-200 overflow-x-auto">
            <div className="flex items-center gap-3 min-w-max">
              {chapters.map((ch, idx) => {
                const completed = progress.completedChapters.includes(`${era}:${ch.id}`);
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
                        <p className="text-[11px] font-bold opacity-85">
                          {eraShortLabel} · Bab {ch.chapterNumber} · {ch.period}
                        </p>
                        <p className="text-xs font-extrabold whitespace-nowrap max-w-[180px] truncate">
                          {ch.title}
                        </p>
                      </div>
                    </button>
                    {idx < chapters.length - 1 && (
                      <div className="w-5 h-0.5 bg-slate-200 shrink-0" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Two-Zone Storytelling Stage */}
          <motion.div
            key={chapter.id}
            initial={progress.settings.reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Zone: Photo Stage & Hotspot Discovery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-extrabold text-[#9A83F5]">
                    {eraTitle} · Bab {chapter.chapterNumber}
                  </span>
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setSceneMode('photo')}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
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
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                        sceneMode === 'illustration'
                          ? 'bg-[#55B9F5] text-white shadow-xs'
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
                      spec={getWW2ChapterPhotoSpec(chapter.id)}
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
                            : 'bg-white/95 text-slate-800 border-[#55B9F5] hover:scale-105'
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
                      className="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row gap-3.5 items-start"
                    >
                      <div className="w-full sm:w-28 h-24 shrink-0">
                        <RealPhoto
                          spec={getWW2ChapterPhotoSpec(selectedObject.id)}
                          alt={selectedObject.label}
                          className="w-full h-full border border-amber-200"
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
                      Ketuk tombol benda bercahaya di atas foto untuk membuka artefak &amp; fakta sejarahnya!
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
                  <p className="text-xs font-extrabold text-[#2589D8]">Pemandu Sejarah Dunia</p>
                  <p className="text-sm font-bold text-slate-700 mt-0.5">
                    {answerFeedback?.correct
                      ? 'Hebat! Kamu menyelesaikan tantangan bab ini dan meraih XP!'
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

            {/* Right Zone: Story & Chapter Check */}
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
                    Fakta Sejarah &amp; Pelajaran Perdamaian
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {chapter.factVsLegend}
                  </p>
                </div>
              </div>

              {/* Knowledge Challenge */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#9A83F5]" />
                    Tantangan Bab {chapter.chapterNumber}
                  </h3>
                  <span className="text-xs font-extrabold text-purple-600 tabular-nums">+20 XP</span>
                </div>

                <p className="font-bold text-slate-800 text-sm sm:text-base bg-purple-50/70 p-4 rounded-2xl border border-purple-100">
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
                          Benar sekali!{' '}
                          {answerFeedback.alreadyCompleted
                            ? '(Bab ini sudah diselesaikan sebelumnya)'
                            : `+${answerFeedback.xpGained} XP`}
                          {answerFeedback.countryBonusXp > 0 &&
                            ` + Bonus Tuntas Seri ${eraShortLabel} +${answerFeedback.countryBonusXp} XP!`}
                        </p>
                        <p className="mt-1">{chapter.checkQuestion.explanation}</p>
                      </>
                    ) : (
                      <p className="font-bold">
                        Belum tepat, coba baca kembali cerita di atas dan pilih jawaban lain ya!
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={() => handleSelectChapter(Math.max(0, chapterIdx - 1))}
                  disabled={chapterIdx === 0}
                  className="px-5 py-3 rounded-2xl bg-white border border-slate-200 text-sm font-bold text-slate-700 disabled:opacity-40 cursor-pointer flex items-center gap-2 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Bab Sebelumnya
                </button>

                {chapterIdx < chapters.length - 1 ? (
                  <button
                    onClick={() => handleSelectChapter(chapterIdx + 1)}
                    className="game-btn-3d cursor-pointer px-6 py-3 rounded-2xl bg-[#55B9F5] hover:bg-[#3ea8e8] text-white font-display font-bold text-base shadow-[0_4px_0_#2589D8] flex items-center gap-2 whitespace-nowrap"
                  >
                    Bab Berikutnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    {isWW1 && (
                      <button
                        onClick={() => handleSwitchEra('ww2')}
                        className="cursor-pointer px-4 py-3 rounded-2xl bg-[#9A83F5] hover:bg-[#866ce8] text-white font-display font-bold text-sm shadow-[0_4px_0_#5D42CC] flex items-center gap-1.5 whitespace-nowrap"
                      >
                        Lanjut Era PD II
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        stopSpeech();
                        setIsSpeaking(false);
                        setActiveTab('quiz');
                      }}
                      className="game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#65D69A] hover:bg-[#4dc988] text-white font-display font-bold text-base shadow-[0_4px_0_#2EA065] flex items-center gap-2 whitespace-nowrap"
                    >
                      <HelpCircle className="w-4 h-4" />
                      Kuis {eraShortLabel}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* TAB 2: HISTORICAL FIGURES & INVENTIONS */}
      {activeTab === 'figures' && (
        <div className="space-y-8">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800 flex items-center gap-2 mb-4">
              <Users className="w-6 h-6 text-[#55B9F5]" />
              Tokoh Penting Era {eraTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {figures.map((fig) => (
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
                        <p className="text-xs font-bold text-[#2589D8] mt-0.5">{fig.role}</p>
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
              <Landmark className="w-6 h-6 text-[#FF9D50]" />
              Penemuan, Artefak &amp; Situs Bersejarah {eraShortLabel}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {artifacts.map((art) => (
                <div
                  key={art.id}
                  className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between gap-3"
                >
                  <div>
                    <RealPhoto
                      spec={{ wikiTitle: art.wikiTitle, searchQuery: art.searchQuery }}
                      alt={art.name}
                      className="w-full h-40 mb-3.5 border border-slate-100"
                      showBadge
                      fallback={
                        <LandmarkIllustration visualType={art.visualType} className="w-full h-40" />
                      }
                    />
                    <p className="text-xs font-extrabold text-[#FF9D50]">
                      {art.countryLabel} · {art.era}
                    </p>
                    <h3 className="font-display font-bold text-lg text-slate-800 mt-1">
                      {art.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {art.description}
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                    <span className="font-extrabold inline-flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5 text-emerald-600" />
                      Pelajaran Masa Kini:
                    </span>{' '}
                    {art.peaceLesson}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TIMELINE & INVOLVED COUNTRIES */}
      {activeTab === 'countries' && (
        <div className="space-y-8">
          {/* Chronological Bridge Banner connecting WWI and WWII */}
          <div className="bg-gradient-to-r from-amber-50 via-white to-purple-50 rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-extrabold text-[#FF9D50]">
                Jembatan Sejarah 1914 – 1945
              </p>
              <h3 className="font-display font-bold text-lg text-slate-800">
                Bagaimana Perang Dunia I &amp; II Saling Terhubung?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
                Setelah PD I berakhir (1918), dunia membentuk Liga Bangsa-Bangsa (1920) agar konflik tidak terulang. Namun kerja sama saat itu belum cukup kuat sehingga muncul krisis baru dan pecahlah PD II (1939–1945). Dari pelajaran dua perang besar inilah negara-negara sepakat membangun PBB (1945) yang jauh lebih kokoh!
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSwitchEra(isWW1 ? 'ww2' : 'ww1')}
              className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:border-[#55B9F5] text-xs font-extrabold text-[#2589D8] cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
            >
              Lihat Era {isWW1 ? 'Perang Dunia II (1939–1945)' : 'Perang Dunia I (1914–1918)'}
            </button>
          </div>

          {/* Chronological Timeline Strip */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
            <h2 className="font-display font-bold text-2xl text-slate-800">
              Linimasa Penting {eraTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {timelineEvents.map((ev, idx) => (
                <div
                  key={ev.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <p className="text-xs font-extrabold text-[#2589D8] tabular-nums">
                    0{idx + 1}. {ev.yearLabel}
                  </p>
                  <h3 className="font-display font-bold text-base text-slate-800">{ev.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Countries Involved */}
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-800 mb-2">
              Jelajahi Negara-Negara Terkait Sejarah {eraShortLabel}
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Ketuk salah satu kartu negara untuk terbang ke halaman profil dan sejarah lengkap negara tersebut!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {theaterCountries.map((item) => {
                const country = getCountryById(item.countryId);
                return (
                  <button
                    key={item.countryId}
                    onClick={() => onVisitCountry(item.countryId)}
                    className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 hover:border-[#55B9F5] transition-colors text-left cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3.5">
                      <CountryFlag countryId={country.id} size="md" />
                      <div>
                        <p className="text-xs font-extrabold text-[#9A83F5]">
                          {item.theater} · {item.eraNote}
                        </p>
                        <h3 className="font-display font-bold text-xl text-slate-800">
                          {country.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.roleTitle}</p>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2589D8]">
                      <span>Kunjungi {country.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: INTERACTIVE QUIZ */}
      {activeTab === 'quiz' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold text-[#9A83F5]">
                Kuis Edukasi {eraTitle}
              </p>
              <h2 className="font-display font-bold text-2xl text-slate-800">
                Uji Pengetahuan Sejarahmu
              </h2>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-xs font-bold text-slate-500">
                Soal {quizIdx + 1}/{quizItems.length}
              </p>
              <p className="font-display font-bold text-base text-emerald-600">
                Skor: {quizScore}
              </p>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#55B9F5] rounded-full transition-all duration-300"
              style={{ width: `${((quizIdx + 1) / quizItems.length) * 100}%` }}
            />
          </div>

          <RealPhoto
            spec={{
              wikiTitle: currentQuizItem.wikiTitle,
              searchQuery: currentQuizItem.searchQuery,
            }}
            alt={`Ilustrasi soal ${quizIdx + 1}`}
            className="w-full h-48 border border-slate-200"
            showBadge
            fallback={<LandmarkIllustration visualType="palace" className="w-full h-48" />}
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
                className="w-full game-btn-3d cursor-pointer py-3.5 px-6 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] text-white font-display font-bold text-base shadow-[0_5px_0_#C25E14] flex items-center justify-center gap-2"
              >
                {quizIdx < quizItems.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Kuis'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
