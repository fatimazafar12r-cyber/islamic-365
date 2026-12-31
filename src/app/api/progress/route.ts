import { getProgress } from "@/lib/progress-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const playerId = url.searchParams.get("playerId");

  if (!playerId || playerId.length < 8) {
    return Response.json({ error: "playerId is required" }, { status: 400 });
  }

  try {
    const progress = await getProgress(playerId);
    return Response.json(progress);
  } catch (error) {
    console.error("Failed to load progress", error);
    return Response.json({ error: "Failed to load progress" }, { status: 500 });
  }
}
