import {
  boolean,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/** One row per player. The player id is generated in the browser and stored locally. */
export const players = pgTable("players", {
  id: text("id").primaryKey(),
  displayName: text("display_name").notNull().default("Guest"),
  totalAnswered: integer("total_answered").notNull().default(0),
  correctAnswers: integer("correct_answers").notNull().default(0),
  incorrectAnswers: integer("incorrect_answers").notNull().default(0),
  bestScore: integer("best_score").notNull().default(0),
  starsEarned: integer("stars_earned").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** Completion state for every level of the quiz, true/false and Quran modes. */
export const levelProgress = pgTable(
  "level_progress",
  {
    id: serial("id").primaryKey(),
    playerId: text("player_id").notNull(),
    mode: text("mode").notNull(),
    levelId: text("level_id").notNull(),
    completed: boolean("completed").notNull().default(false),
    stars: integer("stars").notNull().default(0),
    bestCorrect: integer("best_correct").notNull().default(0),
    totalQuestions: integer("total_questions").notNull().default(0),
    attempts: integer("attempts").notNull().default(0),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("level_progress_player_level_idx").on(
      table.playerId,
      table.levelId,
    ),
    index("level_progress_player_idx").on(table.playerId),
  ],
);

/** Completion state for the story quizzes. */
export const storyProgress = pgTable(
  "story_progress",
  {
    id: serial("id").primaryKey(),
    playerId: text("player_id").notNull(),
    storyId: text("story_id").notNull(),
    completed: boolean("completed").notNull().default(false),
    stars: integer("stars").notNull().default(0),
    bestCorrect: integer("best_correct").notNull().default(0),
    totalQuestions: integer("total_questions").notNull().default(0),
    chaptersRead: integer("chapters_read").notNull().default(0),
    attempts: integer("attempts").notNull().default(0),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("story_progress_player_story_idx").on(
      table.playerId,
      table.storyId,
    ),
    index("story_progress_player_idx").on(table.playerId),
  ],
);
