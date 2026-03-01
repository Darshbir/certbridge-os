import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt } from "@/lib/api-helpers";
import { LEARN_MODULES } from "@/data/learn-modules";
import type { LearnPathRequest, LearnPathResponse } from "@/types/api";
import type { LearningPath } from "@/types";
import type { IconName } from "@/components/icons";

const schema = z.object({
  certId: z.string().min(1),
  weakDomains: z.array(z.string()),
  level: z.string().min(1),
});

/** Map topic keywords to an icon name for the path card. */
const TOPIC_ICON_MAP: Record<string, IconName> = {
  compute: "cloud",
  storage: "cloud",
  functions: "zap",
  serverless: "zap",
  security: "shield",
  identity: "shield",
  containers: "settings",
  devops: "settings",
  messaging: "mail",
  monitoring: "bar-chart",
  caching: "cloud",
  api: "globe",
};

function pickIcon(topics: string[]): IconName {
  for (const t of topics) {
    const lower = t.toLowerCase();
    for (const [keyword, icon] of Object.entries(TOPIC_ICON_MAP)) {
      if (lower.includes(keyword)) return icon;
    }
  }
  return "clipboard-list";
}

/**
 * Learn Path RAG Agent — queries curated modules and builds ranked paths.
 * POST /api/agents/learnpath
 */
export async function POST(req: Request) {
  await delay(randInt(350, 500));

  let body: LearnPathRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as LearnPathRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid learnpath input." },
      { status: 400 },
    );
  }

  const weakLower = body.weakDomains.map((d) => d.toLowerCase());

  // score each module by topic overlap with weak domains
  const scored = LEARN_MODULES.filter((m) =>
    m.certRelevance.some((c) => c.toLowerCase() === body.certId.toLowerCase()),
  ).map((m) => {
    const overlap = m.topics.filter((t) =>
      weakLower.some(
        (w) => t.toLowerCase().includes(w) || w.includes(t.toLowerCase()),
      ),
    );
    return { module: m, relevance: overlap.length };
  });

  // sort: most relevant first, then by estimated hours (ascending)
  scored.sort((a, b) => b.relevance - a.relevance || a.module.estimatedHours - b.module.estimatedHours);

  // group into 3–5 paths by topic cluster
  const clusters = new Map<string, typeof scored>();
  for (const entry of scored) {
    const key = entry.module.topics[0] ?? "General";
    const list = clusters.get(key) ?? [];
    list.push(entry);
    clusters.set(key, list);
  }

  const paths: (LearningPath & { rationale: string })[] = [];
  for (const [topic, entries] of clusters) {
    const totalHours = entries.reduce((s, e) => s + e.module.estimatedHours, 0);
    const avgRelevance = entries.reduce((s, e) => s + e.relevance, 0) / entries.length;
    const matchScore = Math.min(99, Math.round(70 + avgRelevance * 15 + Math.random() * 10));
    const allTopics = [...new Set(entries.flatMap((e) => e.module.topics))];

    paths.push({
      title: `${topic} Learning Path`,
      modules: entries.length,
      hours: Math.round(totalHours * 10) / 10,
      level: body.level,
      matchScore,
      topics: allTopics,
      icon: pickIcon(allTopics),
      rationale: buildRationale(topic, entries.length, body.weakDomains),
    });
  }

  // cap at 5 paths, sorted by matchScore desc
  paths.sort((a, b) => b.matchScore - a.matchScore);
  const trimmed = paths.slice(0, 5);

  const response: LearnPathResponse = {
    paths: trimmed,
    mcpSource: "mock-mcp-learn",
    modulesSearched: LEARN_MODULES.length,
  };

  return NextResponse.json(response);
}

function buildRationale(topic: string, count: number, weakDomains: string[]): string {
  const overlap = weakDomains.filter((d) =>
    topic.toLowerCase().includes(d.toLowerCase()) ||
    d.toLowerCase().includes(topic.toLowerCase()),
  );
  if (overlap.length > 0) {
    return `Directly targets your weak area${overlap.length > 1 ? "s" : ""}: ${overlap.join(", ")}. Covers ${count} module${count > 1 ? "s" : ""}.`;
  }
  return `Builds foundational ${topic} knowledge across ${count} module${count > 1 ? "s" : ""}.`;
}
