# CertBridge OS - System Architecture

## 🏗️ Architecture Overview

CertBridge OS is a **multi-agent reasoning system** built on **Microsoft Foundry Agent Service** that orchestrates specialized AI agents to help students prepare for Microsoft certification exams. The system uses a **code-first approach** with Foundry SDK for agent management and Model Context Protocol (MCP) for external tool integrations.

---

## Tech Stack

### Core Platform
- **Microsoft Foundry Agent Service** - Agent orchestration & hosting
- **Azure AI Projects** - Cloud-based AI infrastructure
- **Model Context Protocol (MCP)** - Standardized tool/data integrations

### Frontend
- **Next.js 16** (App Router) - React framework with Server Components
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **Framer Motion** - Animations & transitions
- **Zustand** - Client-side state management

### Agent Framework
- **Azure AI Agents SDK** (`@azure/ai-projects`)
- **Azure Identity** (`@azure/identity`) - Authentication
- **MCP SDK** (`@modelcontextprotocol/sdk`) - Tool integrations

---

## System Components

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Interface                          │
│  (Next.js App Router + React Server Components)                │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API Routes (Next.js)                         │
│  /api/agents/*  |  /api/orchestrator/*  |  /api/mcp/*         │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              Foundry Orchestrator (Core Logic)                  │
│  - Sequential workflow execution                                │
│  - Decision point routing                                       │
│  - Telemetry collection                                         │
│  - Error handling & fallbacks                                   │
└────────┬──────────────────────────────────┬─────────────────────┘
         │                                  │
         ▼                                  ▼
┌──────────────────────┐         ┌──────────────────────┐
│  Azure AI Foundry    │         │   MCP Servers        │
│  Agent Service       │         │                      │
│                      │         │  - Microsoft Learn   │
│  - SkillProfiler     │         │  - Calendar          │
│  - Eligibility       │         │  - Notification      │
│  - LearnPathRAG      │         │                      │
│  - StudyPlanner      │         │                      │
│  - Assessment        │         │                      │
│  - Feedback          │         │                      │
└──────────────────────┘         └──────────────────────┘
```

---

## Data Flow

### 1. User Onboarding Flow

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant API
    participant Orchestrator
    participant SkillProfiler
    participant EligibilityAgent
    
    User->>UI: Fill assessment form
    UI->>API: POST /api/orchestrator/run
    API->>Orchestrator: runFoundryPipeline(input)
    
    Orchestrator->>SkillProfiler: Build learner profile
    SkillProfiler-->>Orchestrator: LearnerProfile
    
    Orchestrator->>EligibilityAgent: Check prerequisites
    EligibilityAgent->>MCP Learn: get_cert_prerequisites
    MCP Learn-->>EligibilityAgent: Prerequisites list
    EligibilityAgent-->>Orchestrator: Eligibility result
    
    Orchestrator-->>API: Result + Trace
    API-->>UI: Stream updates
    UI-->>User: Show profile & eligibility
```

### 2. Learning Path Curation Flow

```mermaid
sequenceDiagram
    participant Orchestrator
    participant LearnPathRAG
    participant MCP Learn
    participant StudyPlanner
    participant MCP Calendar
    
    Orchestrator->>LearnPathRAG: Curate learning paths
    LearnPathRAG->>MCP Learn: search_modules(weakDomains)
    MCP Learn-->>LearnPathRAG: Modules list
    LearnPathRAG->>LearnPathRAG: Rank by relevance
    LearnPathRAG-->>Orchestrator: Top 3-5 paths
    
    Orchestrator->>StudyPlanner: Generate study plan
    StudyPlanner->>StudyPlanner: Distribute hours/weeks
    StudyPlanner->>MCP Calendar: book_calendar_events
    MCP Calendar-->>StudyPlanner: Confirmation
    StudyPlanner-->>Orchestrator: Weekly plan
```

### 3. Assessment & Feedback Loop

```mermaid
sequenceDiagram
    participant User
    participant AssessmentAgent
    participant FeedbackAgent
    participant StudyPlanner
    
    User->>AssessmentAgent: Request quiz
    AssessmentAgent-->>User: 5 questions
    User->>User: Complete quiz
    User->>FeedbackAgent: Submit answers
    
    FeedbackAgent->>FeedbackAgent: Analyze performance
    FeedbackAgent->>FeedbackAgent: Calculate domain scores
    
    alt Score >= 80%
        FeedbackAgent-->>User: Ready for exam ✅
    else Score 60-79%
        FeedbackAgent-->>User: Review recommendations
    else Score < 60%
        FeedbackAgent->>StudyPlanner: Revise study plan
        StudyPlanner-->>FeedbackAgent: Updated plan
        FeedbackAgent-->>User: New plan + reassessment
    end
```

---

## Key Files & Directories

```
certbridge-os/
├── src/
│   ├── agents/
│   │   ├── orchestrator.ts           # Original mock orchestrator
│   │   └── foundry-orchestrator.ts   # Foundry-powered orchestrator ⭐
│   │
│   ├── lib/
│   │   ├── azure-config.ts           # Azure AI client initialization ⭐
│   │   ├── foundry-agents.ts         # Agent definitions for Foundry ⭐
│   │   ├── mcp-clients.ts            # MCP protocol implementations ⭐
│   │   ├── telemetry.ts              # Telemetry & evaluation system ⭐
│   │   ├── api-client.ts             # Frontend API client
│   │   └── store.ts                  # Zustand state management
│   │
│   ├── app/
│   │   ├── api/
│   │   │   ├── agents/               # Agent API routes
│   │   │   ├── orchestrator/         # Orchestration endpoints
│   │   │   └── mcp/                  # MCP proxy endpoints
│   │   │
│   │   ├── (app)/                    # App pages
│   │   │   ├── dashboard/
│   │   │   ├── assessment/
│   │   │   ├── paths/
│   │   │   ├── plan/
│   │   │   └── quiz/
│   │   │
│   │   └── page.tsx                  # Landing page
│   │
│   ├── components/
│   │   ├── app/                      # Feature components
│   │   ├── landing/                  # Marketing components
│   │   ├── layout/                   # Layout components
│   │   └── ui/                       # Reusable UI primitives
│   │
│   ├── data/
│   │   ├── agents.ts                 # Agent metadata for UI
│   │   ├── certs.ts                  # Certification data
│   │   └── domains.ts                # Domain/topic mappings
│   │
│   └── types/
│       ├── index.ts                  # Core types
│       └── api.ts                    # API request/response types
│
├── docs/
│   ├── AGENTS.md                     # Agent architecture guide ⭐
│   └── ARCHITECTURE.md               # This file ⭐
│
├── .env.example                      # Environment variable template ⭐
└── README.md                         # Project readme ⭐

⭐ = New/updated for Microsoft Foundry integration
```

---

## Configuration

### Environment Variables

Create `.env` in the project root:

```bash
# Azure AI Foundry
AZURE_AI_PROJECT_CONNECTION_STRING=your-connection-string
AZURE_OPENAI_MODEL_DEPLOYMENT=gpt-4o

# Optional: MCP Server URLs (if self-hosted)
# MCP_LEARN_SERVER_URL=http://localhost:3001
# MCP_CALENDAR_SERVER_URL=http://localhost:3002

# Feature Flags
NODE_ENV=development
ENABLE_TELEMETRY=true
ENABLE_EVALUATIONS=false
```

### Azure AI Foundry Setup

1. **Create Azure Subscription**: https://azure.microsoft.com/free
2. **Create AI Project**: https://ai.azure.com
3. **Deploy Model**: Deploy `gpt-4o` or `gpt-4-turbo` in your project
4. **Get Connection String**: Project Settings → Project properties
5. **Copy to `.env`**

---

## Deployment Modes

### 1. Development Mode (Local)

```bash
# Uses mock implementations if Azure credentials not provided
pnpm dev

# Agents run in "simulation mode" - returns synthetic data
# Perfect for UI development & testing workflows
```

### 2. Azure Foundry Mode (Production)

```bash
# Requires valid Azure credentials in .env
pnpm build
pnpm start

# Agents execute via Azure AI Foundry Agent Service
# Real MCP integrations with Microsoft Learn, Calendar, Notifications
```

### 3. Hybrid Mode

```bash
# Azure agents enabled, MCP mocked
AZURE_AI_PROJECT_CONNECTION_STRING=...
# (no MCP_*_SERVER_URL variables)

# Useful for testing agent logic without external dependencies
```

---

## Reasoning Patterns

### 1. Planner-Executor
- **Planner**: LearnPathRAGAgent selects learning paths
- **Executor**: StudyPlanAgent distributes hours across weeks
- **Benefit**: Separation of concerns, easier to optimize each

### 2. Critic/Verifier
- **Critic**: FeedbackAgent reviews quiz performance
- **Decision**: Validates readiness or triggers plan revision
- **Benefit**: Quality control, adaptive learning

### 3. Self-Reflection & Iteration
- FeedbackAgent identifies low-confidence areas
- Triggers loop back to StudyPlanAgent for remediation
- System improves through repeated assessment cycles

### 4. Role-Based Specialization
- Each agent has single responsibility
- No overlapping decision authority
- Clear input/output contracts

---

## Telemetry & Observability

### What We Track

1. **Agent Performance**
   - Execution time per agent
   - Success/failure rates
   - Token usage & costs

2. **Decision Points**
   - Reasoning traces at critical junctions
   - Chosen paths & alternatives considered
   - Confidence scores

3. **MCP Integrations**
   - Call counts per server
   - Latency metrics
   - Failure patterns

4. **User Outcomes**
   - Quiz score distribution
   - Pipeline completion rates
   - Time-to-certification

### Monitoring Dashboard

In production, telemetry is sent to:
- **Azure Application Insights** - Logs & traces
- **Foundry Control Plane** - Agent execution graphs
- **Custom Dashboard** - Business metrics

See [`src/lib/telemetry.ts`](../../src/lib/telemetry.ts) for implementation.

---

## Security & Compliance

### Authentication
- Uses **Azure Managed Identity** in production
- Falls back to `DefaultAzureCredential` for local development
- No API keys stored in code

### Data Privacy
- No PII collected (learner profiles are synthetic IDs)
- Assessment data not logged to external systems
- All telemetry anonymized

### Content Safety
- Only official Microsoft Learn content recommended
- No user-generated content in learning paths
- Quiz questions validated for accuracy

### Responsible AI
- ✅ Transparent reasoning (all agent decisions logged)
- ✅ Human-in-the-loop (user confirms readiness for exam)
- ✅ Fallback handling (graceful degradation if services unavailable)
- ✅ Bias mitigation (evaluation based on knowledge, not demographics)

---

## Performance Characteristics

### Latency Targets
- **Profiler**: <1s (simple data transformation)
- **Eligibility**: <2s (MCP lookup)
- **LearnPathRAG**: <5s (MCP search + ranking)
- **StudyPlanner**: <3s (planning + calendar booking)
- **Assessment**: <8s (question generation)
- **Feedback**: <2s (score calculation)

**Total Pipeline**: ~20-25 seconds for full orchestration

### Scaling Considerations
- Agents run independently (no shared state)
- Can parallelize non-dependent agents (future optimization)
- MCP calls are cacheable (24hr TTL)
- Stateless design enables horizontal scaling

---

## Testing Strategy

### Unit Tests
```bash
pnpm test
```
- Agent input validation
- Orchestrator decision logic
- Telemetry calculations

### Integration Tests
```bash
pnpm test:integration
```
- End-to-end pipeline execution
- MCP server interactions
- Azure Foundry agent creation

### UI Tests
```bash
pnpm test:e2e
```
- User flows (onboarding → quiz → results)
- Real-time trace display
- Error handling & retries

---

## Known Limitations

1. **Sequential Execution**: Agents run one-at-a-time (could parallelize some)
2. **MCP Mock Implementations**: Calendar/Notification servers are placeholders
3. **No Persistent Storage**: User profiles reset on page refresh
4. **Single User**: No multi-tenancy support yet
5. **English Only**: No i18n for non-English learners

---

## Future Roadmap

### Phase 2: Enhanced Reasoning
- [ ] Parallel agent execution (LearnPathRAG + Eligibility concurrently)
- [ ] Meta-agent for dynamic agent selection
- [ ] Chain-of-thought prompting for complex decisions

### Phase 3: Advanced Features
- [ ] Persistent user accounts & progress tracking
- [ ] Multi-modal questions (Azure architecture diagrams)
- [ ] Real-time study session tracking
- [ ] Gamification (badges, leaderboards)

### Phase 4: Evaluation & Optimization
- [ ] LLM-as-Judge for output quality scoring
- [ ] A/B testing different agent instructions
- [ ] Automated evaluation pipeline
- [ ] Foundry Evaluations integration

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.

## License

MIT License - see [LICENSE](../LICENSE) for details.
