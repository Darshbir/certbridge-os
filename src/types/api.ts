import type {
  LearnerProfile,
  LearningPath,
  StudyWeek,
  QuizQuestion,
  OrchestrationLogEntry,
} from "@/types";

/* ── Agent: Profiler ──────────────────────────────────── */

export interface ProfilerRequest {
  targetCert: string;
  level: string;
  weakDomains: string[];
  hoursPerWeek: string;
  examDate?: string;
}

export interface ProfilerResponse {
  profile: LearnerProfile;
  timestamp: string;
}

/* ── Agent: Eligibility ───────────────────────────────── */

export interface EligibilityRequest {
  certId: string;
  currentCerts: string[];
}

export interface EligibilityResponse {
  eligible: boolean;
  prereqs: string[];
  recommendations: string[];
}

/* ── Agent: Learn Path RAG ────────────────────────────── */

export interface LearnPathRequest {
  certId: string;
  weakDomains: string[];
  level: string;
}

export interface LearnPathResponse {
  paths: (LearningPath & { rationale: string })[];
  mcpSource: string;
  modulesSearched: number;
}

/* ── Agent: Planner ───────────────────────────────────── */

export interface PlannerRequest {
  selectedPaths: LearningPath[];
  hoursPerWeek: string;
  weeksAvailable: number;
}

export interface PlannerResponse {
  weeks: StudyWeek[];
  totalHours: number;
  totalSessions: number;
}

/* ── Agent: Assessment ────────────────────────────────── */

export interface AssessmentGenRequest {
  topics: string[];
  count: number;
  level: string;
}

export interface AssessmentGenResponse {
  questions: QuizQuestion[];
}

/* ── Agent: Feedback ──────────────────────────────────── */

export interface FeedbackRequest {
  score: number;
  totalQuestions: number;
  answers: Record<number, number>;
  topics: string[];
}

export interface FeedbackResponse {
  revisedPlan: StudyWeek[];
  remediationTopics: string[];
  shouldLoop: boolean;
  analysis: string;
}

/* ── MCP: Learn ───────────────────────────────────────── */

export interface LearnModule {
  id: string;
  title: string;
  url: string;
  excerpt: string;
  topics: string[];
  estimatedHours: number;
  level: string;
  certRelevance: string[];
}

/* ── MCP: Calendar ────────────────────────────────────── */

export interface CalendarBookRequest {
  title: string;
  date: string;
  recurring?: boolean;
}

export interface CalendarBookResponse {
  confirmed: boolean;
  eventId: string;
  message: string;
}

/* ── MCP: Notification ────────────────────────────────── */

export interface NotificationRequest {
  recipient: string;
  subject: string;
  body: string;
  scheduledAt: string;
}

export interface NotificationResponse {
  sent: boolean;
  messageId: string;
}

/* ── Orchestrator Trace ───────────────────────────────── */

export interface TraceResponse {
  entries: OrchestrationLogEntry[];
  pipelineStep: number;
  completedAt?: string;
}
