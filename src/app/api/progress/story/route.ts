import { recordStoryResult, saveChapterProgress } from "@/lib/progress-server";
import type { StoryResultPayload } from "@/lib/types";
import { getStory } from "@/content/stories";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: StoryResultPayload & { kind?: "chapter" | "quiz" };
  try {
    body = (await request.json()) as StoryResultPayload & {
      kind?: "chapter" | "quiz";
    };
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { playerId, storyId } = body;

  if (!playerId || !storyId) {
    return Response.json(
      { error: "playerId and storyId are required" },
      { status: 400 },
    );
  }

  const story = getStory(storyId);
  if (!story) {
    return Response.json({ error: "Unknown story" }, { status: 400 });
  }

  try {
    if (body.kind === "chapter") {
      const chaptersRead = Math.max(
        0,
        Math.min(Number(body.chaptersRead) || 0, story.chapters.length),
      );
      await saveChapterProgress({ playerId, storyId, chaptersRead });
      return Response.json({ ok: true, chaptersRead });
    }

    const safeCorrect = Math.max(
      0,
      Math.min(Number(body.correct) || 0, story.quiz.length),
    );
    const safeTotal = Math.min(
      Math.max(Number(body.total) || 0, 0),
      story.quiz.length,
    );

    if (safeTotal === 0) {
      return Response.json(
        { error: "total must be greater than zero" },
        { status: 400 },
      );
    }

    const progress = await recordStoryResult({
      playerId,
      storyId,
      correct: safeCorrect,
      total: safeTotal,
      chaptersRead: Math.max(
        0,
        Math.min(Number(body.chaptersRead) || 0, story.chapters.length),
      ),
    });
    return Response.json(progress);
  } catch (error) {
    console.error("Failed to record story result", error);
    return Response.json(
      { error: "Failed to record story result" },
      { status: 500 },
    );
  }
}
