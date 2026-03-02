/**
 * Microsoft Foundry Agent Orchestrator
 * 
 * This orchestrator uses Azure AI Foundry Agent Service to coordinate
 * multiple reasoning agents in a sequential workflow with decision points.
 * 
 * Architecture:
 * 1. Profiler → Eligibility check → [if eligible] → Learning Path RAG
 * 2. Study Planner (with calendar integration) → Assessment Generator
 * 3. Feedback Analyzer → [if score < 80%] → Loop back to Planner
 */

import { getAzureClient, azureConfig } from "@/lib/azure-config";
import { FOUNDRY_AGENTS } from "@/lib/foundry-agents";
import type { OrchestrationLogEntry, LearnerProfile, LearningPath, StudyWeek, QuizQuestion } from "@/types";

export interface FoundryOrchestratorResult {
  profile: LearnerProfile | null;
  eligible: boolean;
  paths: (LearningPath & { rationale: string })[];
  weeks: StudyWeek[];
  questions: QuizQuestion[];
  trace: OrchestrationLogEntry[];
  telemetry?: FoundryTelemetry;
}

export interface FoundryTelemetry {
  totalTokens: number;
  totalCost: number;
  agentExecutionTimes: Record<string, number>;
  mcpCalls: number;
}

type TraceCallback = (entry: OrchestrationLogEntry) => void;

/**
 * Logging utility for orchestration trace
 */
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
 * Execute a Foundry agent with input and return parsed response
 */
async function runAgent<T>(
  agentName: string,
  prompt: string,
  context: Record<string, unknown>,
  trace: OrchestrationLogEntry[],
  onTrace?: TraceCallback,
): Promise<T> {
  const client = getAzureClient();
  
  // Mock mode fallback - use original API routes
  if (!client || azureConfig.isMockMode) {
    log(trace, agentName, "⚠️ Running in mock mode", "warn", onTrace);
    throw new Error("Agent execution requires Azure AI Foundry credentials. Using mock API routes.");
  }

  // TODO: Implement real Azure Foundry agent execution
  // When Azure client is properly configured, this function will:
  // 1. Create a thread
  // 2. Send the prompt + context as a message
  // 3. Create and run the agent
  // 4. Poll for completion
  // 5. Extract and parse the response
  
  log(trace, agentName, "⚠️ Real Azure agent execution not yet implemented", "warn", onTrace);
  
  // For now, throw error to fall back to original mock API routes
  throw new Error("Foundry agent execution not yet configured");
}

/**
 * Main Foundry-powered orchestration pipeline
 */
export async function runFoundryPipeline(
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
): Promise<FoundryOrchestratorResult> {
  const trace: OrchestrationLogEntry[] = [];
  const { onTrace, onStep } = opts ?? {};

  const result: FoundryOrchestratorResult = {
    profile: null,
    eligible: false,
    paths: [],
    weeks: [],
    questions: [],
    trace,
    telemetry: {
      totalTokens: 0,
      totalCost: 0,
      agentExecutionTimes: {},
      mcpCalls: 0,
    },
  };

  log(trace, "Orchestrator", "🚀 Starting Foundry pipeline", "info", onTrace);

  /* ── STEP 1: SKILL PROFILER ────────────────────────── */
  onStep?.(0);
  log(trace, "SkillProfilerAgent", "Building learner profile…", "info", onTrace);

  try {
    result.profile = await runAgent<LearnerProfile>(
      "SkillProfilerAgent",
      "Build a learner profile from the provided assessment data.",
      {
        targetCert: input.cert,
        level: input.level,
        weakDomains: input.weakDomains,
        hoursPerWeek: input.hoursPerWeek,
        examDate: input.examDate,
      },
      trace,
      onTrace,
    );
    
    log(
      trace,
      "SkillProfilerAgent",
      `Profile created: ${result.profile.targetCert}, ${result.profile.weeksAvailable} weeks available`,
      "success",
      onTrace,
    );
  } catch (err) {
    log(trace, "SkillProfilerAgent", `Failed: ${String(err)}`, "error", onTrace);
    return result;
  }

  /* ── STEP 2: ELIGIBILITY CHECK ─────────────────────── */
  onStep?.(1);
  log(trace, "EligibilityAgent", "Checking certification prerequisites…", "info", onTrace);

  try {
    const eligResult = await runAgent<{ eligible: boolean; prereqs: string[]; missing: string[] }>(
      "EligibilityAgent",
      "Check if the user meets prerequisites for this certification.",
      {
        certId: input.cert,
        currentCerts: input.currentCerts ?? [],
      },
      trace,
      onTrace,
    );

    result.eligible = eligResult.eligible;
    
    if (eligResult.eligible) {
      log(trace, "EligibilityAgent", "✅ All prerequisites met", "success", onTrace);
    } else {
      log(
        trace,
        "EligibilityAgent",
        `⚠️ Missing prerequisites: ${eligResult.missing.join(", ")}`,
        "warn",
        onTrace,
      );
      // In production, you might halt here or offer a remediation path
    }
  } catch (err) {
    log(trace, "EligibilityAgent", `Failed: ${String(err)}`, "error", onTrace);
  }

  /* ── STEP 3: LEARNING PATH CURATION ────────────────── */
  onStep?.(2);
  log(trace, "LearnPathRAGAgent", "Querying Microsoft Learn for curated paths…", "info", onTrace);

  try {
    interface PathResult {
      paths: (LearningPath & { rationale: string })[];
      modulesSearched: number;
    }
    
    const pathResult = await runAgent<PathResult>(
      "LearnPathRAGAgent",
      "Search and curate learning paths from Microsoft Learn that match the user's needs.",
      {
        certId: input.cert,
        weakDomains: input.weakDomains,
        level: input.level,
      },
      trace,
      onTrace,
    );

    result.paths = pathResult.paths;
    result.telemetry!.mcpCalls += 1; // MCP:Learn query
    
    log(
      trace,
      "LearnPathRAGAgent",
      `Found ${pathResult.paths.length} paths (searched ${pathResult.modulesSearched} modules)`,
      "success",
      onTrace,
    );
  } catch (err) {
    log(trace, "LearnPathRAGAgent", `Failed: ${String(err)}`, "error", onTrace);
  }

  /* ── STEP 4: STUDY PLAN GENERATION ─────────────────── */
  onStep?.(3);
  log(trace, "StudyPlanAgent", "Generating week-by-week study plan…", "info", onTrace);

  try {
    interface PlanResult {
      weeks: StudyWeek[];
      totalHours: number;
    }
    
    const planResult = await runAgent<PlanResult>(
      "StudyPlanAgent",
      "Create a detailed study plan with weekly breakdown and calendar integration.",
      {
        selectedPaths: result.paths,
        hoursPerWeek: input.hoursPerWeek,
        weeksAvailable: result.profile?.weeksAvailable ?? 8,
        weakDomains: input.weakDomains,
      },
      trace,
      onTrace,
    );

    result.weeks = planResult.weeks;
    result.telemetry!.mcpCalls += 1; // MCP:Calendar booking
    
    log(
      trace,
      "StudyPlanAgent",
      `Plan ready: ${planResult.totalHours}hrs across ${planResult.weeks.length} weeks`,
      "success",
      onTrace,
    );
  } catch (err) {
    log(trace, "StudyPlanAgent", `Failed: ${String(err)}`, "error", onTrace);
  }

  /* ── STEP 5: ASSESSMENT GENERATION ─────────────────── */
  onStep?.(4);
  log(trace, "AssessmentAgent", "Generating diagnostic assessment…", "info", onTrace);

  try {
    interface AssessmentResult {
      questions: QuizQuestion[];
    }
    
    const topics = result.paths.flatMap((p) => p.topics).slice(0, 5);
    
    const assessResult = await runAgent<AssessmentResult>(
      "AssessmentAgent",
      "Generate practice questions for the diagnostic assessment.",
      {
        topics: topics.length > 0 ? topics : input.weakDomains,
        count: 5,
        level: input.level,
      },
      trace,
      onTrace,
    );

    result.questions = assessResult.questions;
    
    log(trace, "AssessmentAgent", `${assessResult.questions.length} questions generated`, "success", onTrace);
  } catch (err) {
    log(trace, "AssessmentAgent", `Failed: ${String(err)}`, "error", onTrace);
  }

  /* ── COMPLETION ────────────────────────────────────── */
  onStep?.(5);
  log(trace, "Orchestrator", "✅ Foundry pipeline complete", "success", onTrace);

  return result;
}

/**
 * Feedback loop: Analyze quiz results and refine plan if needed
 */
export async function runFeedbackLoop(
  quizResults: {
    questionId: string;
    userAnswer: string;
    correct: boolean;
    topic: string;
  }[],
  currentPlan: StudyWeek[],
  profile: LearnerProfile,
  onTrace?: TraceCallback,
): Promise<{
  overallScore: number;
  domainScores: Record<string, number>;
  recommendations: string[];
  revisedPlan?: StudyWeek[];
  readyForExam: boolean;
}> {
  const trace: OrchestrationLogEntry[] = [];
  
  log(trace, "FeedbackAgent", "Analyzing quiz results…", "info", onTrace);

  try {
    const feedbackResult = await runAgent<{
      overallScore: number;
      domainScores: Record<string, number>;
      gapAnalysis: string;
      recommendations: string[];
      revisedPlan?: StudyWeek[];
    }>(
      "FeedbackAgent",
      "Analyze the learner's quiz performance and provide recommendations.",
      {
        quizResults,
        currentPlan,
        profile,
      },
      trace,
      onTrace,
    );

    const readyForExam = feedbackResult.overallScore >= 0.80;
    
    log(
      trace,
      "FeedbackAgent",
      readyForExam
        ? "🎉 Ready for certification exam!"
        : `📚 Recommendation: continue studying (score: ${Math.round(feedbackResult.overallScore * 100)}%)`,
      readyForExam ? "success" : "warn",
      onTrace,
    );

    return {
      ...feedbackResult,
      readyForExam,
    };
    
  } catch (err) {
    log(trace, "FeedbackAgent", `Failed: ${String(err)}`, "error", onTrace);
    throw err;
  }
}
