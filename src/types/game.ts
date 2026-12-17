export type PageId =
  | 'splash'
  | 'onboarding'
  | 'character-select'
  | 'home'
  | 'world-map'
  | 'country'
  | 'history'
  | 'ww2'
  | 'science'
  | 'minigames'
  | 'quiz-results'
  | 'achievements'
  | 'collection'
  | 'leaderboard'
  | 'parent'
  | 'settings';

export type MusicThemeId =
  | 'adventure'
  | 'gamelan'
  | 'east_asia'
  | 'middle_east'
  | 'latin_samba'
  | 'mediterranean'
  | 'slavic_folk'
  | 'south_asia'
  | 'western_upbeat'
  | 'africa_kalimba'
  | 'european_waltz';

export interface LeaderboardEntry {
  ownerId: string;
  playerName: string;
  avatarId: AvatarId;
  xp: number;
  level: number;
  stars: number;
  visitedCount: number;
}

export type ExplorerMood =
  | 'idle'
  | 'walking'
  | 'celebrating'
  | 'thinking'
  | 'excited'
  | 'pointing';

export type AvatarId = 'raka' | 'nadia' | 'bima' | 'sari';

export interface ExplorerAvatar {
  id: AvatarId;
  name: string;
  title: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  hatColor: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'spiky' | 'ponytail' | 'curly' | 'bob';
}

export type ContinentName =
  | 'Semua'
  | 'Asia'
  | 'Eropa'
  | 'Afrika'
  | 'Amerika Utara'
  | 'Amerika Selatan'
  | 'Australia & Oseania'
  | 'Antarktika';

export interface InteractiveObject {
  id: string;
  label: string;
  x: number;
  y: number;
  icon: string;
  fact: string;
  isLegend?: boolean;
}

export interface ChapterQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HistoryChapter {
  id: string;
  chapterNumber: number;
  title: string;
  period: string;
  summary: string;
  story: string[];
  factVsLegend: string;
  sceneTheme: string;
  interactiveObjects: InteractiveObject[];
  checkQuestion: ChapterQuestion;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  era: string;
  role: string;
  description: string;
  countryId: string;
  color: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  location: string;
  era: string;
  description: string;
  countryId: string;
  visualType: string;
}

export interface ArtifactItem {
  id: string;
  name: string;
  era: string;
  description: string;
  countryId: string;
}

export interface QuizQuestion {
  id: string;
  countryId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TimelineEvent {
  id: string;
  countryId: string;
  yearSort: number;
  yearLabel: string;
  title: string;
  description: string;
}

export interface CultureShowcase {
  food: string;
  foodDesc: string;
  clothing: string;
  tradition: string;
  traditionDesc: string;
}

export interface CountryData {
  id: string;
  name: string;
  capital: string;
  continent: Exclude<ContinentName, 'Semua'>;
  language: string;
  currency: string;
  population: string;
  nationalSymbol: string;
  famousFood: string;
  famousLandmarksSummary: string;
  cultureSummary: string;
  accentColor: string;
  bgGradient: string;
  mapCoords: { x: number; y: number };
  musicTheme?: MusicThemeId;
  facts: string[];
  chapters: HistoryChapter[];
  figures: HistoricalFigure[];
  landmarks: LandmarkItem[];
  artifact: ArtifactItem;
  quiz: QuizQuestion[];
  culture: CultureShowcase;
  timelineEvents: TimelineEvent[];
}

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number;
  badgeColor: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  target: number;
  category: 'exploration' | 'quiz' | 'culture' | 'history';
}

export interface DailyMissionProgress {
  date: string;
  countriesVisitedToday: string[];
  historyQuestionsAnsweredToday: number;
  flagsGuessedToday: string[];
  claimedMissions: string[];
}

export interface QuizSessionResult {
  gameType:
    | 'guess-flag'
    | 'find-country'
    | 'history-quiz'
    | 'match-landmark'
    | 'timeline'
    | 'culture-explorer'
    | 'ww1-quiz'
    | 'ww2-quiz'
    | 'science-quiz';
  gameTitle: string;
  countryId?: string;
  score: number;
  total: number;
  xpEarned: number;
  coinsEarned: number;
  starsEarned: number;
  newlyUnlockedBadges: string[];
  alreadyMasteredNotice?: boolean;
}

export interface PlayerProgress {
  hasCompletedOnboarding: boolean;
  playerName: string;
  avatarId: AvatarId;
  xp: number;
  coins: number;
  stars: number;
  visitedCountries: string[];
  completedChapters: string[]; // format: `${countryId}:${chapterId}`
  completedCountryAdventures: string[];
  masteredQuizCountries: string[];
  masteredMiniGames: string[]; // prevents duplicate XP farming
  guessedFlags: string[];
  foundCountries: string[];
  matchedLandmarksCount: number;
  completedTimelines: number;
  completedCultureChallenges: number;
  historyQuestionsAnswered: number;
  correctQuizAnswers: number;
  totalQuizQuestions: number;
  unlockedAchievements: string[];
  lastCountryId: string;
  totalLearningSeconds: number;
  dailySeconds: Record<string, number>; // YYYY-MM-DD -> seconds
  dailyMissions: DailyMissionProgress;
  settings: {
    soundEffects: boolean;
    backgroundMusic: boolean;
    narrationVoice: boolean;
    reduceMotion: boolean;
    largeText: boolean;
    dailyScreenTimeLimitMinutes: number;
  };
}
