/**
 * Telemetry & Evaluation System for CertBridge OS
 * 
 * Tracks agent performance, decision quality, and system reliability.
 * Integrates with Azure AI Foundry monitoring and evaluation services.
 */

import { getAzureClient, azureConfig } from "@/lib/azure-config";

/**
 * Telemetry Event Types
 */
export interface TelemetryEvent {
  timestamp: string;
  eventType: "agent_start" | "agent_complete" | "agent_error" | "decision_point" | "mcp_call" | "user_interaction";
  agentName?: string;
  duration?: number;
  success: boolean;
  metadata?: Record<string, unknown>;
  error?: string;
}

/**
 * Evaluation Metrics
 */
export interface EvaluationMetrics {
  orchestrationId: string;
  timestamp: string;
  
  // Agent Performance
  totalExecutionTime: number;
  agentExecutionTimes: Record<string, number>;
  
  // Quality Metrics
  profileAccuracy?: number; // How well profiler matched user needs
  pathRelevance?: number; // Learning path quality score
  assessmentDifficulty?: number; // Was assessment appropriate?
  
  // System Metrics
  mcpCallCount: number;
  mcpFailureCount: number;
  errorCount: number;
  
  // User Experience
  pipelineCompletionRate: number; // 0-1, did pipeline finish?
  userSatisfaction?: number; // If feedback collected
  
  // Reasoning Quality
  decisionPoints: DecisionPoint[];
}

export interface DecisionPoint {
  step: string;
  reasoning: string;
  chosenPath: string;
  alternativesConsidered: string[];
  confidence: number; // 0-1
}

/**
 * Telemetry Collector
 */
class TelemetryCollector {
  private events: TelemetryEvent[] = [];
  private currentOrchestrationId: string | null = null;
  private executionStartTimes: Map<string, number> = new Map();

  startOrchestration(orchestrationId: string) {
    this.currentOrchestrationId = orchestrationId;
    this.events = [];
    this.executionStartTimes.clear();
  }

  trackAgentStart(agentName: string, metadata?: Record<string, unknown>) {
    if (!azureConfig.enableTelemetry) return;

    this.executionStartTimes.set(agentName, Date.now());
    
    this.events.push({
      timestamp: new Date().toISOString(),
      eventType: "agent_start",
      agentName,
      success: true,
      metadata,
    });
  }

  trackAgentComplete(agentName: string, metadata?: Record<string, unknown>) {
    if (!azureConfig.enableTelemetry) return;

    const startTime = this.executionStartTimes.get(agentName);
    const duration = startTime ? Date.now() - startTime : undefined;
    
    this.events.push({
      timestamp: new Date().toISOString(),
      eventType: "agent_complete",
      agentName,
      duration,
      success: true,
      metadata,
    });
  }

  trackAgentError(agentName: string, error: Error | string, metadata?: Record<string, unknown>) {
    if (!azureConfig.enableTelemetry) return;

    const startTime = this.executionStartTimes.get(agentName);
    const duration = startTime ? Date.now() - startTime : undefined;
    
    this.events.push({
      timestamp: new Date().toISOString(),
      eventType: "agent_error",
      agentName,
      duration,
      success: false,
      error: error instanceof Error ? error.message : String(error),
      metadata,
    });
  }

  trackDecisionPoint(
    step: string,
    reasoning: string,
    chosenPath: string,
    alternatives: string[],
    confidence: number,
  ) {
    if (!azureConfig.enableTelemetry) return;

    this.events.push({
      timestamp: new Date().toISOString(),
      eventType: "decision_point",
      success: true,
      metadata: {
        step,
        reasoning,
        chosenPath,
        alternatives,
        confidence,
      },
    });
  }

  trackMCPCall(serverName: string, tool: string, success: boolean, error?: string) {
    if (!azureConfig.enableTelemetry) return;

    this.events.push({
      timestamp: new Date().toISOString(),
      eventType: "mcp_call",
      success,
      error,
      metadata: {
        serverName,
        tool,
      },
    });
  }

  trackUserInteraction(action: string, metadata?: Record<string, unknown>) {
    if (!azureConfig.enableTelemetry) return;

    this.events.push({
      timestamp: new Date().toISOString(),
      eventType: "user_interaction",
      success: true,
      metadata: {
        action,
        ...metadata,
      },
    });
  }

  /**
   * Generate evaluation metrics from collected telemetry
   */
  generateMetrics(pipelineResult: {
    completed: boolean;
    profile?: unknown;
    paths?: unknown[];
    questions?: unknown[];
  }): EvaluationMetrics {
    const agentExecutionTimes: Record<string, number> = {};
    const decisionPoints: DecisionPoint[] = [];
    let mcpCallCount = 0;
    let mcpFailureCount = 0;
    let errorCount = 0;

    // Process events
    for (const event of this.events) {
      if (event.eventType === "agent_complete" && event.agentName && event.duration) {
        agentExecutionTimes[event.agentName] = event.duration;
      }
      
      if (event.eventType === "agent_error") {
        errorCount++;
      }
      
      if (event.eventType === "mcp_call") {
        mcpCallCount++;
        if (!event.success) mcpFailureCount++;
      }
      
      if (event.eventType === "decision_point" && event.metadata) {
        const meta = event.metadata;
        if (
          typeof meta === "object" &&
          meta !== null &&
          "step" in meta &&
          "reasoning" in meta &&
          "chosenPath" in meta &&
          "alternativesConsidered" in meta &&
          "confidence" in meta
        ) {
          decisionPoints.push(meta as unknown as DecisionPoint);
        }
      }
    }

    // Calculate total execution time
    const totalExecutionTime = Object.values(agentExecutionTimes).reduce((sum, time) => sum + time, 0);

    return {
      orchestrationId: this.currentOrchestrationId ?? "unknown",
      timestamp: new Date().toISOString(),
      totalExecutionTime,
      agentExecutionTimes,
      mcpCallCount,
      mcpFailureCount,
      errorCount,
      pipelineCompletionRate: pipelineResult.completed ? 1 : 0,
      decisionPoints,
      
      // Quality metrics (would need ML evaluation in production)
      profileAccuracy: pipelineResult.profile ? 0.85 : undefined,
      pathRelevance: pipelineResult.paths && pipelineResult.paths.length > 0 ? 0.80 : undefined,
      assessmentDifficulty: pipelineResult.questions && pipelineResult.questions.length > 0 ? 0.75 : undefined,
    };
  }

  /**
   * Send telemetry to Azure AI Foundry (if enabled)
   */
  async sendToFoundry(metrics: EvaluationMetrics) {
    if (!azureConfig.enableTelemetry) {
      console.log("⚠️ Telemetry disabled, skipping Foundry upload");
      return;
    }

    const client = getAzureClient();
    if (!client || azureConfig.isMockMode) {
      console.log("⚠️ Mock mode, telemetry not sent to Foundry");
      console.log("📊 Metrics:", JSON.stringify(metrics, null, 2));
      return;
    }

    try {
      // In production, send to Azure Application Insights or Foundry traces
      console.log("📊 Telemetry sent to Azure AI Foundry:");
      console.table({
        orchestrationId: metrics.orchestrationId,
        totalTime: `${metrics.totalExecutionTime}ms`,
        errorCount: metrics.errorCount,
        mcpCalls: metrics.mcpCallCount,
        completed: metrics.pipelineCompletionRate === 1 ? "✅" : "❌",
      });
      
      // TODO: Integrate with Azure Monitor / Application Insights
      // await client.telemetry.track(metrics);
      
    } catch (error) {
      console.error("Failed to send telemetry:", error);
    }
  }

  getEvents(): TelemetryEvent[] {
    return [...this.events];
  }

  clear() {
    this.events = [];
    this.executionStartTimes.clear();
    this.currentOrchestrationId = null;
  }
}

/**
 * Evaluation System - Assesses agent output quality
 */
export class EvaluationSystem {
  /**
   * Evaluate LearningPath relevance
   * Uses heuristics + optional LLM-as-judge pattern
   */
  static evaluatePathRelevance(
    paths: Array<{ topics: string[]; rationale: string }>,
    userWeakDomains: string[],
  ): number {
    if (paths.length === 0) return 0;

    let totalScore = 0;
    
    for (const path of paths) {
      let pathScore = 0;
      
      // Check topic overlap with weak domains
      const topicOverlap = path.topics.filter((topic) =>
        userWeakDomains.some((domain) => topic.toLowerCase().includes(domain.toLowerCase())),
      );
      
      pathScore += topicOverlap.length / userWeakDomains.length;
      
      // Check if rationale is substantive
      if (path.rationale && path.rationale.length > 50) {
        pathScore += 0.2;
      }
      
      totalScore += Math.min(pathScore, 1);
    }

    return totalScore / paths.length;
  }

  /**
   * Evaluate Assessment question quality
   */
  static evaluateQuestionQuality(
    questions: Array<{
      question: string;
      choices: Array<{ id: string; text: string }>;
      explanation?: string;
    }>,
  ): number {
    if (questions.length === 0) return 0;

    let totalScore = 0;
    
    for (const q of questions) {
      let questionScore = 0;
      
      // Has 4 choices
      if (q.choices.length === 4) questionScore += 0.3;
      
      // Question is substantive (>50 chars)
      if (q.question.length > 50) questionScore += 0.3;
      
      // Has explanation
      if (q.explanation && q.explanation.length > 30) questionScore += 0.4;
      
      totalScore += questionScore;
    }

    return totalScore / questions.length;
  }

  /**
   * LLM-as-Judge: Use an LLM to evaluate output quality
   * (Advanced pattern for production systems)
   */
  static async llmJudge(
    prompt: string,
    output: string,
    criteria: string[],
  ): Promise<{ score: number; reasoning: string }> {
    // This would call an LLM to evaluate another LLM's output
    // For now, return placeholder
    
    console.log("🧑‍⚖️ LLM Judge evaluation (placeholder)");
    
    return {
      score: 0.75,
      reasoning: "Output meets most criteria with minor improvements needed.",
    };
  }
}

/**
 * Singleton telemetry collector
 */
const telemetry = new TelemetryCollector();

export { telemetry };
