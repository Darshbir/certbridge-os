import type { AgentDef } from "@/types";

export const AGENTS: AgentDef[] = [
  {
    id: "profiler",
    name: "SkillProfilerAgent",
    icon: "brain",
    color: "#1B998B",
    description: "Builds learner profile",
    status: "done",
  },
  {
    id: "eligibility",
    name: "EligibilityAgent",
    icon: "check-circle",
    color: "#3AA6B9",
    description: "Verifies prerequisites via MCP",
    status: "done",
  },
  {
    id: "rag",
    name: "LearnPathRAGAgent",
    icon: "search",
    color: "#C084FC",
    description: "Queries Microsoft Learn MCP",
    status: "running",
  },
  {
    id: "planner",
    name: "StudyPlanAgent",
    icon: "calendar",
    color: "#F4A261",
    description: "Builds timed plan + reminders",
    status: "waiting",
  },
  {
    id: "assessment",
    name: "AssessmentAgent",
    icon: "file-edit",
    color: "#5CD2E6",
    description: "Generates practice tests",
    status: "waiting",
  },
  {
    id: "feedback",
    name: "FeedbackAgent",
    icon: "refresh-cw",
    color: "#E63946",
    description: "Identifies gaps, rewrites plan",
    status: "waiting",
  },
];
