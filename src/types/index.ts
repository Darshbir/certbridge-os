import type { IconName } from "@/components/icons";

/* ── Learner / Assessment ─────────────────────────────── */

export interface LearnerProfile {
  learnerId: string;
  targetCert: string;
  weeksAvailable: number;
  hoursPerWeek: string;
  strengths: string[];
  weaknesses: string[];
  preferredModalities: string[];
}

export interface AssessmentForm {
  cert: string;
  level: string;
  domains: string[];
  hours: string;
  examDate: string;
}

/* ── Certifications ───────────────────────────────────── */

export interface CertMeta {
  id: string;
  name: string;
  level: "fundamentals" | "associate" | "expert";
  prerequisites: string[];
}

/* ── Learning Paths ───────────────────────────────────── */

export interface LearningPath {
  title: string;
  modules: number;
  hours: number;
  level: string;
  matchScore: number;
  topics: string[];
  icon: IconName;
}

/* ── Study Plan ───────────────────────────────────────── */

export interface StudySession {
  title: string;
  dayRange: string;
}

export interface StudyWeek {
  title: string;
  hours: number;
  milestone: string;
  sessions: string[];
}

/* ── Quiz ─────────────────────────────────────────────── */

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizState {
  currentQ: number;
  answers: Record<number, number>;
  submitted: boolean;
  done: boolean;
}

/* ── Agents ───────────────────────────────────────────── */

export type AgentStatus = "done" | "running" | "waiting";

export interface AgentDef {
  id: string;
  name: string;
  icon: IconName;
  color: string;
  description: string;
  status: AgentStatus;
}

/* ── Orchestration ────────────────────────────────────── */

export interface OrchestrationLogEntry {
  timestamp: string;
  agent: string;
  message: string;
  status: "info" | "success" | "warn" | "error";
}

/* ── Results ──────────────────────────────────────────── */

export interface AssessmentResult {
  score: number;
  perTopicScores: Record<string, number>;
  gaps: string[];
}
