"use client";

import { LockIcon, ProgressBar, Stars } from "@/components/ui";
import type { Level } from "@/content/quiz";
import type { LevelState } from "@/lib/types";
import { modeMeta } from "@/content/quiz";

export function LevelSelect({
  mode,
  levels,
  states,
  onBack,
  onStart,
}: {
  mode: "quiz" | "truefalse" | "quran";
  levels: Level[];
  states: LevelState[];
  onBack: () => void;
  onStart: (level: Level) => void;
}) {
  const meta = modeMeta[mode];
  const stateFor = (levelId: string) =>
    states.find((s) => s.levelId === levelId);
  const completed = levels.filter((l) => stateFor(l.id)?.completed).length;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-gold-500/40 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-gold-300 uppercase transition hover:bg-gold-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          ← Main Menu
        </button>
        <div className="text-right">
          <p className="text-[10px] tracking-[0.2em] text-cream/50 uppercase">
            Completed
          </p>
          <p className="font-display text-lg text-gold-300">
            {completed} / {levels.length}
          </p>
        </div>
      </div>

      <header className="mt-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-gold-400 uppercase">
          Level Selection
        </p>
        <h1 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-2 text-sm text-cream/70">{meta.tagline}</p>
        <div className="mx-auto mt-4 max-w-xl">
          <ProgressBar value={completed} max={levels.length} />
          <p className="mt-2 text-xs text-cream/55">
            Level 1 is unlocked. Finish a level to unlock the next one.
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {levels.map((level, index) => {
          const state = stateFor(level.id);
          const unlocked = state?.unlocked ?? index === 0;
          const questions = level.questions.length;
          const best = state?.bestCorrect ?? 0;
          return (
            <div
              key={level.id}
              className={`glass-card animate-fade-up rounded-2xl p-5 ${
                unlocked ? "" : "opacity-60"
              }`}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-xl ${
                      unlocked
                        ? "border-gold-500/45 bg-black/40"
                        : "border-white/10 bg-black/50"
                    }`}
                  >
                    {unlocked ? level.icon : <LockIcon />}
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-400 uppercase">
                      Level {level.order}
                      {state?.completed ? " · Cleared" : ""}
                    </p>
                    <h2 className="mt-1 font-display text-xl leading-tight text-cream">
                      {level.title}
                    </h2>
                  </div>
                </div>
                <Stars count={state?.stars ?? 0} />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                {level.description}
              </p>

              <div className="mt-4 flex items-center gap-3 text-[11px] tracking-[0.14em] text-cream/55 uppercase">
                <span>{questions} questions</span>
                {state && state.attempts > 0 ? (
                  <>
                    <span className="text-cream/25">•</span>
                    <span>
                      Best {best}/{state.totalQuestions || questions}
                    </span>
                    <span className="text-cream/25">•</span>
                    <span>{state.attempts} attempt(s)</span>
                  </>
                ) : null}
              </div>

              <div className="mt-4">
                <ProgressBar
                  value={
                    state?.attempts
                      ? Math.round(
                          (best / (state.totalQuestions || questions)) * 100,
                        )
                      : 0
                  }
                  max={100}
                />
              </div>

              <button
                type="button"
                disabled={!unlocked}
                onClick={() => onStart(level)}
                className={`mt-5 w-full rounded-xl px-5 py-3 text-sm font-semibold tracking-[0.16em] uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${
                  unlocked
                    ? "btn-gold"
                    : "cursor-not-allowed border border-white/10 bg-black/40 text-cream/40"
                }`}
              >
                {unlocked
                  ? state?.completed
                    ? "Play again"
                    : "Start level"
                  : "Locked — clear the previous level"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
