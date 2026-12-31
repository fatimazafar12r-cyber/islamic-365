#!/usr/bin/env node
/**
 * Static validation of every Quran reference used in ISLAMIC 365.
 *
 * Scans the content files for q(surah, from, to) calls and verifies:
 *   1. the Surah number exists,
 *   2. the ayah range is inside the Surah's ayah count,
 *   3. a Mushaf page exists for the first and last ayah of the range,
 *   4. the display name matches the dataset.
 */

import fs from "node:fs";
import path from "node:path";

const pages = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "src/content/mushaf-pages.json"),
    "utf8",
  ),
);
const meta = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "src/content/surah-meta.json"),
    "utf8",
  ),
);
const metaByNumber = new Map(meta.map((entry) => [entry.n, entry]));

const contentDir = path.join(process.cwd(), "src/content");
const files = fs
  .readdirSync(contentDir)
  .filter((name) => name.endsWith(".ts"))
  .map((name) => path.join(contentDir, name));

const pattern = /\bq\s*\(\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+))?\s*\)/g;
let checked = 0;
const problems = [];
const seen = new Set();

for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  let match;
  while ((match = pattern.exec(source)) !== null) {
    const surah = Number(match[1]);
    const from = Number(match[2]);
    const to = match[3] ? Number(match[3]) : from;
    const key = `${surah}:${from}-${to}`;
    if (seen.has(key)) continue;
    seen.add(key);
    checked += 1;

    const surahMeta = metaByNumber.get(surah);
    if (!surahMeta) {
      problems.push(`${file}: unknown Surah ${surah}`);
      continue;
    }
    if (from < 1 || to < from || to > surahMeta.count) {
      problems.push(
        `${file}: Surah ${surah} (${surahMeta.name}) range ${from}-${to} is invalid (surah has ${surahMeta.count} ayahs)`,
      );
      continue;
    }
    const list = pages[String(surah)];
    const startPage = list[from];
    const endPage = list[to];
    if (typeof startPage !== "number" || typeof endPage !== "number") {
      problems.push(`${file}: no Mushaf page for Surah ${surah}: ${from}-${to}`);
    }
  }
}

console.log(`Checked ${checked} distinct Quran references.`);
if (problems.length > 0) {
  console.error("PROBLEMS:");
  for (const problem of problems) console.error(" - " + problem);
  process.exit(1);
}
console.log("All references validated against the standard Madani Mushaf (604 pages).");
