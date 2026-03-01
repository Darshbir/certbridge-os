import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt } from "@/lib/api-helpers";
import { QUESTIONS } from "@/data/questions";
import type { AssessmentGenRequest, AssessmentGenResponse } from "@/types/api";
import type { QuizQuestion } from "@/types";

const schema = z.object({
  topics: z.array(z.string()).min(1),
  count: z.number().min(1).max(20),
  level: z.string().min(1),
});

/**
 * Assessment Agent — generates quiz questions from a topic list.
 * POST /api/agents/assessment
 *
 * In production this would call an LLM. For now we pull from
 * the static question bank and generate extra questions on the fly.
 */
export async function POST(req: Request) {
  await delay(randInt(300, 500));

  let body: AssessmentGenRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as AssessmentGenRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid assessment input." },
      { status: 400 },
    );
  }

  const pool: QuizQuestion[] = [...QUESTIONS, ...generateExtra(body.topics)];

  // pick `count` questions, preferring topic-relevant ones
  const topicLower = body.topics.map((t) => t.toLowerCase());
  const relevant = pool.filter((q) =>
    topicLower.some(
      (t) =>
        q.question.toLowerCase().includes(t) ||
        q.explanation.toLowerCase().includes(t),
    ),
  );
  const rest = pool.filter((q) => !relevant.includes(q));

  const selected: QuizQuestion[] = [];
  for (const q of [...relevant, ...rest]) {
    if (selected.length >= body.count) break;
    selected.push(q);
  }

  const response: AssessmentGenResponse = {
    questions: selected,
  };

  return NextResponse.json(response);
}

/**
 * Generate additional questions based on topic keywords.
 * These are deterministic filler questions for the demo.
 */
function generateExtra(topics: string[]): QuizQuestion[] {
  const extras: QuizQuestion[] = [];

  const templates: {
    q: (t: string) => string;
    opts: string[];
    correct: number;
    exp: (t: string) => string;
  }[] = [
    {
      q: (t) => `Which Azure service is most commonly associated with ${t}?`,
      opts: ["Azure Functions", "Azure App Service", "Azure Cosmos DB", "Azure Key Vault"],
      correct: 1,
      exp: (t) => `Azure App Service provides a managed platform closely related to ${t} workloads.`,
    },
    {
      q: (t) => `When implementing ${t}, which practice improves resilience?`,
      opts: [
        "Retry with exponential backoff",
        "Single-region deployment",
        "Synchronous-only calls",
        "Hard-coded credentials",
      ],
      correct: 0,
      exp: (t) => `Retry with exponential backoff is a standard resilience pattern for ${t}.`,
    },
    {
      q: (t) => `What is a key benefit of managed identity when working with ${t}?`,
      opts: [
        "Faster compute",
        "No credential management",
        "Lower storage costs",
        "Automatic scaling",
      ],
      correct: 1,
      exp: (t) => `Managed identity eliminates the need to store credentials in code when accessing ${t} resources.`,
    },
  ];

  for (const topic of topics.slice(0, 3)) {
    for (const tpl of templates) {
      extras.push({
        question: tpl.q(topic),
        options: tpl.opts,
        correctIndex: tpl.correct,
        explanation: tpl.exp(topic),
      });
    }
  }

  return extras;
}
