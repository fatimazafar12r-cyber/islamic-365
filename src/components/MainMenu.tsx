"use client";

import { Badge, ProgressBar, Stars } from "@/components/ui";
import type { ModeId } from "@/content/quiz";
import type { ProgressPayload } from "@/lib/types";

const OPTIONS: {
  mode: ModeId;
  title: string;
  tagline: string;
  icon: string;
  description: string;
}[] = [
  {
    mode: "stories",
    title: "Prophets Stories",
    tagline: "Ambiya عليهم السلام",
    icon: "🕋",
    description:
      "Authentic, chapter-by-chapter accounts of the Prophets with a quiz after every story.",
  },
  {
    mode: "quiz",
    title: "Islamic Quiz",
    tagline: "Multiple choice",
    icon: "🎓",
    description:
      "Levels of multiple-choice questions on faith, the Quran, seerah, worship and history.",
  },
  {
    mode: "truefalse",
    title: "True or False",
    tagline: "Statements to judge",
    icon: "⚖️",
    description:
      "Decide whether Islamic statements are true or false, with the proof for every answer.",
  },
  {
    mode: "quran",
    title: "Quran Knowledge",
    tagline: "References & facts",
    icon: "📖",
    description:
      "Study cards and quizzes about surahs, ayahs and Mushaf pages, with exact references.",
  },
];

export function MainMenu({
  progress,
  onSelectMode,
  onOpenProgress,
}: {
  progress: ProgressPayload;
  onSelectMode: (mode: ModeId) => void;
  onOpenProgress: () => void;
}) {
  const { stats } = progress;
  const accuracy =
    stats.totalAnswered > 0
      ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100)
      : 0;

  const completedLevels = progress.levels.filter((l) => l.completed).length;
  const completedStories = progress.stories.filter((s) => s.completed).length;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/40 bg-black/30">
          <svg viewBox="0 0 120 120" className="h-10 w-10" aria-hidden="true">
            <g
              fill="none"
              stroke="#d4af37"
              strokeWidth="4"
              strokeLinejoin="round"
            >
              <path d="M60 6 L74 46 L114 60 L74 74 L60 114 L46 74 L6 60 L46 46 Z" />
              <circle cx="60" cy="60" r="10" />
            </g>
          </svg>
        </div>
        <p className="text-[11px] font-semibold tracking-[0.4em] text-gold-400 uppercase">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
        <h1 className="mt-3 font-display text-4xl tracking-[0.1em] sm:text-5xl">
          <span className="gold-text">ISLAMIC 365</span>
        </h1>
        <p className="mt-2 text-sm tracking-[0.2em] text-cream/70 uppercase">
          Learn Islam, One Day at a Time
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-cream/70">
          Four study modes built on the Holy Quran and authentic Sunnah. Every
          Quranic claim carries its Surah name, Surah number, ayah range and
          Mushaf page from the standard 604-page Madani Mushaf.
        </p>
      </header>

      <section className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatTile label="Answered" value={stats.totalAnswered} />
        <StatTile label="Correct" value={stats.correctAnswers} />
        <StatTile label="Accuracy" value={`${accuracy}%`} />
        <StatTile label="Stars" value={`${stats.starsEarned} ★`} />
      </section>

      <section className="mt-8 grid gap-5 sm:grid-cols-2">
        {OPTIONS.map((option, index) => (
          <button
            key={option.mode}
            type="button"
            onClick={() => onSelectMode(option.mode)}
            className={`glass-card animate-fade-up delay-${index + 1} group relative overflow-hidden rounded-2xl p-6 text-left transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400`}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/10 blur-2xl" />
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-black/40 text-2xl">
                {option.icon}
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-xl text-cream sm:text-2xl">
                  {option.title}
                </h2>
                <p className="mt-0.5 text-[11px] tracking-[0.18em] text-gold-400 uppercase">
                  {option.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">
                  {option.description}
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <ModeProgress
                progress={progress}
                mode={option.mode}
                completedStories={completedStories}
                completedLevels={completedLevels}
              />
              <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-gold-300 uppercase transition group-hover:bg-gold-500 group-hover:text-emerald-950">
                Open
              </span>
            </div>
          </button>
        ))}
      </section>

      <section className="mt-8 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={onOpenProgress}
          className="btn-emerald rounded-full px-8 py-3 text-sm font-semibold tracking-[0.16em] uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          My Progress
        </button>
        <div className="w-full max-w-3xl">
          <div className="glass-card rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs tracking-[0.2em] text-cream/60 uppercase">
                Overall journey
              </p>
              <div className="flex items-center gap-3">
                <Stars count={Math.min(3, stats.starsEarned)} />
                <Badge tone="emerald">
                  {completedLevels} levels · {completedStories} stories
                </Badge>
              </div>
            </div>
            <ProgressBar
              className="mt-3"
              value={completedLevels + completedStories}
              max={progress.levels.length + progress.stories.length}
            />
          </div>
        </div>
        <p className="max-w-2xl text-center text-[11px] leading-relaxed text-cream/45">
          Quranic text references follow the standard Madani Mushaf (604 pages,
          15-line Uthmani script). Hadith references are labelled separately
          from Quranic references, and history is labelled as history.
        </p>
      </section>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="glass-card rounded-xl px-4 py-3 text-center">
      <p className="text-[10px] tracking-[0.2em] text-cream/50 uppercase">
        {label}
      </p>
      <p className="mt-1 font-display text-xl text-gold-300">{value}</p>
    </div>
  );
}

function ModeProgress({
  progress,
  mode,
  completedLevels,
  completedStories,
}: {
  progress: ProgressPayload;
  mode: ModeId;
  completedLevels: number;
  completedStories: number;
}) {
  if (mode === "stories") {
    const total = progress.stories.length || 10;
    return (
      <div className="w-32">
        <p className="text-[10px] tracking-[0.18em] text-cream/50 uppercase">
          {completedStories}/{total} stories
        </p>
        <ProgressBar className="mt-1" value={completedStories} max={total} />
      </div>
    );
  }
  const levels = progress.levels.filter((l) => l.mode === mode);
  const done = levels.filter((l) => l.completed).length;
  const total = levels.length;
  return (
    <div className="w-32">
      <p className="text-[10px] tracking-[0.18em] text-cream/50 uppercase">
        {done}/{total} levels
      </p>
      <ProgressBar className="mt-1" value={done} max={total} />
    </div>
  );
}
