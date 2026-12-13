import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { COUNTRIES } from '../../data/countries';
import { CountryData, TimelineEvent } from '../../types/game';
import { CountryFlag } from '../visuals/CountryFlag';
import { LandmarkIllustration } from '../visuals/LandmarkIllustration';
import { RealPhoto } from '../visuals/RealPhoto';
import {
  getCulturePhotoSpec,
  getLandmarkPhotoSpec,
  getQuestionPhotoSpec,
} from '../../data/realPhotoQueries';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface MiniGameCallbackProps {
  onSound: (type: 'correct' | 'wrong' | 'click') => void;
  onComplete: (payload: {
    score: number;
    total: number;
    landmarksMatched?: number;
    timelineCompleted?: boolean;
    cultureCompleted?: boolean;
  }) => void;
  onExit: () => void;
}

/* =========================================================
   GAME 4: COCOKKAN LANDMARK (DRAG & DROP + TAP TO MATCH)
   ========================================================= */
export const MatchLandmarkGame: React.FC<MiniGameCallbackProps> = ({
  onSound,
  onComplete,
  onExit,
}) => {
  const selectedCountries = useMemo(() => shuffle(COUNTRIES).slice(0, 4), []);
  const landmarkCards = useMemo(
    () =>
      shuffle(
        selectedCountries.map((c) => ({
          countryId: c.id,
          countryName: c.name,
          landmark: c.landmarks[0],
        }))
      ),
    [selectedCountries]
  );

  const [selectedLandmarkCountryId, setSelectedLandmarkCountryId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<string>('Tarik atau ketuk landmark, lalu ketuk negaranya!');

  const attemptMatch = (landmarkCountryId: string, targetCountryId: string) => {
    if (matchedIds.includes(targetCountryId)) return;
    if (landmarkCountryId === targetCountryId) {
      onSound('correct');
      const next = [...matchedIds, targetCountryId];
      setMatchedIds(next);
      setSelectedLandmarkCountryId(null);
      setFeedback('Cocok! Kamu benar!');
      if (next.length === selectedCountries.length) {
        const finalScore = Math.max(1, selectedCountries.length - Math.min(mistakes, 2));
        setTimeout(() => {
          onComplete({
            score: finalScore,
            total: selectedCountries.length,
            landmarksMatched: selectedCountries.length,
          });
        }, 650);
      }
    } else {
      onSound('wrong');
      setMistakes((m) => m + 1);
      setFeedback('Belum cocok, coba perhatikan ciri khas bangunannya ya!');
      setSelectedLandmarkCountryId(null);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold text-[#65D69A]">
            Cocokkan Landmark · {matchedIds.length}/{selectedCountries.length} Pasangan
          </p>
          <h2 className="font-display font-bold text-2xl text-slate-800">
            Pasangkan Landmark dengan Negaranya!
          </h2>
        </div>
        <button
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Keluar
        </button>
      </div>

      <div className="p-3 rounded-2xl bg-sky-50 border border-sky-100 text-xs sm:text-sm font-bold text-sky-900 text-center">
        {feedback}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Landmarks */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold text-slate-500 uppercase">1. Pilih / Tarik Landmark</p>
          {landmarkCards.map((item) => {
            const isMatched = matchedIds.includes(item.countryId);
            const isSelected = selectedLandmarkCountryId === item.countryId;
            return (
              <div
                key={item.landmark.id}
                draggable={!isMatched}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.countryId);
                  setSelectedLandmarkCountryId(item.countryId);
                }}
                onClick={() => {
                  if (!isMatched) {
                    onSound('click');
                    setSelectedLandmarkCountryId(item.countryId);
                  }
                }}
                className={`p-3 rounded-2xl border-2 flex items-center gap-3.5 transition-all ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 opacity-60'
                    : isSelected
                    ? 'bg-amber-50 border-[#FF9D50] shadow-md cursor-grab'
                    : 'bg-slate-50 border-slate-200 hover:border-sky-300 cursor-pointer'
                }`}
              >
                <div className="w-28 shrink-0">
                  <RealPhoto
                    spec={getLandmarkPhotoSpec(item.landmark, item.countryName)}
                    alt={item.landmark.name}
                    className="w-full h-18 border border-slate-200"
                    fallback={
                      <LandmarkIllustration
                        visualType={item.landmark.visualType}
                        className="w-full h-18"
                      />
                    }
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-base text-slate-800">
                    {item.landmark.name}
                  </h3>
                  <p className="text-xs text-slate-500">{item.landmark.era}</p>
                </div>
                {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              </div>
            );
          })}
        </div>

        {/* Right: Country Drop Targets */}
        <div className="space-y-3">
          <p className="text-xs font-extrabold text-slate-500 uppercase">2. Lepas / Ketuk Negara Tujuan</p>
          {selectedCountries.map((country) => {
            const isMatched = matchedIds.includes(country.id);
            return (
              <button
                key={country.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const droppedId = e.dataTransfer.getData('text/plain');
                  if (droppedId) attemptMatch(droppedId, country.id);
                }}
                onClick={() => {
                  if (selectedLandmarkCountryId) {
                    attemptMatch(selectedLandmarkCountryId, country.id);
                  }
                }}
                className={`w-full p-4 rounded-2xl border-2 border-dashed flex items-center justify-between gap-4 transition-all cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-400 border-solid'
                    : selectedLandmarkCountryId
                    ? 'bg-sky-50 border-[#55B9F5] hover:bg-sky-100'
                    : 'bg-slate-50 border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <CountryFlag countryId={country.id} size="md" />
                  <div className="text-left">
                    <h3 className="font-display font-bold text-lg text-slate-800">
                      {country.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {country.capital} · {country.continent}
                    </p>
                  </div>
                </div>
                {isMatched ? (
                  <span className="text-xs font-extrabold text-emerald-700">Cocok!</span>
                ) : (
                  <span className="text-xs font-bold text-slate-400">Taruh di sini</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   GAME 5: URUTKAN LINIMASA (TIMELINE CHALLENGE)
   ========================================================= */
export const TimelineChallengeGame: React.FC<MiniGameCallbackProps> = ({
  onSound,
  onComplete,
  onExit,
}) => {
  const initialEvents: TimelineEvent[] = useMemo(() => {
    const pool: TimelineEvent[] = [
      COUNTRIES.find((c) => c.id === 'egypt')!.timelineEvents[1], // 2560 SM
      COUNTRIES.find((c) => c.id === 'greece')!.timelineEvents[0], // 776 SM
      COUNTRIES.find((c) => c.id === 'indonesia')!.timelineEvents[0], // 825 M
      COUNTRIES.find((c) => c.id === 'france')!.timelineEvents[2], // 1889 M
      COUNTRIES.find((c) => c.id === 'usa')!.timelineEvents[2], // 1969 M
    ];
    return shuffle(pool);
  }, []);

  const [items, setItems] = useState<TimelineEvent[]>(initialEvents);
  const [checked, setChecked] = useState(false);

  const moveItem = (index: number, dir: -1 | 1) => {
    if (checked) return;
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= items.length) return;
    onSound('click');
    const copy = [...items];
    [copy[index], copy[targetIdx]] = [copy[targetIdx], copy[index]];
    setItems(copy);
  };

  const sortedCorrect = useMemo(
    () => [...items].sort((a, b) => a.yearSort - b.yearSort),
    [items]
  );

  const correctPositions = items.filter((ev, i) => ev.id === sortedCorrect[i].id).length;
  const allCorrect = correctPositions === items.length;

  const handleCheck = () => {
    setChecked(true);
    onSound(allCorrect ? 'correct' : 'wrong');
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-3xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold text-[#55B9F5]">Urutkan Linimasa Sejarah</p>
          <h2 className="font-display font-bold text-2xl text-slate-800">
            Susun dari Kejadian Paling Kuno ke Paling Baru!
          </h2>
        </div>
        <button
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Keluar
        </button>
      </div>

      <div className="space-y-3">
        {items.map((ev, idx) => {
          const isRightSpot = checked && ev.id === sortedCorrect[idx].id;
          const country = COUNTRIES.find((c) => c.id === ev.countryId);

          return (
            <div
              key={ev.id}
              className={`p-4 rounded-2xl border-2 flex items-center justify-between gap-4 ${
                checked
                  ? isRightSpot
                    ? 'bg-emerald-50 border-emerald-400'
                    : 'bg-rose-50 border-rose-300'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span className="w-8 h-8 rounded-xl bg-[#55B9F5] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <div className="w-20 h-14 shrink-0 hidden sm:block">
                  <RealPhoto
                    spec={getQuestionPhotoSpec(ev.title, ev.description, country)}
                    alt={ev.title}
                    className="w-full h-full border border-slate-200"
                    fallback={
                      <LandmarkIllustration
                        visualType={country?.landmarks[0]?.visualType || 'world'}
                        className="w-full h-full"
                      />
                    }
                  />
                </div>
                {country && <CountryFlag countryId={country.id} size="xs" />}
                <div>
                  <h3 className="font-display font-bold text-base text-slate-800">{ev.title}</h3>
                  <p className="text-xs text-slate-600">{ev.description}</p>
                  {checked && (
                    <p className="text-xs font-extrabold text-purple-700 mt-1">
                      Tahun Sejarah: {ev.yearLabel}
                    </p>
                  )}
                </div>
              </div>

              {!checked ? (
                <div className="flex items-center gap-1 shrink-0">
                  <GripVertical className="w-4 h-4 text-slate-300 hidden sm:block mr-1" />
                  <button
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Geser ke atas"
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-sky-50 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === items.length - 1}
                    aria-label="Geser ke bawah"
                    className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-sky-50 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              ) : isRightSpot ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      {!checked ? (
        <button
          onClick={handleCheck}
          className="w-full game-btn-3d cursor-pointer py-4 rounded-2xl bg-[#FF9D50] hover:bg-[#f28a38] text-white font-display font-bold text-lg shadow-[0_5px_0_#C25E14]"
        >
          Periksa Urutan Linimasa
        </button>
      ) : (
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-extrabold text-sm text-slate-800">
              {allCorrect
                ? 'Sempurna! Urutan sejarahmu 100% tepat!'
                : `Kamu menempatkan ${correctPositions} dari ${items.length} peristiwa di posisi tepat.`}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Urutan benar: Piramida Giza (2560 SM) → Olimpiade Pertama (776 SM) → Candi Borobudur (825 M) → Menara Eiffel (1889) → Apollo 11 (1969).
            </p>
          </div>
          <button
            onClick={() =>
              onComplete({
                score: correctPositions,
                total: items.length,
                timelineCompleted: true,
              })
            }
            className="game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#65D69A] text-white font-display font-bold text-sm shadow-[0_4px_0_#2EA065] flex items-center gap-2 shrink-0"
          >
            Ambil Hadiah
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   GAME 6: PENJELAJAH BUDAYA (CULTURE EXPLORER)
   ========================================================= */
export const CultureExplorerGame: React.FC<MiniGameCallbackProps> = ({
  onSound,
  onComplete,
  onExit,
}) => {
  const rounds = useMemo(() => shuffle(COUNTRIES).slice(0, 5), []);
  const [idx, setIdx] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const target = rounds[idx];
  const options = useMemo(() => {
    const others = shuffle(COUNTRIES.filter((c) => c.id !== target.id)).slice(0, 3);
    return shuffle([target, ...others]);
  }, [target]);

  const clueMode = idx % 2 === 0 ? 'food' : 'tradition';

  const handlePick = (c: CountryData) => {
    if (pickedId) return;
    setPickedId(c.id);
    const ok = c.id === target.id;
    onSound(ok ? 'correct' : 'wrong');
    if (ok) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 < rounds.length) {
      setIdx((i) => i + 1);
      setPickedId(null);
    } else {
      onComplete({
        score,
        total: rounds.length,
        cultureCompleted: true,
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold text-[#FF9D50]">
            Penjelajah Budaya · Tantangan {idx + 1}/{rounds.length}
          </p>
          <h2 className="font-display font-bold text-2xl text-slate-800">
            Dari negara manakah budaya ini berasal?
          </h2>
        </div>
        <button
          onClick={onExit}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Keluar
        </button>
      </div>

      <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        <div className="sm:col-span-5">
          <RealPhoto
            spec={getCulturePhotoSpec(target, clueMode)}
            alt={clueMode === 'food' ? target.culture.food : target.culture.tradition}
            className="w-full h-44 border border-amber-200 shadow-sm"
            showBadge
            fallback={
              <LandmarkIllustration
                visualType={target.landmarks[0]?.visualType || 'world'}
                className="w-full h-44"
              />
            }
          />
        </div>
        <div className="sm:col-span-7 text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-700">
            <Sparkles className="w-4 h-4" />
            {clueMode === 'food' ? 'Kuliner Khas' : 'Tradisi & Pakaian Adat'}
          </div>
          <h3 className="font-display font-bold text-2xl text-slate-800">
            {clueMode === 'food' ? target.culture.food : target.culture.tradition}
          </h3>
          <p className="text-sm text-slate-600">
            {clueMode === 'food' ? target.culture.foodDesc : target.culture.traditionDesc}
          </p>
          <p className="text-xs font-bold text-slate-500 pt-1">
            Pakaian Tradisional: {target.culture.clothing}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {options.map((opt) => {
          const isPicked = pickedId === opt.id;
          const isRight = opt.id === target.id;
          let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50';
          if (pickedId) {
            if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
            else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-slate-50 border-slate-100 text-slate-400';
          }
          return (
            <button
              key={opt.id}
              onClick={() => handlePick(opt)}
              className={`p-4 rounded-2xl border-2 font-display font-bold text-lg cursor-pointer flex items-center gap-3 ${cls}`}
            >
              <CountryFlag countryId={opt.id} size="sm" />
              <span className="flex-1 text-left">{opt.name}</span>
              {pickedId && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              {pickedId && isPicked && !isRight && <XCircle className="w-5 h-5 text-rose-600" />}
            </button>
          );
        })}
      </div>

      {pickedId && (
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm font-bold text-slate-800">
            {pickedId === target.id
              ? `Benar! Ini adalah budaya kebanggaan dari ${target.name}.`
              : `Jawabannya adalah ${target.name} (${target.continent}).`}
          </p>
          <button
            onClick={handleNext}
            className="game-btn-3d cursor-pointer px-5 py-3 rounded-2xl bg-[#FF9D50] text-white font-display font-bold text-sm shadow-[0_4px_0_#C25E14] flex items-center gap-2 shrink-0"
          >
            {idx + 1 < rounds.length ? 'Lanjut' : 'Lihat Hasil'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
