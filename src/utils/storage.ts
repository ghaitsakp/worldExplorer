import { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'world_explorer_progress_v1';

export function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createInitialProgress(): PlayerProgress {
  const today = getTodayKey();
  return {
    hasCompletedOnboarding: false,
    playerName: 'Penjelajah Muda',
    avatarId: 'raka',
    xp: 0,
    coins: 50,
    stars: 0,
    visitedCountries: [],
    completedChapters: [],
    completedCountryAdventures: [],
    masteredQuizCountries: [],
    masteredMiniGames: [],
    guessedFlags: [],
    foundCountries: [],
    matchedLandmarksCount: 0,
    completedTimelines: 0,
    completedCultureChallenges: 0,
    historyQuestionsAnswered: 0,
    correctQuizAnswers: 0,
    totalQuizQuestions: 0,
    unlockedAchievements: [],
    lastCountryId: 'indonesia',
    totalLearningSeconds: 0,
    dailySeconds: { [today]: 0 },
    dailyMissions: {
      date: today,
      countriesVisitedToday: [],
      historyQuestionsAnsweredToday: 0,
      flagsGuessedToday: [],
      claimedMissions: [],
    },
    settings: {
      soundEffects: true,
      backgroundMusic: true,
      narrationVoice: true,
      reduceMotion: false,
      largeText: false,
      dailyScreenTimeLimitMinutes: 30,
    },
  };
}

export function loadProgress(): PlayerProgress {
  const fallback = createInitialProgress();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const today = getTodayKey();
    const dailyMissions =
      parsed.dailyMissions && parsed.dailyMissions.date === today
        ? parsed.dailyMissions
        : {
            date: today,
            countriesVisitedToday: [],
            historyQuestionsAnsweredToday: 0,
            flagsGuessedToday: [],
            claimedMissions: [],
          };

    return {
      ...fallback,
      ...parsed,
      dailyMissions,
      dailySeconds: { ...(parsed.dailySeconds || {}), [today]: parsed.dailySeconds?.[today] || 0 },
      settings: {
        ...fallback.settings,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetProgressStorage(): PlayerProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh);
  return fresh;
}
