import type {
  ProfilerRequest,
  ProfilerResponse,
  EligibilityRequest,
  EligibilityResponse,
  LearnPathRequest,
  LearnPathResponse,
  PlannerRequest,
  PlannerResponse,
  AssessmentGenRequest,
  AssessmentGenResponse,
  FeedbackRequest,
  FeedbackResponse,
  CalendarBookRequest,
  CalendarBookResponse,
  NotificationRequest,
  NotificationResponse,
  TraceResponse,
  LearnModule,
} from "@/types/api";

/* ── Helpers ──────────────────────────────────────────── */

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function post<TReq, TRes>(url: string, body: TReq): Promise<TRes> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "Unknown error");
    throw new ApiError(res.status, text);
  }
  return res.json() as Promise<TRes>;
}

async function get<TRes>(url: string): Promise<TRes> {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "Unknown error");
    throw new ApiError(res.status, text);
  }
  return res.json() as Promise<TRes>;
}

/* ── Agent endpoints ──────────────────────────────────── */

export const agents = {
  profiler(data: ProfilerRequest) {
    return post<ProfilerRequest, ProfilerResponse>(
      "/api/agents/profiler",
      data,
    );
  },

  eligibility(data: EligibilityRequest) {
    return post<EligibilityRequest, EligibilityResponse>(
      "/api/agents/eligibility",
      data,
    );
  },

  learnpath(data: LearnPathRequest) {
    return post<LearnPathRequest, LearnPathResponse>(
      "/api/agents/learnpath",
      data,
    );
  },

  planner(data: PlannerRequest) {
    return post<PlannerRequest, PlannerResponse>(
      "/api/agents/planner",
      data,
    );
  },

  assessment(data: AssessmentGenRequest) {
    return post<AssessmentGenRequest, AssessmentGenResponse>(
      "/api/agents/assessment",
      data,
    );
  },

  feedback(data: FeedbackRequest) {
    return post<FeedbackRequest, FeedbackResponse>(
      "/api/agents/feedback",
      data,
    );
  },
} as const;

/* ── MCP endpoints ────────────────────────────────────── */

export const mcp = {
  searchModules(params: { topic?: string; level?: string; certId?: string }) {
    const qs = new URLSearchParams();
    if (params.topic) qs.set("topic", params.topic);
    if (params.level) qs.set("level", params.level);
    if (params.certId) qs.set("cert_id", params.certId);
    return get<{ modules: LearnModule[]; total: number; source: string }>(
      `/api/mcp/learn?${qs.toString()}`,
    );
  },

  bookCalendar(data: CalendarBookRequest) {
    return post<CalendarBookRequest, CalendarBookResponse>(
      "/api/mcp/calendar",
      data,
    );
  },

  sendNotification(data: NotificationRequest) {
    return post<NotificationRequest, NotificationResponse>(
      "/api/mcp/notification",
      data,
    );
  },
} as const;

/* ── Orchestrator ─────────────────────────────────────── */

export const orchestrator = {
  trace() {
    return get<TraceResponse>("/api/orchestrator/trace");
  },
} as const;

/* ── Unified export ───────────────────────────────────── */

export const api = { agents, mcp, orchestrator } as const;
