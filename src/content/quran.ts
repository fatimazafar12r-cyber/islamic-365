/**
 * Quran reference engine.
 *
 * Every Quranic reference in ISLAMIC 365 is built through `q()`, which resolves
 * the Surah name, Surah number and the Mushaf page numbers directly from a
 * machine-readable copy of the standard Madani Mushaf layout (604 pages).
 * If an ayah number is out of range, `q()` throws, so a bad reference can never
 * silently reach the user. Ayah counts are validated against the same dataset.
 */

import mushafPages from "./mushaf-pages.json";
import surahMetaRaw from "./surah-meta.json";

export const MUSHAF_EDITION =
  "Standard Madani Mushaf (604 pages, 15-line Uthmani script as printed by the King Fahd Complex)";

export type SurahMeta = {
  number: number;
  /** Name from the source dataset (alquran.cloud English naming). */
  sourceName: string;
  arabicName: string;
  ayahCount: number;
  revelationType: "Meccan" | "Medinan";
};

export const surahs: SurahMeta[] = (surahMetaRaw as Array<{
  n: number;
  name: string;
  arabic: string;
  count: number;
  type: string;
}>).map((s) => ({
  number: s.n,
  sourceName: s.name,
  arabicName: s.arabic,
  ayahCount: s.count,
  revelationType: s.type === "Medinan" ? "Medinan" : "Meccan",
}));

/** Cleaner transliterations used for display (falling back to source names). */
const DISPLAY_NAMES: Record<number, string> = {
  1: "Al-Fatihah",
  2: "Al-Baqarah",
  3: "Aal-Imran",
  4: "An-Nisa",
  5: "Al-Ma'idah",
  6: "Al-An'am",
  7: "Al-A'raf",
  8: "Al-Anfal",
  9: "At-Tawbah",
  10: "Yunus",
  11: "Hud",
  12: "Yusuf",
  13: "Ar-Ra'd",
  14: "Ibrahim",
  15: "Al-Hijr",
  16: "An-Nahl",
  17: "Al-Isra",
  18: "Al-Kahf",
  19: "Maryam",
  20: "Ta-Ha",
  21: "Al-Anbiya",
  22: "Al-Hajj",
  23: "Al-Mu'minun",
  24: "An-Nur",
  25: "Al-Furqan",
  26: "Ash-Shu'ara",
  27: "An-Naml",
  28: "Al-Qasas",
  29: "Al-Ankabut",
  30: "Ar-Rum",
  31: "Luqman",
  32: "As-Sajdah",
  33: "Al-Ahzab",
  34: "Saba",
  35: "Fatir",
  36: "Yasin",
  37: "As-Saffat",
  38: "Sad",
  39: "Az-Zumar",
  40: "Ghafir",
  41: "Fussilat",
  42: "Ash-Shura",
  43: "Az-Zukhruf",
  44: "Ad-Dukhan",
  45: "Al-Jathiyah",
  46: "Al-Ahqaf",
  47: "Muhammad",
  48: "Al-Fath",
  49: "Al-Hujurat",
  50: "Qaf",
  51: "Adh-Dhariyat",
  52: "At-Tur",
  53: "An-Najm",
  54: "Al-Qamar",
  55: "Ar-Rahman",
  56: "Al-Waqi'ah",
  57: "Al-Hadid",
  58: "Al-Mujadilah",
  59: "Al-Hashr",
  60: "Al-Mumtahanah",
  61: "As-Saff",
  62: "Al-Jumu'ah",
  63: "Al-Munafiqun",
  64: "At-Taghabun",
  65: "At-Talaq",
  66: "At-Tahrim",
  67: "Al-Mulk",
  68: "Al-Qalam",
  69: "Al-Haqqah",
  70: "Al-Ma'arij",
  71: "Nuh",
  72: "Al-Jinn",
  73: "Al-Muzzammil",
  74: "Al-Muddaththir",
  75: "Al-Qiyamah",
  76: "Al-Insan",
  77: "Al-Mursalat",
  78: "An-Naba",
  79: "An-Nazi'at",
  80: "Abasa",
  81: "At-Takwir",
  82: "Al-Infitar",
  83: "Al-Mutaffifin",
  84: "Al-Inshiqaq",
  85: "Al-Buruj",
  86: "At-Tariq",
  87: "Al-A'la",
  88: "Al-Ghashiyah",
  89: "Al-Fajr",
  90: "Al-Balad",
  91: "Ash-Shams",
  92: "Al-Layl",
  93: "Ad-Duha",
  94: "Ash-Sharh",
  95: "At-Tin",
  96: "Al-Alaq",
  97: "Al-Qadr",
  98: "Al-Bayyinah",
  99: "Az-Zalzalah",
  100: "Al-Adiyat",
  101: "Al-Qari'ah",
  102: "At-Takathur",
  103: "Al-Asr",
  104: "Al-Humazah",
  105: "Al-Fil",
  106: "Quraysh",
  107: "Al-Ma'un",
  108: "Al-Kawthar",
  109: "Al-Kafirun",
  110: "An-Nasr",
  111: "Al-Masad",
  112: "Al-Ikhlas",
  113: "Al-Falaq",
  114: "An-Nas",
};

type PageIndex = Record<string, (number | null)[]>;
const pageMap = mushafPages as unknown as PageIndex;

export type QuranRef = {
  kind: "quran";
  surahName: string;
  surahNumber: number;
  arabicName: string;
  ayahFrom: number;
  ayahTo: number;
  pageStart: number;
  pageEnd: number;
  surahAyahCount: number;
  revelationType: "Meccan" | "Medinan";
};

export function surahName(surah: number): string {
  const meta = surahs[surah - 1];
  if (!meta) throw new Error(`Unknown Surah number: ${surah}`);
  return DISPLAY_NAMES[surah] ?? meta.sourceName;
}

function pageOf(surah: number, ayah: number): number {
  const list = pageMap[String(surah)];
  const value = list ? list[ayah] : undefined;
  if (typeof value !== "number") {
    throw new Error(
      `Invalid Quran reference: Surah ${surah} has no ayah ${ayah}.`,
    );
  }
  return value;
}

/**
 * Build a verified Quran reference. Pages follow the standard Madani Mushaf.
 */
export function q(surah: number, from: number, to?: number): QuranRef {
  const meta = surahs[surah - 1];
  if (!meta) throw new Error(`Unknown Surah number: ${surah}`);
  const ayahTo = to ?? from;
  if (from < 1 || ayahTo < from || ayahTo > meta.ayahCount) {
    throw new Error(
      `Invalid ayah range for Surah ${surahName(surah)} (${surah}): ${from}-${ayahTo}. Surah has ${meta.ayahCount} ayahs.`,
    );
  }
  return {
    kind: "quran",
    surahName: surahName(surah),
    surahNumber: surah,
    arabicName: meta.arabicName,
    ayahFrom: from,
    ayahTo,
    pageStart: pageOf(surah, from),
    pageEnd: pageOf(surah, ayahTo),
    surahAyahCount: meta.ayahCount,
    revelationType: meta.revelationType,
  };
}

/** A reference to authentic hadith literature (always labelled as Hadith, never mixed with the Quran). */
export type HadithRef = {
  kind: "hadith";
  collection: string;
  detail: string;
  note?: string;
};

/** A reference to classical seerah/history literature (labelled as history, not revelation). */
export type SeerahRef = {
  kind: "seerah";
  collection: string;
  detail: string;
  note?: string;
};

export function hadith(
  collection: string,
  detail: string,
  note?: string,
): HadithRef {
  return { kind: "hadith", collection, detail, note };
}

export function seerah(
  collection: string,
  detail: string,
  note?: string,
): SeerahRef {
  return { kind: "seerah", collection, detail, note };
}

export type SourceRef = QuranRef | HadithRef | SeerahRef;

export function isQuranRef(ref: SourceRef): ref is QuranRef {
  return ref.kind === "quran";
}

export function refLabel(ref: SourceRef): string {
  if (isQuranRef(ref)) {
    return `${ref.surahName} (${ref.surahNumber}): ${ref.ayahFrom}${ref.ayahTo !== ref.ayahFrom ? `-${ref.ayahTo}` : ""}`;
  }
  return `${ref.collection} — ${ref.detail}`;
}

export const totalAyahs = surahs.reduce((sum, s) => sum + s.ayahCount, 0);
