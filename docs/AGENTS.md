# CertBridge OS - Agent Architecture

## Overview

CertBridge OS implements a **multi-agent reasoning system** built on **Microsoft Foundry Agent Service** to assist students in preparing for Microsoft certification exams. The system orchestrates 6 specialized agents that collaborate through a sequential workflow with decision points and feedback loops.

---

## Agent Roles & Responsibilities

### 1. SkillProfilerAgent 🧠

**Purpose**: Converts raw user input into a structured learner profile

**Reasoning Strategy**: **Data Normalization & Inference**
- Analyzes target certification requirements
- Maps user experience level to appropriate learning modalities
- Calculates realistic study timelines based on available hours and exam date
- Infers strengths by inverting stated weaknesses against certification domain map

**Input**:
```json
{
  "targetCert": "AZ-104",
  "level": "intermediate",
  "weakDomains": ["Azure Networking", "Security & Identity"],
  "hoursPerWeek": "10",
  "examDate": "2026-05-01"
}
```

**Output**:
```json
{
  "learnerId": "lrn-abc123",
  "targetCert": "AZ-104",
  "weeksAvailable": 8,
  "hoursPerWeek": "10",
  "strengths": ["Azure Compute", "Azure Storage", "Monitoring"],
  "weaknesses": ["Azure Networking", "Security & Identity"],
  "preferredModalities": ["documentation", "hands-on-labs", "practice-exams"]
}
```

**Decision Logic**:
- Beginner → Video tutorials + guided labs
- Intermediate → Documentation + hands-on labs + practice exams
- Advanced → Deep-dive docs + architecture case studies
- Minimum 2 weeks enforced regardless of exam date

**Temperature**: 0.3 (low variability for consistent profiling)

---

### 2. EligibilityAgent ✅

**Purpose**: Verifies certification prerequisites via Microsoft Learn MCP server

**Reasoning Strategy**: **Rule-Based Validation with External Knowledge**
- Queries MCP:Learn for official prerequisite chains
- Performs set-based comparison (required ∩ user's certs)
- Returns clear guidance on missing prerequisites

**Input**:
```json
{
  "certId": "AZ-305",
  "currentCerts": ["AZ-104"]
}
```

**Output**:
```json
{
  "eligible": true,
  "prereqs": ["AZ-104"],
  "missing": [],
  "recommendations": []
}
```

**MCP Integration**: 
- Tool: `check_prerequisites`
- Server: `microsoft-learn`
- Fallback: Returns eligible=true if MCP unavailable

**Temperature**: 0.1 (strict, deterministic checking)

---

### 3. LearnPathRAGAgent 🔍

**Purpose**: Curates learning paths from Microsoft Learn using retrieval-augmented generation

**Reasoning Strategy**: **Semantic Search + Ranking**
- Queries Microsoft Learn MCP for modules matching certification domains
- Ranks results by:
  1. Official certification path membership
  2. Topic relevance to user's weak domains
  3. Difficulty level match
  4. Content freshness (<12 months old)
- Generates rationale explaining why each path was selected

**Input**:
```json
{
  "certId": "AZ-104",
  "weakDomains": ["Azure Networking"],
  "level": "intermediate"
}
```

**Output**:
```json
{
  "paths": [
    {
      "id": "learn-az104-networking",
      "title": "Configure and manage virtual networks for Azure administrators",
      "url": "https://learn.microsoft.com/en-us/training/paths/...",
      "topics": ["VNet", "NSG", "Azure Firewall", "VPN Gateway"],
      "estimatedHours": 8,
      "level": "intermediate",
      "rationale": "Official AZ-104 learning path, covers NSG and routing which align with networking weak domain"
    }
  ],
  "modulesSearched": 47
}
```

**MCP Integration**:
- Tool: `search_learn_modules`
- Server: `microsoft-learn`
- Query strategy: `{certId} {weakDomain}` for each domain, then deduplication

**Temperature**: 0.4 (balanced creativity for rationale generation)

---

### 4. StudyPlanAgent 📅

**Purpose**: Generates realistic, week-by-week study plans with calendar integration

**Reasoning Strategy**: **Resource Allocation + Temporal Planning**
- Distributes learning path hours across available weeks
- Applies **spacing effect**: interleaves topics rather than blocking
- Front-loads weak domains for maximum retention
- Reserves 20% buffer time for hands-on practice
- Final week dedicated to practice exams and review

**Input**:
```json
{
  "selectedPaths": [...],
  "hoursPerWeek": "10",
  "weeksAvailable": 8,
  "weakDomains": ["Azure Networking"]
}
```

**Output**:
```json
{
  "weeks": [
    {
      "week": 1,
      "theme": "Azure Networking Fundamentals",
      "modules": ["Configure VNets", "Network Security Groups"],
      "hours": 10,
      "milestones": ["Complete VNet lab", "NSG practice quiz"],
      "resources": ["https://learn.microsoft.com/...", "..."]
    }
  ],
  "totalHours": 80
}
```

**MCP Integration**:
- Tool: `book_calendar_events`
- Server: `calendar`
- Creates recurring study sessions based on weekly schedule

**Temperature**: 0.5 (creative milestone suggestions, structured planning)

---

### 5. AssessmentAgent 📝

**Purpose**: Generates diagnostic practice questions matching certification exam format

**Reasoning Strategy**: **Question Generation with Cognitive Alignment**
- Generates scenario-based questions (not simple recall)
- Creates 4-choice multiple choice (1 correct, 3 plausible distractors)
- Writes detailed explanations for both correct and incorrect answers
- Aligns to Bloom's taxonomy levels: Remember, Understand, Apply, Analyze

**Input**:
```json
{
  "topics": ["Azure Virtual Networks", "Network Security Groups"],
  "count": 5,
  "level": "intermediate"
}
```

**Output**:
```json
{
  "questions": [
    {
      "id": "q1",
      "topic": "Azure Virtual Networks",
      "question": "You are designing a hub-spoke network topology in Azure. The hub VNet contains shared services (DNS, firewalls). You need to allow spoke VNets to communicate with each other through the hub. What should you configure?",
      "choices": [
        {"id": "a", "text": "VNet peering with Allow Gateway Transit on hub, Use Remote Gateways on spokes"},
        {"id": "b", "text": "Enable Azure Firewall in the hub VNet only"},
        {"id": "c", "text": "VNet peering with Allow Forwarded Traffic on both hub and spokes"},
        {"id": "d", "text": "Create a VPN Gateway in each spoke VNet"}
      ],
      "correctAnswer": "c",
      "explanation": "Option C is correct. To enable spoke-to-spoke communication through a hub, you must configure VNet peering with 'Allow Forwarded Traffic' enabled on both the hub and spoke sides. Option A is for on-premises connectivity, not spoke-to-spoke. Option B provides filtering but not routing. Option D is inefficient and costly.",
      "difficulty": "medium",
      "examObjective": "Design and implement network solutions (AZ-104)"
    }
  ]
}
```

**Quality Criteria**:
- Questions test understanding, not memorization
- Distractors are conceptually close (plausible misconceptions)
- Scenario-based with realistic context
- Explanation teaches the concept

**Temperature**: 0.6 (creative question generation with variety)

---

### 6. FeedbackAgent 🔄

**Purpose**: Analyzes assessment results and refines study plan if needed

**Reasoning Strategy**: **Performance Analysis + Adaptive Planning**
- Calculates domain-level accuracy scores
- Identifies systematic knowledge gaps vs. test-taking errors
- Applies decision thresholds:
  - ≥80%: Ready for certification exam ✅
  - 60-79%: Focused review + reassessment ⚠️
  - <60%: Study plan revision required ❌

**Input**:
```json
{
  "quizResults": [
    {"questionId": "q1", "userAnswer": "a", "correct": false, "topic": "Azure Networking"},
    {"questionId": "q2", "userAnswer": "b", "correct": true, "topic": "Security"}
  ],
  "currentPlan": [...],
  "profile": {...}
}
```

**Output**:
```json
{
  "overallScore": 0.73,
  "domainScores": {
    "Azure Networking": 0.40,
    "Security & Identity": 0.80,
    "Compute": 0.90
  },
  "gapAnalysis": "Networking concepts need reinforcement, particularly VNet peering and routing. Security knowledge is strong. Compute mastery evident.",
  "recommendations": [
    "Add 4 hours on VNet peering and routing",
    "Complete 2 hands-on labs for network security groups",
    "Review Azure Load Balancer documentation"
  ],
  "revisedPlan": [...], // Updated week array with additional networking focus
  "readyForExam": false
}
```

**Decision Point**: If readyForExam=false, system loops back to Planner to generate revised schedule

**Temperature**: 0.4 (balanced between analytical and encouraging tone)

---

## Agent Orchestration Flow

```mermaid
graph TD
    A[User Input] --> B[SkillProfilerAgent]
    B --> C[EligibilityAgent]
    C --> D{Prerequisites Met?}
    D -->|Yes| E[LearnPathRAGAgent]
    D -->|No| F[Show Missing Prereqs]
    E --> G[StudyPlanAgent]
    G --> H[MCP: Calendar Integration]
    H --> I[AssessmentAgent]
    I --> J[User Takes Quiz]
    J --> K[FeedbackAgent]
    K --> L{Score >= 80%?}
    L -->|Yes| M[Recommend Certification Exam]
    L -->|No| N{Score < 60%?}
    N -->|Yes| G
    N -->|No| O[Focused Review]
```

---

## Reasoning Patterns Applied

### 1. **Planner-Executor Pattern**
- **Planner**: LearnPathRAGAgent + StudyPlanAgent
- **Executor**: AssessmentAgent generates and runs diagnostic

### 2. **Critic/Verifier Pattern**
- **Critic**: FeedbackAgent reviews assessment performance
- **Decision**: Validates readiness or triggers remediation

### 3. **Self-Reflection & Iteration**
- FeedbackAgent identifies low-confidence domains
- Triggers plan revision and reassessment loop
- System adapts based on performance data

### 4. **Role-Based Specialization**
- Each agent has a single, well-defined responsibility
- No overlap in decision-making authority
- Clear handoffs between agents

---

## MCP Tool Integrations

| Agent | MCP Server | Tool | Purpose |
|-------|-----------|------|---------|
| EligibilityAgent | microsoft-learn | `check_prerequisites` | Verify certification prerequisites |
| LearnPathRAGAgent | microsoft-learn | `search_learn_modules` | Retrieve learning paths |
| StudyPlanAgent | calendar | `book_calendar_events` | Schedule study sessions |
| StudyPlanAgent | notification | `send_email` | Study reminders |

---

## Telemetry & Monitoring

All agent executions are tracked with:
- **Execution time**: Per-agent latency
- **Decision points**: Reasoning traces at critical junctions
- **MCP calls**: Success/failure rates
- **Quality metrics**: Path relevance, question quality scores
- **User outcomes**: Quiz scores, completion rates

See [`src/lib/telemetry.ts`](src/lib/telemetry.ts) for implementation details.

---

## Responsible AI Considerations

1. **Transparency**: All agent reasoning is logged and visible in UI trace
2. **Human-in-the-Loop**: User confirms readiness before taking assessment
3. **Fallback Handling**: Graceful degradation if MCP servers unavailable
4. **Content Safety**: Only official Microsoft Learn content recommended
5. **Bias Mitigation**: No demographic data collected; evaluation based solely on knowledge domains

---

## Development & Testing

### Initialize Agents in Foundry

```bash
cd certbridge-os
pnpm install
cp .env.example .env
# Add your AZURE_AI_PROJECT_CONNECTION_STRING

# Initialize agents (one-time setup)
node scripts/init-agents.js
```

### Test Individual Agents

```typescript
import { runAgent } from "@/agents/foundry-orchestrator";

const result = await runAgent(
  "SkillProfilerAgent",
  "Build a profile for AZ-104",
  { targetCert: "AZ-104", level: "intermediate", ... },
  trace,
);
```

### Run Full Pipeline

```bash
pnpm dev
# Navigate to http://localhost:3000
# Complete assessment form
# Watch orchestration in real-time
```

---

## Future Enhancements

- [ ] **Parallel Agent Execution**: Run non-dependent agents concurrently
- [ ] **Dynamic Agent Selection**: Use meta-agent to choose specialist agents
- [ ] **Evaluation with LLM-as-Judge**: Use GPT-4 to score output quality
- [ ] **Persistent Agent Memory**: Store learner history across sessions
- [ ] **Multi-modal Inputs**: Support image-based questions for Azure diagrams
