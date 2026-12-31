"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  Badge,
  CheckIcon,
  CrossIcon,
  ProgressBar,
  ReferenceList,
  Stars,
} from "@/components/ui";
import type { FactCard, Level } from "@/content/quiz";
import type { SourceRef } from "@/content/quran";
import { isQuranRef } from "@/content/quran";
import { starsFor } from "@/lib/types";

export type QuizItem = {
  id: string;
  type: "mcq" | "truefalse";
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  refs?: SourceRef[];
};

type Phase = "cards" | "question" | "result";

export function QuizPlayer({
  title,
  eyebrow,
  items,
  cards,
  onExit,
  onComplete,
  onRetryEnabled = true,
  nextLabel,
  onNext,
}: {
  title: string;
  eyebrow: string;
  items: QuizItem[];
  cards?: FactCard[];
  onExit: () => void;
  onComplete: (correct: number, total: number) => void;
  onRetryEnabled?: boolean;
  nextLabel?: string;
  onNext?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>(cards && cards.length ? "cards" : "question");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [cardIndex, setCardIndex] = useState(0);

  const current = items[index];
  const total = items.length;
  const stars = starsFor(correctCount, total);
  const hasQuranRefs = useMemo(
    () => (current?.refs ?? []).some((ref) => isQuranRef(ref)),
    [current],
  );

  const finish = useCallback(() => {
    onComplete(correctCount, total);
    setPhase("result");
  }, [correctCount, onComplete, total]);

  const choose = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === current.answer) {
      setCorrectCount((count) => count + 1);
    }
  };

  const next = () => {
    if (index + 1 >= total) {
      finish();
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  };

  useEffect(() => {
    if (phase !== "question") return;
    const handler = (event: KeyboardEvent) => {
      if (selected === null) {
        const numeric = Number(event.key);
        if (numeric >= 1 && numeric <= current.options.length) {
          choose(numeric - 1);
        }
        if (current.options.length === 2) {
          if (event.key.toLowerCase() === "t") choose(0);
          if (event.key.toLowerCase() === "f") choose(1);
        }
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setPhase(cards && cards.length ? "cards" : "question");
    setCardIndex(0);
  };

  if (phase === "cards" && cards) {
    const card = cards[cardIndex];
    const last = cardIndex === cards.length - 1;
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <TopBar
          eyebrow={eyebrow}
          title={title}
          onExit={onExit}
          right={`Study card ${cardIndex + 1} of ${cards.length}`}
        />
        <div className="glass-card animate-fade-up mt-6 rounded-2xl p-5 sm:p-7">
          <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-400 uppercase">
            Learn first
          </p>
          <h2 className="mt-2 font-display text-2xl text-cream">{card.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-cream/85">
            {card.body}
          </p>
          <div className="mt-6">
            <ReferenceList refs={card.refs} />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {cards.map((item, i) => (
              <span
                key={item.title}
                className={`h-2 w-8 rounded-full ${
                  i <= cardIndex ? "bg-gold-400" : "bg-white/15"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            {cardIndex > 0 ? (
              <button
                type="button"
                onClick={() => setCardIndex((v) => v - 1)}
                className="rounded-full border border-gold-500/40 px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-gold-300 uppercase"
              >
                Previous
              </button>
            ) : null}
            <button
              type="button"
              onClick={() =>
                last ? setPhase("question") : setCardIndex((v) => v + 1)
              }
              className="btn-gold rounded-full px-7 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase"
            >
              {last ? "Start the quiz" : "Next card"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "result") {
    const ratio = total > 0 ? correctCount / total : 0;
    const message =
      ratio >= 0.9
        ? "Masha'Allah — outstanding. Your knowledge is strong."
        : ratio >= 0.7
          ? "Excellent work. Review the references and go for three stars."
          : ratio >= 0.6
            ? "Good effort. Read the explanations once more and try again."
            : "Keep going. Study the references below and try the level again.";

    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
        <TopBar eyebrow={eyebrow} title={title} onExit={onExit} right="Result" />
        <div className="glass-card animate-fade-up mt-6 rounded-2xl p-6 text-center sm:p-9">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-gold-400 uppercase">
            Level complete
          </p>
          <p className="mt-4 font-display text-6xl text-gold-300">
            {correctCount}
            <span className="text-2xl text-cream/50"> / {total}</span>
          </p>
          <div className="mt-4 flex justify-center">
            <Stars count={stars} />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-cream/80">{message}</p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {onRetryEnabled ? (
              <button
                type="button"
                onClick={restart}
                className="btn-emerald rounded-full px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                Try again
              </button>
            ) : null}
            {onNext ? (
              <button
                type="button"
                onClick={onNext}
                className="btn-gold rounded-full px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase"
              >
                {nextLabel ?? "Next level"}
              </button>
            ) : null}
            <button
              type="button"
              onClick={onExit}
              className="rounded-full border border-gold-500/40 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-gold-300 uppercase"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const answered = selected !== null;
  const isCorrect = selected === current.answer;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <TopBar
        eyebrow={eyebrow}
        title={title}
        onExit={onExit}
        right={`Question ${index + 1} / ${total}`}
      />

      <div className="mt-5">
        <ProgressBar value={index + (answered ? 1 : 0)} max={total} />
      </div>

      <div className="glass-card animate-fade-up mt-6 rounded-2xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="emerald">
            {current.type === "mcq" ? "Multiple choice" : "True or false"}
          </Badge>
          <Badge tone="muted">
            Score {correctCount} correct
          </Badge>
          {hasQuranRefs ? <Badge tone="gold">Quran reference</Badge> : null}
        </div>

        <h2 className="mt-4 font-display text-xl leading-relaxed text-cream sm:text-2xl">
          {current.prompt}
        </h2>

        <div className="mt-5 grid gap-3">
          {current.options.map((option, optionIndex) => {
            const isAnswer = optionIndex === current.answer;
            const isChosen = optionIndex === selected;
            const state = !answered
              ? ""
              : isAnswer
                ? "answer-correct"
                : isChosen
                  ? "answer-wrong"
                  : "opacity-55";
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => choose(optionIndex)}
                className={`answer-btn ${state} flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-gold-500/40 text-xs font-bold text-gold-300">
                  {current.options.length === 2
                    ? optionIndex === 0
                      ? "T"
                      : "F"
                    : optionIndex + 1}
                </span>
                <span className="flex-1 text-sm leading-relaxed text-cream sm:text-base">
                  {option}
                </span>
                {answered && isAnswer ? (
                  <CheckIcon className="shrink-0 text-emerald-300" />
                ) : null}
                {answered && isChosen && !isCorrect ? (
                  <CrossIcon className="shrink-0 text-red-300" />
                ) : null}
              </button>
            );
          })}
        </div>

        {answered ? (
          <div className="animate-fade-up mt-6 rounded-xl border border-gold-500/30 bg-black/30 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  isCorrect
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-red-500/20 text-red-300"
                }`}
              >
                {isCorrect ? (
                  <CheckIcon className="h-4 w-4" />
                ) : (
                  <CrossIcon className="h-4 w-4" />
                )}
              </span>
              <div>
                <p
                  className={`text-sm font-semibold tracking-[0.14em] uppercase ${
                    isCorrect ? "text-emerald-300" : "text-red-300"
                  }`}
                >
                  {isCorrect ? "Correct" : "Incorrect"}
                </p>
                {!isCorrect ? (
                  <p className="mt-0.5 text-xs text-cream/70">
                    Correct answer:{" "}
                    <span className="text-gold-300">
                      {current.options[current.answer]}
                    </span>
                  </p>
                ) : null}
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-cream/85">
              {current.explanation}
            </p>
            {current.refs && current.refs.length > 0 ? (
              <div className="mt-4">
                <ReferenceList refs={current.refs} />
              </div>
            ) : null}
            <button
              type="button"
              onClick={next}
              className="btn-gold mt-5 w-full rounded-xl px-6 py-3.5 text-sm font-semibold tracking-[0.16em] uppercase"
            >
              {index + 1 >= total ? "See results" : "Next question"}
            </button>
          </div>
        ) : (
          <p className="mt-5 text-center text-[11px] tracking-[0.14em] text-cream/45 uppercase">
            Choose an answer to see the explanation and reference
          </p>
        )}
      </div>
    </div>
  );
}

function TopBar({
  eyebrow,
  title,
  onExit,
  right,
}: {
  eyebrow: string;
  title: string;
  onExit: () => void;
  right: string;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <button
          type="button"
          onClick={onExit}
          className="rounded-full border border-gold-500/40 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-gold-300 uppercase transition hover:bg-gold-500/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          ← Exit
        </button>
        <p className="mt-3 text-[11px] font-semibold tracking-[0.24em] text-gold-400 uppercase">
          {eyebrow}
        </p>
        <h1 className="font-display text-2xl leading-tight text-cream sm:text-3xl">
          {title}
        </h1>
      </div>
      <p className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] tracking-[0.14em] text-cream/70 uppercase">
        {right}
      </p>
    </div>
  );
}

export function levelToItems(level: Level): QuizItem[] {
  return level.questions.map((question) => ({
    id: question.id,
    type: question.type,
    prompt: question.prompt,
    options: question.options,
    answer: question.answer,
    explanation: question.explanation,
    refs: question.refs,
  }));
}
