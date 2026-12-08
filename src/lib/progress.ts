"use client";

const STORAGE_KEY = "sdm-progress";

export interface Progress {
  completedTopics: string[];
  flashcardScores: Record<string, { correct: number; total: number }>;
  challengeAttempts: Record<string, { completed: boolean; timestamp: number }>;
  streakDays: number;
  lastActiveDate: string;
}

function getDefaultProgress(): Progress {
  return {
    completedTopics: [],
    flashcardScores: {},
    challengeAttempts: {},
    streakDays: 0,
    lastActiveDate: "",
  };
}

export function getProgress(): Progress {
  if (typeof window === "undefined") return getDefaultProgress();
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return getDefaultProgress();
  return JSON.parse(stored);
}

export function saveProgress(progress: Progress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markTopicComplete(topicId: string): void {
  const progress = getProgress();
  if (!progress.completedTopics.includes(topicId)) {
    progress.completedTopics.push(topicId);
  }
  updateStreak(progress);
  saveProgress(progress);
}

export function recordFlashcardResult(cardId: string, correct: boolean): void {
  const progress = getProgress();
  if (!progress.flashcardScores[cardId]) {
    progress.flashcardScores[cardId] = { correct: 0, total: 0 };
  }
  progress.flashcardScores[cardId].total++;
  if (correct) progress.flashcardScores[cardId].correct++;
  updateStreak(progress);
  saveProgress(progress);
}

export function markChallengeComplete(challengeId: string): void {
  const progress = getProgress();
  progress.challengeAttempts[challengeId] = {
    completed: true,
    timestamp: Date.now(),
  };
  updateStreak(progress);
  saveProgress(progress);
}

function updateStreak(progress: Progress): void {
  const today = new Date().toISOString().split("T")[0];
  if (progress.lastActiveDate === today) return;

  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  if (progress.lastActiveDate === yesterday) {
    progress.streakDays++;
  } else if (progress.lastActiveDate !== today) {
    progress.streakDays = 1;
  }
  progress.lastActiveDate = today;
}
