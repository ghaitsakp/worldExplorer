/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';
import { User, onAuthStateChanged } from 'firebase/auth';
import {
  AvatarId,
  PageId,
  PlayerProgress,
  QuizSessionResult,
} from './types/game';
import { COUNTRIES, getCountryById, getCountryMusicTheme } from './data/countries';
import { WW1_CHAPTERS } from './data/ww1History';
import { WW2_CHAPTERS } from './data/ww2History';
import { SCIENCE_CHAPTERS } from './data/scienceHistory';
import { getLevelInfo } from './data/achievements';
import {
  getTodayKey,
  loadProgress,
  resetProgressStorage,
  saveProgress,
} from './utils/storage';
import { bgMusic, playSound, stopSpeech } from './utils/audio';
import { auth, signInWithGoogle, signOutUser } from './firebase';
import {
  deleteCloudProgress,
  loadOrCreateCloudProgress,
  saveCloudProgress,
} from './services/cloudProgress';
import { deleteLeaderboardEntry, syncLeaderboardEntry } from './services/leaderboard';
import { AppShell } from './components/layout/AppShell';
import { SplashScreen } from './components/pages/SplashScreen';
import { OnboardingPage } from './components/pages/OnboardingPage';
import { CharacterSelectPage } from './components/pages/CharacterSelectPage';
import { HomeDashboard } from './components/pages/HomeDashboard';
import { WorldMapPage } from './components/pages/WorldMapPage';
import { CountryExplorerPage } from './components/pages/CountryExplorerPage';
import { HistoryAdventurePage } from './components/pages/HistoryAdventurePage';
import { WorldWarEra, WW2HistoryPage } from './components/pages/WW2HistoryPage';
import { ScienceExplorerPage } from './components/pages/ScienceExplorerPage';
import { ActiveMiniGameType, MiniGamesPage } from './components/pages/MiniGamesPage';
import { QuizResultsPage } from './components/pages/QuizResultsPage';
import { AchievementsPage } from './components/pages/AchievementsPage';
import { CollectionPage } from './components/pages/CollectionPage';
import { LeaderboardPage } from './components/pages/LeaderboardPage';
import { ParentDashboardPage } from './components/pages/ParentDashboardPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { OfflineIndicator } from './components/pwa/PWAInstallControls';

function evaluateAchievements(next: PlayerProgress): {
  updated: PlayerProgress;
  newlyUnlocked: string[];
} {
  const unlocked = new Set(next.unlockedAchievements);
  const newlyUnlocked: string[] = [];

  const check = (id: string, condition: boolean) => {
    if (condition && !unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  check('first_explorer', next.visitedCountries.length >= 1);
  check('flag_master', next.guessedFlags.length >= 10);
  check('history_detective', next.historyQuestionsAnswered >= 10);
  check('world_traveler', next.visitedCountries.length >= 10);
  check(
    'culture_expert',
    next.completedCultureChallenges + Math.floor(next.matchedLandmarksCount / 4) >= 5
  );
  check('time_keeper', next.completedTimelines >= 3);

  return {
    updated: { ...next, unlockedAchievements: Array.from(unlocked) },
    newlyUnlocked,
  };
}

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [page, setPage] = useState<PageId>('splash');
  const [activeCountryId, setActiveCountryId] = useState<string>(
    () => loadProgress().lastCountryId || 'indonesia'
  );
  const [miniGameStart, setMiniGameStart] = useState<{
    game: ActiveMiniGameType;
    countryId?: string;
    key: number;
  }>({ game: null, countryId: undefined, key: 0 });
  const [worldWarEra, setWorldWarEra] = useState<WorldWarEra>('ww1');
  const [lastQuizResult, setLastQuizResult] = useState<QuizSessionResult | null>(null);
  const [levelUpBanner, setLevelUpBanner] = useState<{
    level: number;
    title: string;
  } | null>(null);
  const [dismissedScreenTimeBanner, setDismissedScreenTimeBanner] = useState(false);

  // Firebase Auth & Cloud Sync state
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const cloudHydratedUid = useRef<string | null>(null);
  const cloudSaveTimer = useRef<number | null>(null);
  const latestProgressRef = useRef(progress);
  latestProgressRef.current = progress;

  // 1. Auth Readiness Gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      setAuthReady(true);

      if (user && cloudHydratedUid.current !== user.uid) {
        setAuthLoading(true);
        setAuthError(null);
        try {
          const hydrated = await loadOrCreateCloudProgress(
            user.uid,
            latestProgressRef.current,
            user.displayName
          );
          cloudHydratedUid.current = user.uid;
          setProgress(hydrated);
          setActiveCountryId(hydrated.lastCountryId || 'indonesia');
          syncLeaderboardEntry(user.uid, hydrated).catch(() => {});
          if (hydrated.hasCompletedOnboarding) {
            setPage((cur) => (cur === 'splash' || cur === 'onboarding' || cur === 'character-select' ? 'home' : cur));
          }
        } catch {
          setAuthError('Gagal menyinkronkan data akun Google. Progres lokal tetap aman.');
        } finally {
          setAuthLoading(false);
        }
      } else if (!user) {
        cloudHydratedUid.current = null;
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Always persist locally
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // 3. Quota-efficient debounced Firestore sync on meaningful progress/settings changes
  const meaningfulSyncFingerprint = JSON.stringify({
    hasCompletedOnboarding: progress.hasCompletedOnboarding,
    playerName: progress.playerName,
    avatarId: progress.avatarId,
    xp: progress.xp,
    coins: progress.coins,
    stars: progress.stars,
    visitedCountries: progress.visitedCountries,
    completedChapters: progress.completedChapters,
    completedCountryAdventures: progress.completedCountryAdventures,
    masteredQuizCountries: progress.masteredQuizCountries,
    masteredMiniGames: progress.masteredMiniGames,
    guessedFlags: progress.guessedFlags,
    foundCountries: progress.foundCountries,
    matchedLandmarksCount: progress.matchedLandmarksCount,
    completedTimelines: progress.completedTimelines,
    completedCultureChallenges: progress.completedCultureChallenges,
    historyQuestionsAnswered: progress.historyQuestionsAnswered,
    correctQuizAnswers: progress.correctQuizAnswers,
    totalQuizQuestions: progress.totalQuizQuestions,
    unlockedAchievements: progress.unlockedAchievements,
    lastCountryId: progress.lastCountryId,
    dailyMissions: progress.dailyMissions,
    settings: progress.settings,
  });

  useEffect(() => {
    if (!authReady || !authUser || cloudHydratedUid.current !== authUser.uid) {
      return;
    }
    if (cloudSaveTimer.current !== null) {
      window.clearTimeout(cloudSaveTimer.current);
    }
    cloudSaveTimer.current = window.setTimeout(() => {
      const snap = latestProgressRef.current;
      saveCloudProgress(authUser.uid, snap).catch(() => {});
      syncLeaderboardEntry(authUser.uid, snap).catch(() => {});
    }, 1800);

    return () => {
      if (cloudSaveTimer.current !== null) {
        window.clearTimeout(cloudSaveTimer.current);
      }
    };
  }, [authReady, authUser, meaningfulSyncFingerprint]);

  // 4. Periodic 30-second sync for learning time while active
  useEffect(() => {
    if (!authReady || !authUser || cloudHydratedUid.current !== authUser.uid) return;
    const syncTimeInterval = window.setInterval(() => {
      saveCloudProgress(authUser.uid, latestProgressRef.current).catch(() => {});
    }, 30000);
    return () => window.clearInterval(syncTimeInterval);
  }, [authReady, authUser]);

  // 5. Track learning time while user is exploring inside the app
  useEffect(() => {
    if (page === 'splash' || page === 'onboarding' || page === 'character-select') {
      return;
    }
    const timer = window.setInterval(() => {
      const today = getTodayKey();
      setProgress((prev) => ({
        ...prev,
        totalLearningSeconds: prev.totalLearningSeconds + 1,
        dailySeconds: {
          ...prev.dailySeconds,
          [today]: (prev.dailySeconds[today] || 0) + 1,
        },
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [page]);

  // 6. Cheerful Adventure Background Music lifecycle + country-adaptive theme
  useEffect(() => {
    if (page === 'country' || page === 'history') {
      const activeCountry = getCountryById(activeCountryId);
      bgMusic.setTheme(getCountryMusicTheme(activeCountry));
    } else {
      bgMusic.setTheme('adventure');
    }
  }, [page, activeCountryId]);

  useEffect(() => {
    if (!progress.settings.backgroundMusic) {
      bgMusic.stop();
      return;
    }

    const startOnGesture = () => {
      if (latestProgressRef.current.settings.backgroundMusic) {
        bgMusic.start();
      }
    };

    window.addEventListener('pointerdown', startOnGesture, { once: true });
    window.addEventListener('keydown', startOnGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', startOnGesture);
      window.removeEventListener('keydown', startOnGesture);
    };
  }, [progress.settings.backgroundMusic]);

  const handleToggleMusic = () => {
    const nextVal = !progress.settings.backgroundMusic;
    handleUpdateSettings({ backgroundMusic: nextVal });
    if (nextVal) {
      bgMusic.start();
    } else {
      bgMusic.stop();
    }
  };

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setAuthError(null);
    playSound('click', progress.settings.soundEffects);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Login Google dibatalkan atau gagal. Coba lagi sebentar ya.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleLogout = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signOutUser();
      cloudHydratedUid.current = null;
    } catch {
      setAuthError('Gagal keluar dari akun Google.');
    } finally {
      setAuthLoading(false);
    }
  };

  const applyProgressUpdate = (updater: (prev: PlayerProgress) => PlayerProgress) => {
    setProgress((prev) => {
      const oldLevel = getLevelInfo(prev.xp).level;
      const draft = updater(prev);
      const { updated, newlyUnlocked } = evaluateAchievements(draft);
      const newLevelInfo = getLevelInfo(updated.xp);

      if (newLevelInfo.level > oldLevel) {
        playSound('levelup', updated.settings.soundEffects);
        setLevelUpBanner({ level: newLevelInfo.level, title: newLevelInfo.title });
      } else if (newlyUnlocked.length > 0) {
        playSound('unlock', updated.settings.soundEffects);
      }
      return updated;
    });
  };

  const navigate = (nextPage: PageId) => {
    stopSpeech();
    playSound('click', progress.settings.soundEffects);
    if (nextPage === 'minigames') {
      setMiniGameStart((prev) => ({ game: null, countryId: undefined, key: prev.key + 1 }));
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleVisitCountry = (countryId: string) => {
    setActiveCountryId(countryId);
    const today = getTodayKey();

    applyProgressUpdate((prev) => {
      const isNewCountry = !prev.visitedCountries.includes(countryId);
      const visitedCountries = isNewCountry
        ? [...prev.visitedCountries, countryId]
        : prev.visitedCountries;

      const todayVisited =
        prev.dailyMissions.date === today
          ? prev.dailyMissions.countriesVisitedToday
          : [];
      const countriesVisitedToday = todayVisited.includes(countryId)
        ? todayVisited
        : [...todayVisited, countryId];

      return {
        ...prev,
        lastCountryId: countryId,
        visitedCountries,
        xp: prev.xp + (isNewCountry ? 15 : 0),
        coins: prev.coins + (isNewCountry ? 10 : 0),
        dailyMissions: {
          ...prev.dailyMissions,
          date: today,
          countriesVisitedToday,
        },
      };
    });

    setPage('country');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCompleteChapter = (countryId: string, chapterId: string) => {
    const key = `${countryId}:${chapterId}`;
    const alreadyCompleted = progress.completedChapters.includes(key);
    const chaptersList =
      countryId === 'ww1'
        ? WW1_CHAPTERS
        : countryId === 'ww2'
        ? WW2_CHAPTERS
        : countryId === 'science'
        ? SCIENCE_CHAPTERS
        : getCountryById(countryId).chapters;

    if (alreadyCompleted) {
      playSound('correct', progress.settings.soundEffects);
      return { xpGained: 0, countryBonusXp: 0, alreadyCompleted: true };
    }

    const updatedChapters = [...progress.completedChapters, key];
    const allChaptersDone = chaptersList.every((ch) =>
      updatedChapters.includes(`${countryId}:${ch.id}`)
    );
    const countryAlreadyDone = progress.completedCountryAdventures.includes(countryId);
    const countryBonusXp =
      allChaptersDone && !countryAlreadyDone
        ? countryId === 'ww2'
          ? 60
          : 50
        : 0;

    playSound('correct', progress.settings.soundEffects);

    applyProgressUpdate((prev) => {
      const today = getTodayKey();
      const prevChapters = prev.completedChapters.includes(key)
        ? prev.completedChapters
        : [...prev.completedChapters, key];
      const prevAdventures =
        countryBonusXp > 0 && !prev.completedCountryAdventures.includes(countryId)
          ? [...prev.completedCountryAdventures, countryId]
          : prev.completedCountryAdventures;

      return {
        ...prev,
        completedChapters: prevChapters,
        completedCountryAdventures: prevAdventures,
        xp: prev.xp + 20 + countryBonusXp,
        coins: prev.coins + 15 + (countryBonusXp > 0 ? 30 : 0),
        stars: prev.stars + 1,
        historyQuestionsAnswered: prev.historyQuestionsAnswered + 1,
        dailyMissions: {
          ...prev.dailyMissions,
          date: today,
          historyQuestionsAnsweredToday:
            (prev.dailyMissions.date === today
              ? prev.dailyMissions.historyQuestionsAnsweredToday
              : 0) + 1,
        },
      };
    });

    return { xpGained: 20, countryBonusXp, alreadyCompleted: false };
  };

  const handleFinishMiniGame = (
    gameType: QuizSessionResult['gameType'],
    gameTitle: string,
    payload: {
      countryId?: string;
      score: number;
      total: number;
      guessedCountryIds?: string[];
      foundCountryIds?: string[];
      historyCorrectCount?: number;
      landmarksMatched?: number;
      timelineCompleted?: boolean;
      cultureCompleted?: boolean;
    }
  ) => {
    const activityKey =
      gameType === 'history-quiz' && payload.countryId
        ? `history-quiz:${payload.countryId}`
        : gameType;

    const alreadyMastered = progress.masteredMiniGames.includes(activityKey);
    const passed = payload.score >= Math.ceil(payload.total * 0.6);

    const xpEarned = alreadyMastered ? (passed ? 2 : 0) : passed ? 10 : 5;
    const coinsEarned = alreadyMastered ? (passed ? 5 : 0) : payload.score * 5 + (passed ? 10 : 0);
    const starsEarned =
      payload.score === payload.total ? 3 : passed ? 2 : payload.score > 0 ? 1 : 0;

    let newlyUnlockedBadges: string[] = [];

    setProgress((prev) => {
      const oldLevel = getLevelInfo(prev.xp).level;
      const today = getTodayKey();
      const prevGuessed = new Set(prev.guessedFlags);
      (payload.guessedCountryIds || []).forEach((id) => prevGuessed.add(id));

      const prevFound = new Set(prev.foundCountries);
      (payload.foundCountryIds || []).forEach((id) => prevFound.add(id));

      const todayFlags = new Set(
        prev.dailyMissions.date === today ? prev.dailyMissions.flagsGuessedToday : []
      );
      (payload.guessedCountryIds || []).forEach((id) => todayFlags.add(id));

      const masteredMiniGames =
        passed && !prev.masteredMiniGames.includes(activityKey)
          ? [...prev.masteredMiniGames, activityKey]
          : prev.masteredMiniGames;

      const masteredQuizCountries =
        gameType === 'history-quiz' &&
        payload.countryId &&
        passed &&
        !prev.masteredQuizCountries.includes(payload.countryId)
          ? [...prev.masteredQuizCountries, payload.countryId]
          : prev.masteredQuizCountries;

      const draft: PlayerProgress = {
        ...prev,
        xp: prev.xp + xpEarned,
        coins: prev.coins + coinsEarned,
        stars: prev.stars + starsEarned,
        guessedFlags: Array.from(prevGuessed),
        foundCountries: Array.from(prevFound),
        matchedLandmarksCount:
          prev.matchedLandmarksCount + (payload.landmarksMatched || 0),
        completedTimelines:
          prev.completedTimelines + (payload.timelineCompleted ? 1 : 0),
        completedCultureChallenges:
          prev.completedCultureChallenges + (payload.cultureCompleted ? 1 : 0),
        historyQuestionsAnswered:
          prev.historyQuestionsAnswered + (payload.historyCorrectCount || 0),
        correctQuizAnswers: prev.correctQuizAnswers + payload.score,
        totalQuizQuestions: prev.totalQuizQuestions + payload.total,
        masteredMiniGames,
        masteredQuizCountries,
        dailyMissions: {
          ...prev.dailyMissions,
          date: today,
          flagsGuessedToday: Array.from(todayFlags),
          historyQuestionsAnsweredToday:
            (prev.dailyMissions.date === today
              ? prev.dailyMissions.historyQuestionsAnsweredToday
              : 0) + (payload.historyCorrectCount || 0),
        },
      };

      const evaluated = evaluateAchievements(draft);
      newlyUnlockedBadges = evaluated.newlyUnlocked;

      const newLevelInfo = getLevelInfo(evaluated.updated.xp);
      if (newLevelInfo.level > oldLevel) {
        setLevelUpBanner({ level: newLevelInfo.level, title: newLevelInfo.title });
      }
      return evaluated.updated;
    });

    playSound('unlock', progress.settings.soundEffects);

    setLastQuizResult({
      gameType,
      gameTitle,
      countryId: payload.countryId,
      score: payload.score,
      total: payload.total,
      xpEarned,
      coinsEarned,
      starsEarned,
      newlyUnlockedBadges,
      alreadyMasteredNotice: alreadyMastered,
    });
    setPage('quiz-results');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleClaimDailyMission = (
    missionId: string,
    rewardCoins: number,
    rewardXp: number
  ) => {
    if (progress.dailyMissions.claimedMissions.includes(missionId)) return;
    playSound('coin', progress.settings.soundEffects);
    applyProgressUpdate((prev) => ({
      ...prev,
      coins: prev.coins + rewardCoins,
      xp: prev.xp + rewardXp,
      dailyMissions: {
        ...prev.dailyMissions,
        claimedMissions: [...prev.dailyMissions.claimedMissions, missionId],
      },
    }));
  };

  const handleConfirmCharacter = (avatarId: AvatarId, name: string) => {
    playSound('unlock', progress.settings.soundEffects);
    applyProgressUpdate((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      avatarId,
      playerName: name,
    }));
    setPage('home');
  };

  const handleUpdateSettings = (patch: Partial<PlayerProgress['settings']>) => {
    if (patch.backgroundMusic === true) {
      bgMusic.start();
    } else if (patch.backgroundMusic === false) {
      bgMusic.stop();
    }
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const handleResetProgress = async () => {
    const fresh = resetProgressStorage();
    setProgress(fresh);
    setActiveCountryId('indonesia');
    if (authUser) {
      await deleteCloudProgress(authUser.uid).catch(() => {});
      await deleteLeaderboardEntry(authUser.uid).catch(() => {});
      cloudHydratedUid.current = null;
      const reseeded = await loadOrCreateCloudProgress(
        authUser.uid,
        fresh,
        authUser.displayName
      ).catch(() => fresh);
      cloudHydratedUid.current = authUser.uid;
      setProgress(reseeded);
      syncLeaderboardEntry(authUser.uid, reseeded).catch(() => {});
    }
    setPage('splash');
  };

  const todaySec = progress.dailySeconds[getTodayKey()] || 0;
  const limitMin = progress.settings.dailyScreenTimeLimitMinutes;
  const screenTimeExceeded =
    limitMin > 0 && todaySec >= limitMin * 60 && !dismissedScreenTimeBanner;

  const rootClasses = `${progress.settings.reduceMotion ? 'reduce-motion' : ''} ${
    progress.settings.largeText ? 'text-scale-large' : ''
  }`;

  const renderPage = () => {
    if (page === 'splash') {
      return (
        <SplashScreen
          avatarId={progress.avatarId}
          hasCompletedOnboarding={progress.hasCompletedOnboarding}
          reduceMotion={progress.settings.reduceMotion}
          backgroundMusic={progress.settings.backgroundMusic}
          authUser={authUser}
          authLoading={authLoading}
          authError={authError}
          onToggleMusic={handleToggleMusic}
          onGoogleLogin={handleGoogleLogin}
          onStart={() => {
            playSound('click', progress.settings.soundEffects);
            if (progress.settings.backgroundMusic) bgMusic.start();
            setPage(progress.hasCompletedOnboarding ? 'home' : 'onboarding');
          }}
          onContinueDirect={() => {
            if (progress.settings.backgroundMusic) bgMusic.start();
            navigate('home');
          }}
        />
      );
    }

    if (page === 'onboarding') {
      return (
        <OnboardingPage
          avatarId={progress.avatarId}
          reduceMotion={progress.settings.reduceMotion}
          onFinish={() => {
            playSound('click', progress.settings.soundEffects);
            setPage('character-select');
          }}
        />
      );
    }

    if (page === 'character-select') {
      return (
        <CharacterSelectPage
          initialAvatar={progress.avatarId}
          initialName={progress.playerName}
          reduceMotion={progress.settings.reduceMotion}
          onConfirm={handleConfirmCharacter}
        />
      );
    }

    const activeCountry = getCountryById(activeCountryId) || COUNTRIES[0];

    return (
      <AppShell
        currentPage={page}
        progress={progress}
        onNavigate={navigate}
        onToggleMusic={handleToggleMusic}
        screenTimeExceeded={screenTimeExceeded}
        onDismissScreenTime={() => setDismissedScreenTimeBanner(true)}
      >
        {page === 'home' && (
          <HomeDashboard
            progress={progress}
            authUser={authUser}
            authLoading={authLoading}
            onGoogleLogin={handleGoogleLogin}
            onNavigate={navigate}
            onStartMiniGame={(game) => {
              setMiniGameStart((prev) => ({
                game,
                countryId: undefined,
                key: prev.key + 1,
              }));
              setPage('minigames');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onOpenCountry={handleVisitCountry}
            onClaimDailyMission={handleClaimDailyMission}
          />
        )}

        {page === 'world-map' && (
          <WorldMapPage
            progress={progress}
            onVisitCountry={handleVisitCountry}
            onPlayTravelSound={() => playSound('travel', progress.settings.soundEffects)}
          />
        )}

        {page === 'country' && (
          <CountryExplorerPage
            country={activeCountry}
            progress={progress}
            onBackToMap={() => navigate('world-map')}
            onStartHistory={(cId) => {
              setActiveCountryId(cId);
              navigate('history');
            }}
            onOpenWW2={(era) => {
              if (era) setWorldWarEra(era);
              navigate('ww2');
            }}
            onStartCountryQuiz={(cId) => {
              setMiniGameStart((prev) => ({
                game: 'history-quiz',
                countryId: cId,
                key: prev.key + 1,
              }));
              setPage('minigames');
            }}
          />
        )}

        {page === 'history' && (
          <HistoryAdventurePage
            country={activeCountry}
            progress={progress}
            onBackToCountry={() => navigate('country')}
            onCompleteChapter={handleCompleteChapter}
            onFinishAdventureToQuiz={(cId) => {
              setMiniGameStart((prev) => ({
                game: 'history-quiz',
                countryId: cId,
                key: prev.key + 1,
              }));
              setPage('minigames');
            }}
          />
        )}

        {page === 'ww2' && (
          <WW2HistoryPage
            progress={progress}
            initialEra={worldWarEra}
            onBackHome={() => navigate('home')}
            onVisitCountry={handleVisitCountry}
            onCompleteWW2Chapter={(era, chapterId) => handleCompleteChapter(era, chapterId)}
            onSound={(t) => playSound(t, progress.settings.soundEffects)}
            onFinishWW2Quiz={handleFinishMiniGame}
          />
        )}

        {page === 'science' && (
          <ScienceExplorerPage
            progress={progress}
            onBackHome={() => navigate('home')}
            onVisitCountry={handleVisitCountry}
            onCompleteScienceChapter={(chapterId) => handleCompleteChapter('science', chapterId)}
            onSound={(t) => playSound(t, progress.settings.soundEffects)}
            onFinishScienceQuiz={handleFinishMiniGame}
          />
        )}

        {page === 'minigames' && (
          <MiniGamesPage
            key={miniGameStart.key}
            progress={progress}
            initialGame={miniGameStart.game}
            initialCountryId={miniGameStart.countryId}
            onSound={(t) => playSound(t, progress.settings.soundEffects)}
            onFinishMiniGame={handleFinishMiniGame}
            onOpenWW2={() => navigate('ww2')}
          />
        )}

        {page === 'quiz-results' && lastQuizResult && (
          <QuizResultsPage
            result={lastQuizResult}
            progress={progress}
            onPlayAgain={() => {
              const nextGame = lastQuizResult.gameType;
              if (nextGame === 'ww1-quiz') {
                setWorldWarEra('ww1');
                navigate('ww2');
                return;
              }
              if (nextGame === 'ww2-quiz') {
                setWorldWarEra('ww2');
                navigate('ww2');
                return;
              }
              if (nextGame === 'science-quiz') {
                navigate('science');
                return;
              }
              setMiniGameStart((prev) => ({
                game: nextGame,
                countryId: lastQuizResult.countryId,
                key: prev.key + 1,
              }));
              setPage('minigames');
            }}
            onBackToMiniGames={() => navigate('minigames')}
            onGoToMap={() => navigate('world-map')}
          />
        )}

        {page === 'achievements' && <AchievementsPage progress={progress} />}

        {page === 'collection' && <CollectionPage progress={progress} />}

        {page === 'leaderboard' && (
          <LeaderboardPage
            progress={progress}
            authUser={authUser}
            authLoading={authLoading}
            onGoogleLogin={handleGoogleLogin}
          />
        )}

        {page === 'parent' && (
          <ParentDashboardPage
            progress={progress}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
          />
        )}

        {page === 'settings' && (
          <SettingsPage
            progress={progress}
            authUser={authUser}
            authLoading={authLoading}
            authError={authError}
            onGoogleLogin={handleGoogleLogin}
            onGoogleLogout={handleGoogleLogout}
            onUpdateSettings={handleUpdateSettings}
            onNavigate={navigate}
          />
        )}
      </AppShell>
    );
  };

  return (
    <div className={rootClasses}>
      {renderPage()}
      <OfflineIndicator />

      {/* Level Up Celebration Modal */}
      {levelUpBanner && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLevelUpBanner(null)}
        >
          <div
            className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border-4 border-[#FFD65A] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 rounded-2xl bg-[#FFD65A] text-amber-900 flex items-center justify-center mx-auto shadow-md">
              <Trophy className="w-9 h-9" />
            </div>
            <p className="text-xs font-extrabold text-[#FF9D50] uppercase">Naik Level!</p>
            <h2 className="font-display font-bold text-3xl text-slate-800">
              Level {levelUpBanner.level}
            </h2>
            <p className="font-display font-bold text-lg text-[#2589D8]">
              {levelUpBanner.title}
            </p>
            <p className="text-sm text-slate-600">
              Luar biasa! Terus jelajahi negara dan sejarah dunia untuk membuka gelar berikutnya!
            </p>
            <button
              onClick={() => setLevelUpBanner(null)}
              className="w-full game-btn-3d cursor-pointer py-3.5 rounded-2xl bg-[#65D69A] text-white font-display font-bold text-base shadow-[0_4px_0_#2EA065]"
            >
              Lanjutkan Petualangan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
