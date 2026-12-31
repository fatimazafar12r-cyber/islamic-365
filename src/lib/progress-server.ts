import { and, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { levelProgress, players, storyProgress } from "@/db/schema";
import { getLevels } from "@/content/quiz";
import { stories } from "@/content/stories";
import {
  isCompleted,
  starsFor,
  type GameMode,
  type LevelState,
  type ProgressPayload,
  type StoryState,
} from "@/lib/types";

const MODES: Exclude<GameMode, "stories">[] = ["quiz", "truefalse", "quran"];

export async function ensurePlayer(playerId: string) {
  await db
    .insert(players)
    .values({ id: playerId })
    .onConflictDoNothing({ target: players.id });
}

export async function getProgress(playerId: string): Promise<ProgressPayload> {
  await ensurePlayer(playerId);

  const [row] = await db
    .select()
    .from(players)
    .where(eq(players.id, playerId))
    .limit(1);

  const levelRows = await db
    .select()
    .from(levelProgress)
    .where(eq(levelProgress.playerId, playerId));

  const storyRows = await db
    .select()
    .from(storyProgress)
    .where(eq(storyProgress.playerId, playerId));

  const levelMap = new Map(levelRows.map((r) => [r.levelId, r]));
  const storyMap = new Map(storyRows.map((r) => [r.storyId, r]));

  const levels: LevelState[] = [];
  for (const mode of MODES) {
    const definition = getLevels(mode);
    definition.forEach((level, index) => {
      const record = levelMap.get(level.id);
      const previous = index > 0 ? levelMap.get(definition[index - 1].id) : null;
      const unlocked =
        index === 0 || Boolean(previous?.completed);
      levels.push({
        levelId: level.id,
        mode,
        order: level.order,
        completed: Boolean(record?.completed),
        stars: record?.stars ?? 0,
        bestCorrect: record?.bestCorrect ?? 0,
        totalQuestions: record?.totalQuestions ?? level.questions.length,
        attempts: record?.attempts ?? 0,
        unlocked,
      });
    });
  }

  const storyStates: StoryState[] = stories.map((story, index) => {
    const record = storyMap.get(story.id);
    const previous = index > 0 ? storyMap.get(stories[index - 1].id) : null;
    const unlocked = index === 0 || Boolean(previous?.completed);
    return {
      storyId: story.id,
      order: index + 1,
      completed: Boolean(record?.completed),
      stars: record?.stars ?? 0,
      bestCorrect: record?.bestCorrect ?? 0,
      totalQuestions: record?.totalQuestions ?? story.quiz.length,
      chaptersRead: record?.chaptersRead ?? 0,
      attempts: record?.attempts ?? 0,
      unlocked,
    };
  });

  return {
    playerId,
    stats: {
      totalAnswered: row?.totalAnswered ?? 0,
      correctAnswers: row?.correctAnswers ?? 0,
      incorrectAnswers: row?.incorrectAnswers ?? 0,
      bestScore: row?.bestScore ?? 0,
      starsEarned: row?.starsEarned ?? 0,
    },
    levels,
    stories: storyStates,
  };
}

export async function recordLevelResult(input: {
  playerId: string;
  mode: GameMode;
  levelId: string;
  correct: number;
  total: number;
}): Promise<ProgressPayload> {
  await ensurePlayer(input.playerId);

  const stars = starsFor(input.correct, input.total);
  const completed = isCompleted(input.correct, input.total);

  await db
    .insert(levelProgress)
    .values({
      playerId: input.playerId,
      mode: input.mode,
      levelId: input.levelId,
      completed,
      stars,
      bestCorrect: input.correct,
      totalQuestions: input.total,
      attempts: 1,
    })
    .onConflictDoUpdate({
      target: [levelProgress.playerId, levelProgress.levelId],
      set: {
        completed: sql`case when ${levelProgress.completed} then true else ${completed} end`,
        stars: sql`greatest(${levelProgress.stars}, ${stars})`,
        bestCorrect: sql`greatest(${levelProgress.bestCorrect}, ${input.correct})`,
        totalQuestions: input.total,
        attempts: sql`${levelProgress.attempts} + 1`,
        updatedAt: new Date(),
      },
    });

  await applyStats(
    input.playerId,
    input.correct,
    input.total - input.correct,
    stars,
  );

  return getProgress(input.playerId);
}

export async function recordStoryResult(input: {
  playerId: string;
  storyId: string;
  correct: number;
  total: number;
  chaptersRead: number;
}): Promise<ProgressPayload> {
  await ensurePlayer(input.playerId);

  const stars = starsFor(input.correct, input.total);
  const completed = isCompleted(input.correct, input.total);

  await db
    .insert(storyProgress)
    .values({
      playerId: input.playerId,
      storyId: input.storyId,
      completed,
      stars,
      bestCorrect: input.correct,
      totalQuestions: input.total,
      chaptersRead: input.chaptersRead,
      attempts: 1,
    })
    .onConflictDoUpdate({
      target: [storyProgress.playerId, storyProgress.storyId],
      set: {
        completed: sql`case when ${storyProgress.completed} then true else ${completed} end`,
        stars: sql`greatest(${storyProgress.stars}, ${stars})`,
        bestCorrect: sql`greatest(${storyProgress.bestCorrect}, ${input.correct})`,
        totalQuestions: input.total,
        chaptersRead: sql`greatest(${storyProgress.chaptersRead}, ${input.chaptersRead})`,
        attempts: sql`${storyProgress.attempts} + 1`,
        updatedAt: new Date(),
      },
    });

  await applyStats(
    input.playerId,
    input.correct,
    input.total - input.correct,
    stars,
  );

  return getProgress(input.playerId);
}

export async function saveChapterProgress(input: {
  playerId: string;
  storyId: string;
  chaptersRead: number;
}): Promise<void> {
  await ensurePlayer(input.playerId);
  await db
    .insert(storyProgress)
    .values({
      playerId: input.playerId,
      storyId: input.storyId,
      chaptersRead: input.chaptersRead,
    })
    .onConflictDoUpdate({
      target: [storyProgress.playerId, storyProgress.storyId],
      set: {
        chaptersRead: sql`greatest(${storyProgress.chaptersRead}, ${input.chaptersRead})`,
        updatedAt: new Date(),
      },
    });
}

async function applyStats(
  playerId: string,
  correct: number,
  incorrect: number,
  stars: number,
) {
  await db
    .update(players)
    .set({
      totalAnswered: sql`${players.totalAnswered} + ${correct + incorrect}`,
      correctAnswers: sql`${players.correctAnswers} + ${correct}`,
      incorrectAnswers: sql`${players.incorrectAnswers} + ${incorrect}`,
      starsEarned: sql`${players.starsEarned} + ${stars}`,
      updatedAt: new Date(),
    })
    .where(eq(players.id, playerId));
}
