import { NextResponse } from "next/server";
import { delay, randInt } from "@/lib/api-helpers";
import type { TraceResponse } from "@/types/api";
import type { OrchestrationLogEntry } from "@/types";

/**
 * Returns a demo orchestration trace showing the full pipeline replay.
 * GET /api/orchestrator/trace
 *
 * The frontend calls this for the "Replay Orchestration" feature.
 * In production, traces would be persisted per session.
 */
export async function GET() {
  await delay(randInt(100, 250));

  const now = Date.now();
  const ts = (offsetMs: number) =>
    new Date(now - offsetMs).toISOString();

  const entries: OrchestrationLogEntry[] = [
    {
      timestamp: ts(30_000),
      agent: "Profiler",
      message: "Received assessment form — building learner profile.",
      status: "info",
    },
    {
      timestamp: ts(28_000),
      agent: "Profiler",
      message: "Profile generated: AZ-204, 8 weeks, 10-15 hrs/wk.",
      status: "success",
    },
    {
      timestamp: ts(26_000),
      agent: "Eligibility",
      message: "Checking prerequisites for AZ-204…",
      status: "info",
    },
    {
      timestamp: ts(24_500),
      agent: "Eligibility",
      message: "AZ-900 satisfied. Eligible to proceed.",
      status: "success",
    },
    {
      timestamp: ts(23_000),
      agent: "Learn Path RAG",
      message: "Querying MCP:Learn — scanning 24 modules.",
      status: "info",
    },
    {
      timestamp: ts(21_000),
      agent: "Learn Path RAG",
      message: "Ranked 4 learning paths by domain relevance.",
      status: "success",
    },
    {
      timestamp: ts(19_000),
      agent: "Planner",
      message: "Generating 4-week study plan (12 hrs/wk target).",
      status: "info",
    },
    {
      timestamp: ts(17_000),
      agent: "Planner",
      message: "Study plan ready — 46 total hours, 12 sessions.",
      status: "success",
    },
    {
      timestamp: ts(15_500),
      agent: "MCP:Calendar",
      message: "Booked 4 recurring study sessions.",
      status: "success",
    },
    {
      timestamp: ts(14_000),
      agent: "Assessment",
      message: "Generating 3-question diagnostic from weak domains.",
      status: "info",
    },
    {
      timestamp: ts(12_000),
      agent: "Assessment",
      message: "Questions ready — covering Compute, Storage, Security.",
      status: "success",
    },
    {
      timestamp: ts(8_000),
      agent: "Feedback",
      message: "Grading assessment results…",
      status: "info",
    },
    {
      timestamp: ts(6_000),
      agent: "Feedback",
      message: "Score: 67% — below 80% threshold. Triggering remediation loop.",
      status: "warn",
    },
    {
      timestamp: ts(4_000),
      agent: "Planner",
      message: "Revised plan generated with 2 remediation weeks.",
      status: "info",
    },
    {
      timestamp: ts(2_000),
      agent: "MCP:Notification",
      message: "Reminder scheduled for next study session.",
      status: "success",
    },
    {
      timestamp: ts(500),
      agent: "Orchestrator",
      message: "Pipeline complete — learner redirected to dashboard.",
      status: "success",
    },
  ];

  const response: TraceResponse = {
    entries,
    pipelineStep: 5,
    completedAt: new Date(now).toISOString(),
  };

  return NextResponse.json(response);
}
