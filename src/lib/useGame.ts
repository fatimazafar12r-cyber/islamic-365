"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type {
  GameMode,
  LevelState,
  ProgressPayload,
  StoryState,
} from "@/lib/types";
import type { ModeId } from "@/content/quiz";

const PLAYER_KEY = "islamic365.playerId";
const CACHE_KEY = "islamic365.progressCache";

function emptyProgress(playerId: string): ProgressPayload {
  return {
    playerId,
    stats: {
      totalAnswered: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      bestScore: 0,
      starsEarned: 0,
    },
    levels: [],
    stories: [],
  };
}

function readPlayerId(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(PLAYER_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `player-${Math.random().toString(36).slice(2)}-${Date.now()}`;
    window.localStorage.setItem(PLAYER_KEY, generated);
    return generated;
  } catch {
    return "anonymous-player";
  }
}

function readCache(): ProgressPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ProgressPayload;
  } catch {
    return null;
  }
}

function starsForLocal(correct: number, total: number): number {
  if (total <= 0) return 0;
  const ratio = correct / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  if (ratio >= 0.5) return 1;
  return 0;
}

export function useGame() {
  const [playerId, setPlayerId] = useState("");
  const [progress, setProgress] = useState<ProgressPayload | null>(null);
  const [syncError, setSyncError] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const playerIdRef = useRef("");

  /* eslint-disable react-hooks/set-state-in-effect -- reading localStorage must happen after mount to avoid hydration mismatch */
  useEffect(() => {
    const id = readPlayerId();
    playerIdRef.current = id;
    setPlayerId(id);

    const cached = readCache();
    if (cached) setProgress(cached);

    let cancelled = false;
    (async () => {
      try {
        const response = await fetch(
          `/api/progress?playerId=${encodeURIComponent(id)}`,
          { cache: "no-store" },
        );
        if (!response.ok) throw new Error("failed");
        const data = (await response.json()) as ProgressPayload;
        if (cancelled) return;
        setProgress(data);
        setSyncError(false);
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
        } catch {
          /* storage unavailable */
        }
      } catch {
        if (!cancelled) {
          setSyncError(true);
          setProgress((current) => current ?? emptyProgress(id));
        }
      } finally {
        if (!cancelled) setAttempted(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const applyProgress = useCallback((data: ProgressPayload) => {
    setProgress(data);
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      /* storage unavailable */
    }
  }, []);

  /**
   * Offline fallback: keeps level unlocking working in the browser even when
   * the progress API cannot be reached.
   */
  const localLevelUpdate = useCallback(
    (mode: GameMode, levelId: string, correct: number, total: number) => {
      setProgress((current) => {
        const base = current ?? emptyProgress(playerIdRef.current);
        const completed = total > 0 && correct / total >= 0.6;
        const stars = starsForLocal(correct, total);
        const before = new Map(
          (base.levels ?? []).map((level) => [level.levelId, level]),
        );
        const previous = before.get(levelId);
        const order = previous?.order ?? 1;
        const levelsMap = new Map(before);
        levelsMap.set(levelId, {
          levelId,
          mode,
          order,
          completed,
          stars,
          bestCorrect: Math.max(previous?.bestCorrect ?? 0, correct),
          totalQuestions: total,
          attempts: (previous?.attempts ?? 0) + 1,
          unlocked: true,
        });
        const levels: LevelState[] = Array.from(levelsMap.values());
        return {
          ...base,
          stats: {
            ...base.stats,
            totalAnswered: base.stats.totalAnswered + total,
            correctAnswers: base.stats.correctAnswers + correct,
            incorrectAnswers: base.stats.incorrectAnswers + (total - correct),
            starsEarned: base.stats.starsEarned + stars,
          },
          levels,
        };
      });
    },
    [],
  );

  const localStoryUpdate = useCallback(
    (storyId: string, correct: number, total: number, chaptersRead: number) => {
      setProgress((current) => {
        const base = current ?? emptyProgress(playerIdRef.current);
        const completed = total > 0 && correct / total >= 0.6;
        const stars = starsForLocal(correct, total);
        const before = new Map(
          (base.stories ?? []).map((story) => [story.storyId, story]),
        );
        const previous = before.get(storyId);
        const order = previous?.order ?? 1;
        const map = new Map(before);
        map.set(storyId, {
          storyId,
          order,
          completed,
          stars,
          bestCorrect: Math.max(previous?.bestCorrect ?? 0, correct),
          totalQuestions: total,
          chaptersRead: Math.max(previous?.chaptersRead ?? 0, chaptersRead),
          attempts: (previous?.attempts ?? 0) + 1,
          unlocked: true,
        });
        const stories: StoryState[] = Array.from(map.values());
        return {
          ...base,
          stats: {
            ...base.stats,
            totalAnswered: base.stats.totalAnswered + total,
            correctAnswers: base.stats.correctAnswers + correct,
            incorrectAnswers: base.stats.incorrectAnswers + (total - correct),
            starsEarned: base.stats.starsEarned + stars,
          },
          stories,
        };
      });
    },
    [],
  );

  const submitLevel = useCallback(
    async (mode: GameMode, levelId: string, correct: number, total: number) => {
      const id = playerIdRef.current;
      try {
        const response = await fetch("/api/progress/level", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ playerId: id, mode, levelId, correct, total }),
        });
        if (!response.ok) throw new Error("failed");
        const data = (await response.json()) as ProgressPayload;
        applyProgress(data);
        setSyncError(false);
      } catch {
        setSyncError(true);
        localLevelUpdate(mode, levelId, correct, total);
      }
    },
    [applyProgress, localLevelUpdate],
  );

  const submitStory = useCallback(
    async (
      storyId: string,
      correct: number,
      total: number,
      chaptersRead: number,
    ) => {
      const id = playerIdRef.current;
      try {
        const response = await fetch("/api/progress/story", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            playerId: id,
            storyId,
            correct,
            total,
            chaptersRead,
          }),
        });
        if (!response.ok) throw new Error("failed");
        const data = (await response.json()) as ProgressPayload;
        applyProgress(data);
        setSyncError(false);
      } catch {
        setSyncError(true);
        localStoryUpdate(storyId, correct, total, chaptersRead);
      }
    },
    [applyProgress, localStoryUpdate],
  );

  const saveChapters = useCallback(
    async (storyId: string, chaptersRead: number) => {
      const id = playerIdRef.current;
      try {
        await fetch("/api/progress/story", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            playerId: id,
            storyId,
            chaptersRead,
            kind: "chapter",
          }),
        });
      } catch {
        /* chapter progress is best-effort only */
      }
    },
    [],
  );

  const levelsFor = useCallback(
    (mode: ModeId): LevelState[] =>
      (progress?.levels ?? []).filter((level) => level.mode === mode),
    [progress],
  );

  const storyState = useCallback(
    (storyId: string): StoryState | undefined =>
      (progress?.stories ?? []).find((story) => story.storyId === storyId),
    [progress],
  );

  return {
    playerId,
    ready: playerId !== "" && (progress !== null || attempted),
    progress,
    syncError,
    submitLevel,
    submitStory,
    saveChapters,
    levelsFor,
    storyState,
    fallbackProgress: progress ?? emptyProgress(playerId),
  };
}
