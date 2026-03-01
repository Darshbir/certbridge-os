import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LEARN_MODULES } from "@/data/learn-modules";
import { delay, randInt } from "@/lib/api-helpers";

/**
 * Mock Microsoft Learn MCP.
 *
 * GET /api/mcp/learn?topic=Functions&level=Intermediate
 * GET /api/mcp/learn?cert_id=az-204
 */
export async function GET(req: NextRequest) {
  await delay(randInt(200, 400));

  const { searchParams } = req.nextUrl;
  const topic = searchParams.get("topic")?.toLowerCase();
  const level = searchParams.get("level")?.toLowerCase();
  const certId = searchParams.get("cert_id")?.toLowerCase();

  let results = [...LEARN_MODULES];

  // filter by cert relevance
  if (certId) {
    results = results.filter((m) =>
      m.certRelevance.some((c) => c.toLowerCase() === certId),
    );
  }

  // keyword match on topics (simulating RAG)
  if (topic) {
    const keywords = topic.split(",").map((k) => k.trim().toLowerCase());
    results = results.filter((m) =>
      keywords.some(
        (kw) =>
          m.topics.some((t) => t.toLowerCase().includes(kw)) ||
          m.title.toLowerCase().includes(kw) ||
          m.excerpt.toLowerCase().includes(kw),
      ),
    );
  }

  // filter by level
  if (level) {
    results = results.filter((m) => m.level.toLowerCase() === level);
  }

  return NextResponse.json({
    modules: results,
    total: results.length,
    source: "mock-mcp-learn",
  });
}
