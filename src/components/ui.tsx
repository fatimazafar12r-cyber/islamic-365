"use client";

import type { ReactNode } from "react";

import type { QuranRef, SourceRef } from "@/content/quran";
import { MUSHAF_EDITION, isQuranRef } from "@/content/quran";

export function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${filled ? "text-gold-400" : "text-white/15"}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.6 6.1 6.6.5-5 4.3 1.5 6.4L12 16.6 6.3 19.8l1.5-6.4-5-4.3 6.6-.5L12 2.5z" />
    </svg>
  );
}

export function Stars({ count, total = 3 }: { count: number; total?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: total }).map((_, index) => (
        <Star key={index} filled={index < count} />
      ))}
    </span>
  );
}

export function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-cream/50"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 018 0v3" />
    </svg>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 13l4 4L19 6" />
    </svg>
  );
}

export function CrossIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function ProgressBar({
  value,
  max,
  className = "",
  showLabel = false,
}: {
  value: number;
  max: number;
  className?: string;
  showLabel?: boolean;
}) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`w-full ${className}`}>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/40 ring-1 ring-inset ring-gold-500/20">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-gold-400 transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
      {showLabel ? (
        <p className="mt-1 text-[11px] tracking-wide text-cream/60">
          {value} / {max} ({percent}%)
        </p>
      ) : null}
    </div>
  );
}

/** Renders a verified Quran reference or a hadith/seerah reference. */
export function ReferenceCard({ source }: { source: SourceRef }) {
  if (isQuranRef(source)) return <QuranReferenceCard inner={source} />;

  const label =
    source.kind === "hadith" ? "HADITH REFERENCE" : "HISTORY / SEERAH SOURCE";
  const note =
    source.note ??
    (source.kind === "hadith"
      ? "Hadith numbering differs between published editions."
      : "This is historical reporting, not revelation.");

  return (
    <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/50 p-3 sm:p-4">
      <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-400">
        {label}
      </p>
      <p className="mt-1 font-display text-base text-cream">{source.collection}</p>
      <p className="mt-1 text-sm leading-relaxed text-cream/85">{source.detail}</p>
      <p className="mt-2 text-[11px] italic leading-relaxed text-cream/55">
        {note}
      </p>
    </div>
  );
}

function QuranReferenceCard({ inner }: { inner: QuranRef }) {
  const range =
    inner.ayahFrom === inner.ayahTo
      ? `${inner.ayahFrom}`
      : `${inner.ayahFrom} – ${inner.ayahTo}`;

  return (
    <div className="rounded-xl border border-gold-500/40 bg-black/25 p-3 sm:p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-400">
            QURAN REFERENCE
          </p>
          <p className="mt-1 font-display text-lg leading-tight text-cream">
            Surah {inner.surahName}{" "}
            <span className="text-cream/60">({inner.surahNumber})</span>
          </p>
          <p className="arabic mt-0.5 text-base text-gold-300">
            {inner.arabicName}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-emerald-400">
            MUSHAF PAGE
          </p>
          <p className="font-display text-xl leading-tight text-gold-300">
            {inner.pageStart}
            {inner.pageEnd !== inner.pageStart ? `–${inner.pageEnd}` : ""}
          </p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-lg bg-emerald-900/40 px-3 py-2">
          <p className="text-[10px] uppercase tracking-widest text-cream/50">
            Ayah
          </p>
          <p className="text-cream">{range}</p>
        </div>
        <div className="rounded-lg bg-emerald-900/40 px-3 py-2">
          <p className="text-[10px] uppercase tracking-widest text-cream/50">
            Surah details
          </p>
          <p className="text-cream">
            {inner.revelationType} · {inner.surahAyahCount} ayahs
          </p>
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-cream/45">
        Pages follow the {MUSHAF_EDITION}.
      </p>
    </div>
  );
}

export function ReferenceList({ refs }: { refs: SourceRef[] }) {
  if (!refs || refs.length === 0) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {refs.map((source, index) => (
        <ReferenceCard key={index} source={source} />
      ))}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="text-center">
      {eyebrow ? (
        <p className="text-[11px] font-semibold tracking-[0.3em] text-gold-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-1 font-display text-2xl text-cream sm:text-3xl">
        {title}
      </h2>
      {children ? (
        <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      ) : null}
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = "gold",
}: {
  children: ReactNode;
  tone?: "gold" | "emerald" | "muted";
}) {
  const tones: Record<string, string> = {
    gold: "border-gold-500/50 bg-gold-500/10 text-gold-300",
    emerald: "border-emerald-400/40 bg-emerald-500/10 text-emerald-300",
    muted: "border-white/15 bg-white/5 text-cream/70",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
