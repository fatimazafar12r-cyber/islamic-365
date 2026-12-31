"use client";

import { Badge, ProgressBar, Stars } from "@/components/ui";
import { stories } from "@/content/stories";
import { modeMeta, getLevels } from "@/content/quiz";
import type { ModeId } from "@/content/quiz";
import type { ProgressPayload, StoryState } from "@/lib/types";

export function ProgressPanel({
  progress,
  onBack,
}: {
  progress: ProgressPayload;
  onBack: () => void;
}) {
  const { stats, levels } = progress;
  const storyStates: StoryState[] = progress.stories;
  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100)
      : 0;

  const storyStatesList: StoryState[] = storyStates.length
    ? storyStates
    : stories.map((story, index) => ({
        storyId: story.id,
        order: index + 1,
        completed: false,
        stars: 0,
        bestCorrect: 0,
        totalQuestions: story.quiz.length,
        chaptersRead: 0,
        attempts: 0,
        unlocked: index === 0,
      }));

  const overallDone =
    levels.filter((l) => l.completed).length +
    storyStatesList.filter((s) => s.completed).length;
  const overallTotal = levels.length + storyStatesList.length;
  const bestScore = levels.reduce<{ correct: number; total: number }>(
    (best, level) => {
      const ratio = level.totalQuestions
        ? level.bestCorrect / level.totalQuestions
        : 0;
      const bestRatio = best.total ? best.correct / best.total : 0;
      return ratio > bestRatio
        ? { correct: level.bestCorrect, total: level.totalQuestions }
        : best;
    },
    { correct: 0, total: 0 },
  );
  const currentLevel = (() => {
    for (const mode of ["quiz", "truefalse", "quran"] as const) {
      const next = getLevels(mode).find((level) => {
        const state = levels.find((l) => l.levelId === level.id);
        return !state?.completed;
      });
      if (next) return `${modeMeta[mode].title} — ${next.title}`;
    }
    return "All quiz levels cleared, masha'Allah";
  })();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-gold-500/40 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-gold-300 uppercase transition hover:bg-gold-500/10"
        >
          ← Main Menu
        </button>
        <Badge tone="gold">Saved progress</Badge>
      </div>

      <header className="mt-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-gold-400 uppercase">
          Your journey
        </p>
        <h1 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
          My Progress
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-cream/70">
          Progress is stored on this device and synced to your profile, so you
          can continue exactly where you stopped.
        </p>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Metric label="Answered" value={stats.totalAnswered} />
        <Metric label="Correct" value={stats.correctAnswers} />
        <Metric label="Incorrect" value={stats.incorrectAnswers} />
        <Metric label="Accuracy" value={`${accuracy}%`} />
        <Metric label="Stars" value={`${stats.starsEarned} ★`} />
        <Metric
          label="Best score"
          value={
            bestScore.total
              ? `${bestScore.correct}/${bestScore.total}`
              : "—"
          }
        />
      </section>

      <section className="glass-card mt-6 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs tracking-[0.2em] text-cream/60 uppercase">
            Overall progress
          </p>
          <Stars count={Math.min(3, Math.round(stats.starsEarned / 5))} />
        </div>
        <ProgressBar
          className="mt-3"
          value={overallDone}
          max={overallTotal}
          showLabel
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-black/30 p-4">
            <p className="text-[10px] tracking-[0.2em] text-cream/50 uppercase">
              Current level
            </p>
            <p className="mt-1 font-display text-base text-cream">
              {currentLevel}
            </p>
          </div>
          <div className="rounded-xl bg-black/30 p-4">
            <p className="text-[10px] tracking-[0.2em] text-cream/50 uppercase">
              Completed
            </p>
            <p className="mt-1 font-display text-base text-cream">
              {levels.filter((l) => l.completed).length} levels ·{" "}
              {storyStatesList.filter((s) => s.completed).length} stories
            </p>
          </div>
        </div>
      </section>

      {(["quiz", "truefalse", "quran"] as const).map((mode) => {
        const definition = getLevels(mode);
        const states = levels.filter((l) => l.mode === mode);
        const done = states.filter((s) => s.completed).length;
        return (
          <section
            key={mode}
            className="glass-card mt-6 rounded-2xl p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl text-cream">
                {modeMeta[mode].title}
              </h2>
              <span className="text-xs tracking-[0.14em] text-cream/60 uppercase">
                {done} / {definition.length} levels
              </span>
            </div>
            <ProgressBar className="mt-3" value={done} max={definition.length} />
            <div className="mt-4 grid gap-2">
              {definition.map((level) => {
                const state = states.find((s) => s.levelId === level.id);
                return (
                  <div
                    key={level.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/25 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-cream">
                        L{level.order} · {level.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-cream/55">
                        {state?.completed
                          ? `Best ${state.bestCorrect}/${state.totalQuestions} · ${state.attempts} attempt(s)`
                          : state?.unlocked
                            ? "Unlocked — not cleared yet"
                            : "Locked"}
                      </p>
                    </div>
                    <Stars count={state?.stars ?? 0} />
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="glass-card mt-6 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl text-cream">Prophets Stories</h2>
          <span className="text-xs tracking-[0.14em] text-cream/60 uppercase">
            {storyStatesList.filter((s) => s.completed).length} /{" "}
            {storyStatesList.length} completed
          </span>
        </div>
        <div className="mt-4 grid gap-2">
          {storyStatesList.map((state) => {
            const story = stories.find((s) => s.id === state.storyId);
            return (
              <div
                key={state.storyId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/25 px-4 py-3"
              >
                <div>
                  <p className="text-sm text-cream">
                    {story?.prophet}{" "}
                    <span className="arabic text-sm text-gold-300">
                      {story?.honorific}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-cream/55">
                    {state.chaptersRead}/{story?.chapters.length ?? 0} chapters ·{" "}
                    {state.completed
                      ? `quiz ${state.bestCorrect}/${state.totalQuestions}`
                      : state.unlocked
                        ? "unlocked"
                        : "locked"}
                  </p>
                </div>
                <Stars count={state.stars} />
              </div>
            );
          })}
        </div>
      </section>

      <p className="mt-8 text-center text-[11px] leading-relaxed text-cream/45">
        ISLAMIC 365 · Learn Islam, One Day at a Time. Quran references follow the
        standard Madani Mushaf (604 pages). Hadith references are labelled
        separately.
      </p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass-card rounded-xl px-3 py-3 text-center">
      <p className="text-[10px] tracking-[0.18em] text-cream/50 uppercase">
        {label}
      </p>
      <p className="mt-1 font-display text-lg text-gold-300">{value}</p>
    </div>
  );
}
