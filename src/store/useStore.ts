import { create } from 'zustand';

export type Screen =
  | 'home'
  | 'lessons'
  | 'flashcard'
  | 'quiz'
  | 'speaking'
  | 'writing'
  | 'games'
  | 'review'
  | 'settings'
  | 'lesson-detail'
  | 'wordmatch'
  | 'hangman'
  | 'fillblank';

export interface UserProgress {
  wordId: string;
  learned: boolean;
  correct: number;
  wrong: number;
  lastReviewed: number; // timestamp
  nextReview: number;   // timestamp
  streak: number;
}

export interface Settings {
  geminiApiKey: string;
  userName: string;
  dailyGoal: number;
  soundEnabled: boolean;
}

interface AppState {
  screen: Screen;
  previousScreen: Screen;
  selectedLessonId: string | null;
  progress: Record<string, UserProgress>;
  settings: Settings;
  totalXP: number;
  streak: number;
  lastStudyDate: string;

  setScreen: (screen: Screen) => void;
  setSelectedLesson: (id: string | null) => void;
  markWordLearned: (wordId: string, correct: boolean) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  addXP: (amount: number) => void;
  getWordsForReview: () => string[];
  resetProgress: () => void;
}

const REVIEW_INTERVAL = 3 * 24 * 60 * 60 * 1000; // 3 days in ms

const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

export const useStore = create<AppState>((set, get) => ({
  screen: 'home',
  previousScreen: 'home',
  selectedLessonId: null,
  progress: loadFromStorage('englishai_progress', {}),
  settings: loadFromStorage('englishai_settings', {
    geminiApiKey: '',
    userName: '',
    dailyGoal: 10,
    soundEnabled: true,
  }),
  totalXP: loadFromStorage('englishai_xp', 0),
  streak: loadFromStorage('englishai_streak', 0),
  lastStudyDate: loadFromStorage('englishai_lastStudy', ''),

  setScreen: (screen) => {
    set(state => ({ previousScreen: state.screen, screen }));
  },

  setSelectedLesson: (id) => {
    set({ selectedLessonId: id });
  },

  markWordLearned: (wordId, correct) => {
    const state = get();
    const existing = state.progress[wordId] || {
      wordId,
      learned: false,
      correct: 0,
      wrong: 0,
      lastReviewed: 0,
      nextReview: 0,
      streak: 0,
    };

    const now = Date.now();
    const updated: UserProgress = {
      ...existing,
      correct: existing.correct + (correct ? 1 : 0),
      wrong: existing.wrong + (correct ? 0 : 1),
      learned: correct ? true : existing.learned,
      lastReviewed: now,
      nextReview: now + REVIEW_INTERVAL,
      streak: correct ? existing.streak + 1 : 0,
    };

    const newProgress = { ...state.progress, [wordId]: updated };

    // Update streak
    const today = new Date().toDateString();
    let newStreak = state.streak;
    if (state.lastStudyDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      newStreak = state.lastStudyDate === yesterday ? state.streak + 1 : 1;
    }

    saveToStorage('englishai_progress', newProgress);
    saveToStorage('englishai_streak', newStreak);
    saveToStorage('englishai_lastStudy', today);

    set({ progress: newProgress, streak: newStreak, lastStudyDate: today });
  },

  updateSettings: (newSettings) => {
    const settings = { ...get().settings, ...newSettings };
    saveToStorage('englishai_settings', settings);
    set({ settings });
  },

  addXP: (amount) => {
    const newXP = get().totalXP + amount;
    saveToStorage('englishai_xp', newXP);
    set({ totalXP: newXP });
  },

  getWordsForReview: () => {
    const { progress } = get();
    const now = Date.now();
    return Object.values(progress)
      .filter(p => p.learned && p.nextReview <= now)
      .map(p => p.wordId);
  },

  resetProgress: () => {
    saveToStorage('englishai_progress', {});
    saveToStorage('englishai_xp', 0);
    set({ progress: {}, totalXP: 0 });
  },
}));
