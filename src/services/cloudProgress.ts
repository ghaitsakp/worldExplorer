import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { AvatarId, PlayerProgress } from '../types/game';
import { getTodayKey } from '../utils/storage';

const VALID_AVATARS: AvatarId[] = ['raka', 'nadia', 'bima', 'sari'];

function clampInt(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function sanitizeDailySeconds(map: Record<string, number>): Record<string, number> {
  const entries = Object.entries(map || {})
    .filter(([k, v]) => typeof k === 'string' && k.length <= 16 && Number.isFinite(v) && v >= 0)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 30);
  const result: Record<string, number> = {};
  for (const [k, v] of entries) {
    result[k] = clampInt(v, 0, 86400);
  }
  return result;
}

function sanitizeProgressForFirestore(uid: string, progress: PlayerProgress) {
  const today = getTodayKey();
  const safeName = (progress.playerName || 'Penjelajah Muda').trim().slice(0, 30) || 'Penjelajah Muda';
  const safeAvatar: AvatarId = VALID_AVATARS.includes(progress.avatarId)
    ? progress.avatarId
    : 'raka';

  const safeMissions =
    progress.dailyMissions && progress.dailyMissions.date === today
      ? progress.dailyMissions
      : {
          date: today,
          countriesVisitedToday: [],
          historyQuestionsAnsweredToday: 0,
          flagsGuessedToday: [],
          claimedMissions: [],
        };

  return {
    ownerId: uid,
    playerName: safeName,
    avatarId: safeAvatar,
    hasCompletedOnboarding: Boolean(progress.hasCompletedOnboarding),
    xp: clampInt(progress.xp, 0, 1000000),
    coins: clampInt(progress.coins, 0, 1000000),
    stars: clampInt(progress.stars, 0, 1000000),
    visitedCountries: (progress.visitedCountries || []).slice(0, 60),
    completedChapters: (progress.completedChapters || []).slice(0, 200),
    completedCountryAdventures: (progress.completedCountryAdventures || []).slice(0, 60),
    masteredQuizCountries: (progress.masteredQuizCountries || []).slice(0, 60),
    masteredMiniGames: (progress.masteredMiniGames || []).slice(0, 300),
    guessedFlags: (progress.guessedFlags || []).slice(0, 60),
    foundCountries: (progress.foundCountries || []).slice(0, 60),
    matchedLandmarksCount: clampInt(progress.matchedLandmarksCount, 0, 100000),
    completedTimelines: clampInt(progress.completedTimelines, 0, 100000),
    completedCultureChallenges: clampInt(progress.completedCultureChallenges, 0, 100000),
    historyQuestionsAnswered: clampInt(progress.historyQuestionsAnswered, 0, 100000),
    correctQuizAnswers: clampInt(progress.correctQuizAnswers, 0, 100000),
    totalQuizQuestions: clampInt(progress.totalQuizQuestions, 0, 100000),
    unlockedAchievements: (progress.unlockedAchievements || []).slice(0, 30),
    lastCountryId: (progress.lastCountryId || 'indonesia').slice(0, 32),
    totalLearningSeconds: clampInt(progress.totalLearningSeconds, 0, 100000000),
    dailySeconds: sanitizeDailySeconds(progress.dailySeconds),
    dailyMissions: {
      date: safeMissions.date.slice(0, 16),
      countriesVisitedToday: (safeMissions.countriesVisitedToday || []).slice(0, 60),
      historyQuestionsAnsweredToday: clampInt(safeMissions.historyQuestionsAnsweredToday, 0, 1000),
      flagsGuessedToday: (safeMissions.flagsGuessedToday || []).slice(0, 60),
      claimedMissions: (safeMissions.claimedMissions || []).slice(0, 10),
    },
    settings: {
      soundEffects: Boolean(progress.settings?.soundEffects ?? true),
      backgroundMusic: Boolean(progress.settings?.backgroundMusic ?? true),
      narrationVoice: Boolean(progress.settings?.narrationVoice ?? true),
      reduceMotion: Boolean(progress.settings?.reduceMotion ?? false),
      largeText: Boolean(progress.settings?.largeText ?? false),
      dailyScreenTimeLimitMinutes: clampInt(
        progress.settings?.dailyScreenTimeLimitMinutes ?? 30,
        0,
        240
      ),
    },
  };
}

export async function loadOrCreateCloudProgress(
  uid: string,
  fallbackLocal: PlayerProgress,
  googleDisplayName?: string | null
): Promise<PlayerProgress> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as Record<string, unknown>;
      const today = getTodayKey();
      const rawDm = data.dailyMissions as PlayerProgress['dailyMissions'] | undefined;
      const dailyMissions =
        rawDm && rawDm.date === today
          ? rawDm
          : {
              date: today,
              countriesVisitedToday: [],
              historyQuestionsAnsweredToday: 0,
              flagsGuessedToday: [],
              claimedMissions: [],
            };

      const rawSettings = (data.settings || {}) as Partial<PlayerProgress['settings']>;

      return {
        ...fallbackLocal,
        hasCompletedOnboarding: Boolean(data.hasCompletedOnboarding),
        playerName:
          typeof data.playerName === 'string' && data.playerName.trim()
            ? data.playerName
            : fallbackLocal.playerName,
        avatarId: VALID_AVATARS.includes(data.avatarId as AvatarId)
          ? (data.avatarId as AvatarId)
          : fallbackLocal.avatarId,
        xp: Number(data.xp ?? 0),
        coins: Number(data.coins ?? 50),
        stars: Number(data.stars ?? 0),
        visitedCountries: Array.isArray(data.visitedCountries) ? data.visitedCountries : [],
        completedChapters: Array.isArray(data.completedChapters) ? data.completedChapters : [],
        completedCountryAdventures: Array.isArray(data.completedCountryAdventures)
          ? data.completedCountryAdventures
          : [],
        masteredQuizCountries: Array.isArray(data.masteredQuizCountries)
          ? data.masteredQuizCountries
          : [],
        masteredMiniGames: Array.isArray(data.masteredMiniGames) ? data.masteredMiniGames : [],
        guessedFlags: Array.isArray(data.guessedFlags) ? data.guessedFlags : [],
        foundCountries: Array.isArray(data.foundCountries) ? data.foundCountries : [],
        matchedLandmarksCount: Number(data.matchedLandmarksCount ?? 0),
        completedTimelines: Number(data.completedTimelines ?? 0),
        completedCultureChallenges: Number(data.completedCultureChallenges ?? 0),
        historyQuestionsAnswered: Number(data.historyQuestionsAnswered ?? 0),
        correctQuizAnswers: Number(data.correctQuizAnswers ?? 0),
        totalQuizQuestions: Number(data.totalQuizQuestions ?? 0),
        unlockedAchievements: Array.isArray(data.unlockedAchievements)
          ? data.unlockedAchievements
          : [],
        lastCountryId:
          typeof data.lastCountryId === 'string' ? data.lastCountryId : 'indonesia',
        totalLearningSeconds: Number(data.totalLearningSeconds ?? 0),
        dailySeconds:
          (data.dailySeconds as Record<string, number>) || { [today]: 0 },
        dailyMissions,
        settings: {
          ...fallbackLocal.settings,
          ...rawSettings,
          backgroundMusic: rawSettings.backgroundMusic ?? true,
        },
      };
    }

    // First-time sign in: create cloud document seeded with local progress (and Google first name if default)
    const initialName =
      fallbackLocal.playerName === 'Penjelajah Muda' && googleDisplayName
        ? googleDisplayName.split(' ')[0].slice(0, 20)
        : fallbackLocal.playerName;

    const seeded: PlayerProgress = {
      ...fallbackLocal,
      playerName: initialName,
    };

    const sanitized = sanitizeProgressForFirestore(uid, seeded);
    try {
      await setDoc(ref, {
        ...sanitized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (writeErr) {
      handleFirestoreError(writeErr, OperationType.CREATE, path);
    }
    return seeded;
  } catch (err) {
    // Avoid double-wrapping if already handled
    if (err instanceof Error && err.message.startsWith('{')) {
      throw err;
    }
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveCloudProgress(
  uid: string,
  progress: PlayerProgress
): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  const sanitized = sanitizeProgressForFirestore(uid, progress);
  // Exclude immutable ownerId on update per rules affectedKeys allowlist
  const { ownerId: _ignored, ...updatableFields } = sanitized;

  try {
    await updateDoc(ref, {
      ...updatableFields,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteCloudProgress(uid: string): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}
