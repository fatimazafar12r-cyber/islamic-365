"use client";

import { useEffect, useState } from "react";

import { Badge, LockIcon, ProgressBar, ReferenceList, Stars } from "@/components/ui";
import { QuizPlayer, type QuizItem } from "@/components/QuizPlayer";
import type { Story } from "@/content/stories";
import type { StoryState } from "@/lib/types";

export function StoryList({
  stories,
  states,
  onBack,
  onOpen,
}: {
  stories: Story[];
  states: StoryState[];
  onBack: () => void;
  onOpen: (story: Story) => void;
}) {
  const completed = stories.filter((s) =>
    states.find((state) => state.storyId === s.id)?.completed,
  ).length;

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
        <div className="text-right">
          <p className="text-[10px] tracking-[0.2em] text-cream/50 uppercase">
            Stories completed
          </p>
          <p className="font-display text-lg text-gold-300">
            {completed} / {stories.length}
          </p>
        </div>
      </div>

      <header className="mt-6 text-center">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-gold-400 uppercase">
          Ambiya عليه السلام
        </p>
        <h1 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
          Prophets Stories
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-cream/70">
          Every story is written from the Quran and authentic hadith only, with
          the reference shown for each part. No event or dialogue is invented.
        </p>
        <div className="mx-auto mt-4 max-w-xl">
          <ProgressBar value={completed} max={stories.length} />
          <p className="mt-2 text-xs text-cream/55">
            The first story is unlocked. Complete its quiz to unlock the next.
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {stories.map((story, index) => {
          const state = states.find((s) => s.storyId === story.id);
          const unlocked = state?.unlocked ?? index === 0;
          const read = state?.chaptersRead ?? 0;
          return (
            <div
              key={story.id}
              className={`glass-card animate-fade-up rounded-2xl p-5 ${
                unlocked ? "" : "opacity-60"
              }`}
              style={{ animationDelay: `${index * 55}ms` }}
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
                    {unlocked ? (
                      <span className="arabic text-2xl leading-none text-gold-300">
                        {story.arabicName.split(" ")[0]}
                      </span>
                    ) : (
                      <LockIcon />
                    )}
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-400 uppercase">
                      Story {index + 1}
                    </p>
                    <h2 className="mt-1 font-display text-xl leading-tight text-cream">
                      {story.prophet}{" "}
                      <span className="arabic text-base text-gold-300">
                        {story.honorific}
                      </span>
                    </h2>
                    <p className="mt-0.5 text-xs tracking-[0.14em] text-cream/60 uppercase">
                      {story.title}
                    </p>
                  </div>
                </div>
                <Stars count={state?.stars ?? 0} />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-cream/75">
                {story.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="muted">{story.chapters.length} chapters</Badge>
                <Badge tone="emerald">{story.quiz.length} quiz questions</Badge>
                {state?.completed ? <Badge tone="gold">Completed</Badge> : null}
              </div>

              <div className="mt-4">
                <ProgressBar value={read} max={story.chapters.length} />
                <p className="mt-1 text-[11px] text-cream/50">
                  {read}/{story.chapters.length} chapters read
                </p>
              </div>

              <button
                type="button"
                disabled={!unlocked}
                onClick={() => onOpen(story)}
                className={`mt-5 w-full rounded-xl px-5 py-3 text-sm font-semibold tracking-[0.16em] uppercase ${
                  unlocked
                    ? "btn-gold"
                    : "cursor-not-allowed border border-white/10 bg-black/40 text-cream/40"
                }`}
              >
                {unlocked
                  ? state?.completed
                    ? "Read again"
                    : "Read story"
                  : "Locked — finish the previous story"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StoryReader({
  story,
  initialState,
  onExit,
  onStartQuiz,
  onChapterRead,
}: {
  story: Story;
  initialState: StoryState | undefined;
  onExit: () => void;
  onStartQuiz: () => void;
  onChapterRead: (chaptersRead: number) => void;
}) {
  const [chapterIndex, setChapterIndex] = useState(initialState?.chaptersRead ?? 0);

  const clamped = Math.min(chapterIndex, story.chapters.length - 1);
  const chapter = story.chapters[clamped];
  const isLast = clamped === story.chapters.length - 1;

  useEffect(() => {
    onChapterRead(clamped + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clamped]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="rounded-full border border-gold-500/40 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-gold-300 uppercase transition hover:bg-gold-500/10"
        >
          ← All stories
        </button>
        <p className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] tracking-[0.14em] text-cream/70 uppercase">
          Chapter {clamped + 1} / {story.chapters.length}
        </p>
      </div>

      <header className="mt-6 text-center">
        <p className="arabic text-3xl text-gold-300">{story.arabicName}</p>
        <h1 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
          {story.prophet}{" "}
          <span className="arabic text-xl text-gold-300">
            {story.honorific}
          </span>
        </h1>
        <p className="mt-1 text-sm tracking-[0.16em] text-cream/65 uppercase">
          {story.title}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Badge tone="emerald">{story.era}</Badge>
          <Badge tone="muted">{story.mentions}</Badge>
        </div>
        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-cream/60">
          {story.mentionsNote}
        </p>
      </header>

      <div className="mt-5">
        <ProgressBar value={clamped + 1} max={story.chapters.length} />
      </div>

      <article className="glass-card animate-fade-up mt-6 rounded-2xl p-5 sm:p-8">
        <h2 className="font-display text-xl text-gold-300 sm:text-2xl">
          {chapter.title}
        </h2>
        <div className="mt-4 space-y-4">
          {chapter.body.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15px] leading-7 text-cream/90 sm:text-base sm:leading-8"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-400 uppercase">
            Sources for this chapter
          </p>
          <div className="mt-3">
            <ReferenceList refs={chapter.refs} />
          </div>
        </div>
      </article>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={clamped === 0}
          onClick={() => setChapterIndex(clamped - 1)}
          className="rounded-full border border-gold-500/40 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-gold-300 uppercase disabled:opacity-40"
        >
          ← Previous
        </button>
        {isLast ? (
          <button
            type="button"
            onClick={onStartQuiz}
            className="btn-gold rounded-full px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            Take the story quiz
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setChapterIndex(clamped + 1)}
            className="btn-gold rounded-full px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
          >
            Next chapter →
          </button>
        )}
      </div>

      <div className="glass-card mt-6 rounded-2xl p-5 text-center">
        <p className="text-sm text-cream/75">
          Finished reading? Test what you learned with {story.quiz.length}{" "}
          questions about {story.prophet} {story.honorific}.
        </p>
        <button
          type="button"
          onClick={onStartQuiz}
          className="btn-emerald mt-4 rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase"
        >
          Story quiz
        </button>
      </div>
    </div>
  );
}

export function storyToItems(story: Story): QuizItem[] {
  return story.quiz.map((question) => ({
    id: `${story.id}-${question.question.slice(0, 12)}`,
    type: "mcq",
    prompt: question.question,
    options: question.options,
    answer: question.answer,
    explanation: question.explanation,
    refs: question.refs,
  }));
}
