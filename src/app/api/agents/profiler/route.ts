import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt } from "@/lib/api-helpers";
import type { ProfilerRequest, ProfilerResponse } from "@/types/api";
import type { LearnerProfile } from "@/types";

const schema = z.object({
  targetCert: z.string().min(1),
  level: z.string().min(1),
  weakDomains: z.array(z.string()),
  hoursPerWeek: z.string().min(1),
  examDate: z.string().optional(),
});

/**
 * Profiler Agent — converts raw assessment form into a structured learner profile.
 * POST /api/agents/profiler
 */
export async function POST(req: Request) {
  await delay(randInt(300, 500));

  let body: ProfilerRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as ProfilerRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid profiler input." },
      { status: 400 },
    );
  }

  const ALL_DOMAINS = [
    "Azure Compute",
    "Azure Storage",
    "Azure Networking",
    "Security & Identity",
    "Monitoring",
    "Azure DevOps",
    "Containers & Kubernetes",
    "AI/ML",
  ];

  const weakSet = new Set(body.weakDomains.map((d) => d.toLowerCase()));
  const strengths = ALL_DOMAINS.filter(
    (d) => !weakSet.has(d.toLowerCase()),
  );

  // estimate weeks from exam date or default
  let weeksAvailable = 8;
  if (body.examDate) {
    const diff = new Date(body.examDate).getTime() - Date.now();
    weeksAvailable = Math.max(2, Math.round(diff / (7 * 24 * 60 * 60 * 1000)));
  }

  const profile: LearnerProfile = {
    learnerId: `lrn-${Date.now().toString(36)}`,
    targetCert: body.targetCert,
    weeksAvailable,
    hoursPerWeek: body.hoursPerWeek,
    strengths,
    weaknesses: body.weakDomains,
    preferredModalities: levelToModalities(body.level),
  };

  const response: ProfilerResponse = {
    profile,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}

function levelToModalities(level: string): string[] {
  switch (level.toLowerCase()) {
    case "beginner":
      return ["video", "guided-labs"];
    case "intermediate":
      return ["documentation", "hands-on-labs", "practice-exams"];
    case "advanced":
      return ["architecture-reviews", "practice-exams", "peer-discussion"];
    default:
      return ["documentation", "hands-on-labs"];
  }
}
