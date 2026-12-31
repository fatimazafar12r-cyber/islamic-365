export type GameMode = "quiz" | "truefalse" | "quran" | "stories";

export type LevelState = {
  levelId: string;
  mode: GameMode;
  order: number;
  completed: boolean;
  stars: number;
  bestCorrect: number;
  totalQuestions: number;
  attempts: number;
  unlocked: boolean;
};

export type StoryState = {
  storyId: string;
  order: number;
  completed: boolean;
  stars: number;
  bestCorrect: number;
  totalQuestions: number;
  chaptersRead: number;
  attempts: number;
  unlocked: boolean;
};

export type PlayerStats = {
  totalAnswered: number;
  correctAnswers: number;
  incorrectAnswers: number;
  bestScore: number;
  starsEarned: number;
};

export type ProgressPayload = {
  playerId: string;
  stats: PlayerStats;
  levels: LevelState[];
  stories: StoryState[];
};

export type LevelResultPayload = {
  playerId: string;
  mode: GameMode;
  levelId: string;
  correct: number;
  total: number;
};

export type StoryResultPayload = {
  playerId: string;
  storyId: string;
  correct: number;
  total: number;
  chaptersRead: number;
};

export function starsFor(correct: number, total: number): number {
  if (total <= 0) return 0;
  const ratio = correct / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.5) return 1;
  return 0;
}

export function isCompleted(correct: number, total: number): boolean {
  if (total <= 0) return false;
  return correct / total >= 0.6;
}
