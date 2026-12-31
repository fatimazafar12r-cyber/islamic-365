import { recordLevelResult } from "@/lib/progress-server";
import type { LevelResultPayload } from "@/lib/types";
import { getLevels } from "@/content/quiz";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: LevelResultPayload;
  try {
    body = (await request.json()) as LevelResultPayload;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { playerId, levelId, correct, total } = body;

  if (!playerId || !levelId) {
    return Response.json(
      { error: "playerId and levelId are required" },
      { status: 400 },
    );
  }

  const modeValues = ["quiz", "truefalse", "quran"] as const;
  const levelMode = modeValues.find((value) => value === body.mode);
  if (!levelMode) {
    return Response.json({ error: "Unknown mode" }, { status: 400 });
  }

  const level = getLevels(levelMode).find((l) => l.id === levelId);
  if (!level) {
    return Response.json({ error: "Unknown level" }, { status: 400 });
  }

  const safeCorrect = Math.max(0, Math.min(Number(correct) || 0, level.questions.length));
  const safeTotal = Math.min(
    Math.max(Number(total) || 0, 0),
    level.questions.length,
  );

  if (safeTotal === 0) {
    return Response.json({ error: "total must be greater than zero" }, { status: 400 });
  }

  try {
    const progress = await recordLevelResult({
      playerId,
      mode: levelMode,
      levelId,
      correct: safeCorrect,
      total: safeTotal,
    });
    return Response.json(progress);
  } catch (error) {
    console.error("Failed to record level result", error);
    return Response.json(
      { error: "Failed to record level result" },
      { status: 500 },
    );
  }
}
