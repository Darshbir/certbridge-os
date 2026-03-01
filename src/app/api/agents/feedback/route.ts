import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt } from "@/lib/api-helpers";
import type { FeedbackRequest, FeedbackResponse } from "@/types/api";
import type { StudyWeek } from "@/types";

const schema = z.object({
  score: z.number().min(0).max(100),
  totalQuestions: z.number().min(1),
  answers: z.record(z.string(), z.number()),
  topics: z.array(z.string()),
});

const PASS_THRESHOLD = 80;

/**
 * Feedback Agent — analyzes quiz results and decides whether to loop.
 * POST /api/agents/feedback
 */
export async function POST(req: Request) {
  await delay(randInt(300, 500));

  let body: FeedbackRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as unknown as FeedbackRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid feedback input." },
      { status: 400 },
    );
  }

  const pct = Math.round((body.score / body.totalQuestions) * 100);
  const shouldLoop = pct < PASS_THRESHOLD;

  // figure out which topics need remediation (simple heuristic)
  const remediationTopics = shouldLoop
    ? body.topics.filter(() => Math.random() > 0.4) // simulate identifying ~60% as weak
    : [];

  // build a remediation plan if looping
  const revisedPlan: StudyWeek[] = shouldLoop
    ? buildRemediationWeeks(remediationTopics)
    : [];

  const analysis = shouldLoop
    ? `Score: ${pct}% (below ${PASS_THRESHOLD}% threshold). ` +
      `Identified ${remediationTopics.length} topic${remediationTopics.length !== 1 ? "s" : ""} for review. ` +
      `A focused remediation plan has been generated.`
    : `Score: ${pct}% — above the ${PASS_THRESHOLD}% threshold. ` +
      `Learner demonstrates strong readiness. Recommend scheduling the exam.`;

  const response: FeedbackResponse = {
    revisedPlan,
    remediationTopics,
    shouldLoop,
    analysis,
  };

  return NextResponse.json(response);
}

function buildRemediationWeeks(topics: string[]): StudyWeek[] {
  if (topics.length === 0) return [];

  const weeks: StudyWeek[] = [
    {
      title: "Remediation — Targeted Review",
      hours: 8,
      milestone: "Close knowledge gaps",
      sessions: topics.slice(0, 3).map((t) => `${t} — Focused Review`),
    },
  ];

  if (topics.length > 3) {
    weeks.push({
      title: "Remediation — Practice & Reinforce",
      hours: 6,
      milestone: "Retake assessment with confidence",
      sessions: [
        ...topics.slice(3).map((t) => `${t} — Hands-On Lab`),
        "Practice Exam Simulation",
      ],
    });
  } else {
    weeks[0]!.sessions.push("Practice Exam Simulation");
  }

  return weeks;
}
