"use client";

import { useEffect, useState } from "react";

const STEPS = [
  "Bismillah — beginning…",
  "Loading the Book of Allah…",
  "Opening the stories of the Prophets…",
  "Verifying Quran references…",
  "Entering ISLAMIC 365…",
];

export function LoadingScreen({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const total = 2600;
    const started = Date.now();
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const next = Math.min(100, Math.round((elapsed / total) * 100));
      setProgress((current) => Math.max(current, next));
      setStep(Math.min(STEPS.length - 1, Math.floor((elapsed / total) * STEPS.length)));
      if (elapsed >= total) {
        window.clearInterval(interval);
        window.setTimeout(onFinish, 320);
      }
    }, 60);
    return () => window.clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="geo-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30">
        <div className="animate-spin-slow h-[560px] w-[560px] max-w-[130vw] rounded-full border border-gold-500/25" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <div className="animate-spin-slow h-[400px] w-[400px] max-w-[100vw] rounded-full border border-emerald-400/30" />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <div className="animate-float-glow relative mb-7">
          <svg
            viewBox="0 0 120 120"
            className="h-28 w-28 sm:h-32 sm:w-32"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f0d98a" />
                <stop offset="55%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#b48f24" />
              </linearGradient>
            </defs>
            <g
              fill="none"
              stroke="url(#goldGrad)"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M60 6 L74 46 L114 60 L74 74 L60 114 L46 74 L6 60 L46 46 Z" />
              <path d="M60 20 L70 50 L100 60 L70 70 L60 100 L50 70 L20 60 L50 50 Z" />
              <circle cx="60" cy="60" r="10" />
            </g>
            <g fill="url(#goldGrad)">
              <circle cx="60" cy="60" r="4.5" />
              <circle cx="60" cy="6" r="2.5" />
              <circle cx="114" cy="60" r="2.5" />
              <circle cx="60" cy="114" r="2.5" />
              <circle cx="6" cy="60" r="2.5" />
            </g>
          </svg>
        </div>

        <p className="arabic text-2xl text-gold-300 sm:text-3xl">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>

        <h1 className="mt-5 font-display text-4xl leading-none tracking-[0.14em] sm:text-5xl">
          <span className="gold-text">ISLAMIC 365</span>
        </h1>
        <p className="mt-3 text-xs tracking-[0.3em] text-cream/70 uppercase">
          Learn Islam, One Day at a Time
        </p>

        <div className="mt-10 w-full">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/50 ring-1 ring-inset ring-gold-500/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-gold-400"
              style={{ width: `${progress}%`, transition: "width 200ms linear" }}
            />
          </div>
          <p className="mt-3 text-xs tracking-wide text-cream/60">
            {STEPS[step]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-3 text-[10px] tracking-[0.2em] text-cream/40 uppercase">
          <span>Quran</span>
          <span>Sunnah</span>
          <span>Stories</span>
        </div>
      </div>
    </div>
  );
}
