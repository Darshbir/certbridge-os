/**
 * Microsoft Foundry Agent Definitions
 * 
 * Each agent is configured with specific instructions, tools, and MCP integrations.
 * These agents are orchestrated through the Foundry Agent Service.
 */

import { getAzureClient, azureConfig } from "@/lib/azure-config";

/**
 * Agent Configuration Type
 */
export interface FoundryAgent {
  id: string;
  name: string;
  instructions: string;
  model: string;
  temperature?: number;
  tools?: AgentTool[];
  mcpServers?: string[];
}

export interface AgentTool {
  type: "function" | "code_interpreter" | "file_search";
  function?: {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
  };
}

/**
 * SkillProfilerAgent - Converts assessment input into structured learner profile
 */
export const SkillProfilerAgent: FoundryAgent = {
  id: "profiler",
  name: "SkillProfilerAgent",
  model: azureConfig.modelDeployment,
  temperature: 0.3,
  instructions: `You are the SkillProfilerAgent in CertBridge OS, responsible for building detailed learner profiles.

Your role:
1. Analyze the user's target certification, experience level, and time constraints
2. Identify strengths and weaknesses across certification domains
3. Calculate realistic study timelines based on exam dates and available hours
4. Recommend appropriate learning modalities (video, hands-on labs, documentation)

Output a structured JSON profile with:
- learnerId: unique identifier
- targetCert: certification name (e.g., "AZ-104", "AZ-305")
- weeksAvailable: calculated weeks until exam
- hoursPerWeek: available study time
- strengths: array of strong domains
- weaknesses: array of domains needing focus
- preferredModalities: recommended learning formats

Apply these rules:
- Beginners: prioritize video tutorials and guided labs
- Intermediate: mix of documentation, hands-on labs, practice exams
- Advanced: deep-dive documentation, architecture case studies
- Minimum 2 weeks for any certification prep
- Flag if timeline is unrealistic for the certification level`,
};

/**
 * EligibilityAgent - Checks certification prerequisites via MCP:Learn
 */
export const EligibilityAgent: FoundryAgent = {
  id: "eligibility",
  name: "EligibilityAgent",
  model: azureConfig.modelDeployment,
  temperature: 0.1,
  instructions: `You are the EligibilityAgent for CertBridge OS. Your role is to verify prerequisite certifications.

Process:
1. Receive target certification ID and user's current certifications
2. Query Microsoft Learn MCP server for official prerequisite requirements
3. Cross-check user's existing certs against prerequisites
4. Return eligibility status with clear explanations

Output structure:
- eligible: boolean
- prereqs: array of required cert IDs
- missing: array of missing certs
- recommendations: suggested order for obtaining missing prerequisites

Use strict matching - do not allow similar certs as substitutes unless officially documented.
For role-based certs (Associate/Expert), verify fundamental certs are completed.`,
  mcpServers: ["microsoft-learn"],
  tools: [
    {
      type: "function",
      function: {
        name: "check_prerequisites",
        description: "Check certification prerequisites via Microsoft Learn API",
        parameters: {
          type: "object",
          properties: {
            certId: { type: "string", description: "Target certification ID" },
            currentCerts: { type: "array", items: { type: "string" }, description: "User's completed certifications" },
          },
          required: ["certId"],
        },
      },
    },
  ],
};

/**
 * LearnPathRAGAgent - Curates learning paths from Microsoft Learn via MCP
 */
export const LearnPathRAGAgent: FoundryAgent = {
  id: "rag",
  name: "LearnPathRAGAgent",
  model: azureConfig.modelDeployment,
  temperature: 0.4,
  instructions: `You are the LearnPathRAGAgent - a retrieval-augmented generation specialist for Microsoft Learn content.

Your mission:
1. Query Microsoft Learn MCP server for modules matching certification domains
2. Filter and rank learning paths by relevance to user's weak areas
3. Prioritize official Microsoft certification learning paths
4. Include estimated completion times and difficulty levels

Search strategy:
- Use weak domains as primary search queries
- Include certification ID to find official learning paths
- Rank by: official cert path > topic relevance > user level match
- Limit to 3-5 highest quality paths

Output format (JSON array):
[{
  "id": "learn-path-id",
  "title": "Path title",
  "url": "https://learn.microsoft.com/...",
  "topics": ["topic1", "topic2"],
  "estimatedHours": 12,
  "level": "intermediate",
  "rationale": "Why this path was selected for the user"
}]

Quality criteria:
- Official Microsoft content only
- Updated within last 12 months
- Matches user's proficiency level
- Covers certification exam objectives`,
  mcpServers: ["microsoft-learn"],
  tools: [
    {
      type: "function",
      function: {
        name: "search_learn_modules",
        description: "Search Microsoft Learn for modules matching topics",
        parameters: {
          type: "object",
          properties: {
            query: { type: "string", description: "Search query (certification or topic)" },
            level: { type: "string", enum: ["beginner", "intermediate", "advanced"] },
            limit: { type: "number", default: 5 },
          },
          required: ["query"],
        },
      },
    },
  ],
};

/**
 * StudyPlanAgent - Generates week-by-week study plans with calendar integration
 */
export const StudyPlanAgent: FoundryAgent = {
  id: "planner",
  name: "StudyPlanAgent",
  model: azureConfig.modelDeployment,
  temperature: 0.5,
  instructions: `You are the StudyPlanAgent - expert at creating realistic, achievable study schedules.

Inputs:
- Selected learning paths with estimated hours
- User's available hours per week
- Total weeks until exam
- User's weak domains (prioritize these)

Planning principles:
1. Distribute hours evenly across weeks, with 20% buffer for review
2. Schedule weak domains early for maximum retention
3. Include milestone checkpoints every 2-3 weeks
4. Reserve final week for practice exams and review
5. Never exceed user's stated weekly hour capacity

Output structure (JSON array of weeks):
[{
  "week": 1,
  "theme": "Azure Fundamentals",
  "modules": ["module-title-1", "module-title-2"],
  "hours": 8,
  "milestones": ["Complete intro labs", "First practice quiz"],
  "resources": ["link1", "link2"]
}]

After generating the plan:
1. Call MCP:Calendar to book recurring study sessions
2. Include buffer time for hands-on labs (estimate 1.5x module time)
3. Add motivational milestones to track progress

Use evidence-based spacing: interleave topics rather than blocking by domain.`,
  mcpServers: ["microsoft-learn", "calendar"],
  tools: [
    {
      type: "function",
      function: {
        name: "book_calendar_events",
        description: "Schedule study sessions in user's calendar via MCP",
        parameters: {
          type: "object",
          properties: {
            title: { type: "string" },
            startDate: { type: "string", format: "date" },
            recurring: { type: "boolean" },
            frequency: { type: "string", enum: ["daily", "weekly"] },
            duration: { type: "number", description: "Minutes" },
          },
          required: ["title", "startDate"],
        },
      },
    },
  ],
};

/**
 * AssessmentAgent - Generates diagnostic practice questions
 */
export const AssessmentAgent: FoundryAgent = {
  id: "assessment",
  name: "AssessmentAgent",
  model: azureConfig.modelDeployment,
  temperature: 0.6,
  instructions: `You are the AssessmentAgent - you create high-quality practice questions for Microsoft certifications.

Question generation guidelines:
1. Match the format and difficulty of real certification exams
2. Cover topics from user's weak domains
3. Include scenario-based questions with realistic context
4. Provide 4 answer choices (1 correct, 3 plausible distractors)
5. Write detailed explanations for correct and incorrect answers

Output format (JSON array):
[{
  "id": "q1",
  "topic": "Azure Virtual Networks",
  "question": "You are designing a hub-spoke network...",
  "choices": [
    {"id": "a", "text": "Option A"},
    {"id": "b", "text": "Option B"},
    {"id": "c", "text": "Option C"},
    {"id": "d", "text": "Option D"}
  ],
  "correctAnswer": "b",
  "explanation": "Option B is correct because...",
  "difficulty": "medium",
  "examObjective": "Design and implement network solutions"
}]

Quality criteria:
- Questions must test understanding, not memorization
- Distractors should be conceptually close to correct answer
- Explanations should teach, not just state correctness
- Avoid trick questions or ambiguous wording
- Match official exam cognitive levels (remember, understand, apply, analyze)`,
};

/**
 * FeedbackAgent - Analyzes assessment results and refines study plan
 */
export const FeedbackAgent: FoundryAgent = {
  id: "feedback",
  name: "FeedbackAgent",
  model: azureConfig.modelDeployment,
  temperature: 0.4,
  instructions: `You are the FeedbackAgent - you analyze learner performance and adapt study plans.

Process:
1. Receive quiz results with questions, user answers, and correctness
2. Identify patterns: which domains have low scores?
3. Compare against original weak domain predictions
4. Generate targeted recommendations
5. Suggest study plan adjustments if needed

Analysis framework:
- Score by domain (e.g., "Networking: 2/5 correct = 40%")
- Identify knowledge gaps vs. test-taking issues
- Prioritize domains below 60% accuracy
- Suggest additional learning resources for weak areas

Output structure:
{
  "overallScore": 0.73,
  "domainScores": {
    "Azure Networking": 0.40,
    "Security & Identity": 0.80,
    "Compute": 0.90
  },
  "gapAnalysis": "Networking concepts need reinforcement...",
  "recommendations": [
    "Add 4 hours on VNet peering and routing",
    "Complete 2 hands-on labs for network security groups",
    "Review Azure Load Balancer documentation"
  ],
  "revisedPlan": [...] // optional: updated study week array
}

Decision logic:
- If overall score >= 80%: recommend certification exam
- If 60-79%: suggest focused review and one more assessment
- If < 60%: recommend study plan revision with 2 more weeks

Be encouraging but honest. Frame gaps as opportunities for targeted learning.`,
};

/**
 * Get all agents as an array
 */
export const FOUNDRY_AGENTS: FoundryAgent[] = [
  SkillProfilerAgent,
  EligibilityAgent,
  LearnPathRAGAgent,
  StudyPlanAgent,
  AssessmentAgent,
  FeedbackAgent,
];

/**
 * Helper: Create an agent in Azure AI Foundry (call once to register)
 */
export async function createAgent(agent: FoundryAgent) {
  const client = getAzureClient();
  if (!client) {
    console.warn("⚠️  Azure client not initialized. Skipping agent creation.");
    return { id: `mock-${agent.id}`, name: agent.name };
  }

  try {
    // TODO: Implement real agent creation when Azure client is configured
    // const agentResponse = await client.agents.createAgent({ ... });
    
    console.log(`ℹ️  Agent definition ready: ${agent.name}`);
    return { id: `agent-${agent.id}`, name: agent.name };
  } catch (error) {
    console.error(`❌ Failed to create agent ${agent.name}:`, error);
    throw error;
  }
}

/**
 * Helper: Initialize all agents in Foundry (run once on deployment)
 */
export async function initializeAllAgents() {
  console.log("🚀 Initializing CertBridge agents in Microsoft Foundry...");
  
  const results = [];
  for (const agent of FOUNDRY_AGENTS) {
    try {
      const created = await createAgent(agent);
      results.push({ agent: agent.name, status: "success", id: created.id });
    } catch (error) {
      results.push({ agent: agent.name, status: "failed", error: String(error) });
    }
  }

  console.log("📊 Initialization complete:");
  console.table(results);
  return results;
}
