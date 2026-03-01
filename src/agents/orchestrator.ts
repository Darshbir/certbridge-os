import { api } from "@/lib/api-client";
import type { OrchestrationLogEntry } from "@/types";
import type { LearningPath, StudyWeek, QuizQuestion } from "@/types";

export interface OrchestratorResult {
  profile: Awaited<ReturnType<typeof api.agents.profiler>>["profile"] | null;
  eligible: boolean;
  paths: (LearningPath & { rationale: string })[];
  weeks: StudyWeek[];
  questions: QuizQuestion[];
  trace: OrchestrationLogEntry[];
}

type TraceCallback = (entry: OrchestrationLogEntry) => void;

function log(
  trace: OrchestrationLogEntry[],
  agent: string,
  message: string,
  status: OrchestrationLogEntry["status"],
  onTrace?: TraceCallback,
) {
  const entry: OrchestrationLogEntry = {
    timestamp: new Date().toISOString(),
    agent,
    message,
    status,
  };
  trace.push(entry);
  onTrace?.(entry);
}

/**
 * Runs the full CertBridge pipeline: profile → eligibility → paths → plan → assessment.
 *
 * Each step calls the corresponding API route. The orchestrator collects a
 * trace log and calls `onTrace` after every step so the UI can stream updates.
 *
 * `onStep` fires whenever the pipeline advances, useful for updating the
 * PipelineStrip in the store.
 */
export async function runPipeline(
  input: {
    cert: string;
    level: string;
    weakDomains: string[];
    hoursPerWeek: string;
    examDate?: string;
    currentCerts?: string[];
  },
  opts?: {
    onTrace?: TraceCallback;
    onStep?: (step: number) => void;
  },
): Promise<OrchestratorResult> {
  const trace: OrchestrationLogEntry[] = [];
  const { onTrace, onStep } = opts ?? {};

  const result: OrchestratorResult = {
    profile: null,
    eligible: false,
    paths: [],
    weeks: [],
    questions: [],
    trace,
  };

  /* ── Step 0: Profiler ────────────────────────────────── */
  onStep?.(0);
  log(trace, "Profiler", "Building learner profile…", "info", onTrace);

  try {
    const profilerRes = await api.agents.profiler({
      targetCert: input.cert,
      level: input.level,
      weakDomains: input.weakDomains,
      hoursPerWeek: input.hoursPerWeek,
      examDate: input.examDate,
    });
    result.profile = profilerRes.profile;
    log(trace, "Profiler", `Profile ready — ${profilerRes.profile.targetCert}, ${profilerRes.profile.weeksAvailable} weeks.`, "success", onTrace);
  } catch (err) {
    log(trace, "Profiler", `Failed: ${errorMsg(err)}`, "error", onTrace);
    return result;
  }

  /* ── Step 1: Eligibility ─────────────────────────────── */
  onStep?.(1);
  log(trace, "Eligibility", `Checking prerequisites for ${input.cert}…`, "info", onTrace);

  try {
    const eligRes = await api.agents.eligibility({
      certId: input.cert,
      currentCerts: input.currentCerts ?? [],
    });
    result.eligible = eligRes.eligible;
    if (eligRes.eligible) {
      log(trace, "Eligibility", "All prerequisites met.", "success", onTrace);
    } else {
      log(trace, "Eligibility", `Missing: ${eligRes.prereqs.join(", ")}`, "warn", onTrace);
    }
  } catch (err) {
    log(trace, "Eligibility", `Failed: ${errorMsg(err)}`, "error", onTrace);
  }

  /* ── Step 2: Learn Path RAG ──────────────────────────── */
  onStep?.(2);
  log(trace, "Learn Path RAG", "Searching curated modules via MCP:Learn…", "info", onTrace);

  try {
    const pathRes = await api.agents.learnpath({
      certId: input.cert,
      weakDomains: input.weakDomains,
      level: input.level,
    });
    result.paths = pathRes.paths;
    log(trace, "Learn Path RAG", `Found ${pathRes.paths.length} paths (searched ${pathRes.modulesSearched} modules).`, "success", onTrace);
  } catch (err) {
    log(trace, "Learn Path RAG", `Failed: ${errorMsg(err)}`, "error", onTrace);
  }

  /* ── Step 3: Planner ─────────────────────────────────── */
  onStep?.(3);
  log(trace, "Planner", "Generating week-by-week study plan…", "info", onTrace);

  try {
    const planRes = await api.agents.planner({
      selectedPaths: result.paths,
      hoursPerWeek: input.hoursPerWeek,
      weeksAvailable: result.profile?.weeksAvailable ?? 8,
    });
    result.weeks = planRes.weeks;
    log(trace, "Planner", `Plan ready — ${planRes.totalHours} hrs across ${planRes.weeks.length} weeks.`, "success", onTrace);
  } catch (err) {
    log(trace, "Planner", `Failed: ${errorMsg(err)}`, "error", onTrace);
  }

  // Book calendar entries via MCP
  try {
    await api.mcp.bookCalendar({
      title: `Study: ${input.cert}`,
      date: new Date().toISOString().slice(0, 10),
      recurring: true,
    });
    log(trace, "MCP:Calendar", "Recurring study sessions booked.", "success", onTrace);
  } catch {
    log(trace, "MCP:Calendar", "Calendar booking skipped.", "warn", onTrace);
  }

  /* ── Step 4: Assessment ──────────────────────────────── */
  onStep?.(4);
  log(trace, "Assessment", "Generating diagnostic assessment…", "info", onTrace);

  try {
    const topics = result.paths.flatMap((p) => p.topics).slice(0, 5);
    const assessRes = await api.agents.assessment({
      topics: topics.length > 0 ? topics : input.weakDomains,
      count: 3,
      level: input.level,
    });
    result.questions = assessRes.questions;
    log(trace, "Assessment", `${assessRes.questions.length} questions ready.`, "success", onTrace);
  } catch (err) {
    log(trace, "Assessment", `Failed: ${errorMsg(err)}`, "error", onTrace);
  }

  /* ── Done ────────────────────────────────────────────── */
  onStep?.(5);
  log(trace, "Orchestrator", "Pipeline complete.", "success", onTrace);

  // fire notification via MCP (non-blocking)
  api.mcp
    .sendNotification({
      recipient: result.profile?.learnerId ?? "learner",
      subject: `CertBridge: ${input.cert} study plan ready`,
      body: "Your personalized study plan and diagnostic assessment are ready.",
      scheduledAt: new Date().toISOString(),
    })
    .catch(() => {});

  result.trace = trace;
  return result;
}

function errorMsg(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}
