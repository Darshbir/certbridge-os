import { NextResponse } from "next/server";
import { z } from "zod";
import { delay, randInt } from "@/lib/api-helpers";
import type { PlannerRequest, PlannerResponse } from "@/types/api";
import type { LearningPath, StudyWeek } from "@/types";

const pathSchema = z.object({
  title: z.string(),
  modules: z.number(),
  hours: z.number(),
  level: z.string(),
  matchScore: z.number(),
  topics: z.array(z.string()),
  icon: z.string(),
});

const schema = z.object({
  selectedPaths: z.array(pathSchema),
  hoursPerWeek: z.string().min(1),
  weeksAvailable: z.number().min(1),
});

/**
 * Planner Agent — converts selected paths + availability into a week-by-week study plan.
 * POST /api/agents/planner
 */
export async function POST(req: Request) {
  await delay(randInt(300, 500));

  let body: PlannerRequest;
  try {
    const raw = await req.json();
    body = schema.parse(raw) as unknown as PlannerRequest;
  } catch {
    return NextResponse.json(
      { error: "Invalid planner input." },
      { status: 400 },
    );
  }

  const paths = body.selectedPaths as LearningPath[];
  const hpw = parseHoursPerWeek(body.hoursPerWeek);
  const totalHours = paths.reduce((s, p) => s + p.hours, 0);
  const neededWeeks = Math.max(
    2,
    Math.min(body.weeksAvailable, Math.ceil(totalHours / hpw)),
  );

  // spread topics across weeks
  const allTopics = paths.flatMap((p) => p.topics);
  const weeks: StudyWeek[] = [];
  const topicsPerWeek = Math.ceil(allTopics.length / neededWeeks);

  for (let i = 0; i < neededWeeks; i++) {
    const weekTopics = allTopics.slice(
      i * topicsPerWeek,
      (i + 1) * topicsPerWeek,
    );
    const weekHours = Math.round(
      (totalHours / neededWeeks) * (0.9 + Math.random() * 0.2) * 10,
    ) / 10;

    weeks.push({
      title: weekTitle(i, neededWeeks),
      hours: weekHours,
      milestone: weekMilestone(i, neededWeeks),
      sessions: weekTopics.length > 0
        ? weekTopics.map((t) => `${t} Deep Dive`)
        : [`Review & Practice — Week ${i + 1}`],
    });
  }

  const totalSessions = weeks.reduce((s, w) => s + w.sessions.length, 0);

  const response: PlannerResponse = {
    weeks,
    totalHours: Math.round(totalHours * 10) / 10,
    totalSessions,
  };

  return NextResponse.json(response);
}

function parseHoursPerWeek(raw: string): number {
  // handles "10-15 hours" → 12.5, "10" → 10, "10+" → 10
  const nums = raw.match(/\d+/g);
  if (!nums || nums.length === 0) return 10;
  const parsed = nums.map(Number);
  return parsed.reduce((a, b) => a + b, 0) / parsed.length;
}

function weekTitle(index: number, total: number): string {
  if (index === 0) return "Foundations Sprint";
  if (index === total - 1) return "Exam Prep & Review";
  if (index === 1) return "Core Concepts Deep Dive";
  if (index === 2) return "Patterns & Architecture";
  return `Advanced Topics — Week ${index + 1}`;
}

function weekMilestone(index: number, total: number): string {
  if (index === 0) return "Core concepts solid";
  if (index === total - 1) return "Exam ready — target 85%+";
  if (index === 1) return "Build first integration";
  if (index === 2) return "Architecture fluency";
  return `Week ${index + 1} complete`;
}
