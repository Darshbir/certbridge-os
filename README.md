# CertBridge OS

> 🏆 **Microsoft Foundry Reasoning Agents Challenge**  
> An AI-powered certification study planner built on **Microsoft Azure AI Foundry Agent Service**

CertBridge OS uses a **multi-agent reasoning system** to help students prepare for Microsoft certification exams. Six specialized agents orchestrate through a sequential workflow with decision points and feedback loops, integrating with Microsoft Learn via Model Context Protocol (MCP).

## ✨ Features

- 🧠 **6 Specialized Reasoning Agents** (SkillProfiler, Eligibility, LearnPathRAG, StudyPlanner, Assessment, Feedback)
- ⚡ **Microsoft Foundry Agent Service** - Code-first orchestration with Azure AI
- 🔌 **Model Context Protocol (MCP)** - Official Microsoft Learn integration
- 📊 **Telemetry & Evaluation** - Performance tracking and quality metrics
- 🎨 **Glass-morphism UI** - Polished Next.js 16 interface with real-time agent traces
- ♻️ **Feedback Loop** - Adaptive study plans based on quiz performance

## 🏗️ Architecture

```
User Input → SkillProfilerAgent → EligibilityAgent → LearnPathRAGAgent
                                          ↓
                                    [Prerequisites?]
                                          ↓
                        StudyPlanAgent → AssessmentAgent → FeedbackAgent
                              ↓                                 ↓
                        MCP:Calendar                    [Score < 80%?]
                        MCP:Notification                       ↓
                                                        Loop to Planner
```

**Tech Stack**:
- **Microsoft Foundry**: Azure AI Agent Service, AI Projects SDK
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **Orchestration**: Code-first agent workflows with Foundry SDK
- **Integrations**: MCP (Microsoft Learn, Calendar, Notifications)
- **Monitoring**: Telemetry, evaluation metrics, trace logging

📖 **Detailed docs**: [`docs/AGENTS.md`](docs/AGENTS.md) | [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 20+** and **pnpm** (`npm install -g pnpm`)
- **Azure Subscription** (free tier available: https://azure.microsoft.com/free)
- **Azure AI Foundry Project** (create at https://ai.azure.com)

### 1. Clone & Install

```bash
git clone <repo-url>
cd certbridge-os
pnpm install
```

### 2. Configure Azure Credentials

Create `.env` file from template:

```bash
cp .env.example .env
```

Edit `.env` and add your Azure AI Project connection string:

```env
AZURE_AI_PROJECT_CONNECTION_STRING=your-connection-string-here
AZURE_OPENAI_MODEL_DEPLOYMENT=gpt-4o
```

**How to get connection string**:
1. Go to https://ai.azure.com
2. Select your project
3. Click **Project settings** (gear icon) → **Project properties**
4. Copy **"Project connection string"**

### 3. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎯 User Journey

### 1. **Landing Page** (`/`)
- Overview of agent workflow
- "Begin Assessment" CTA

### 2. **Assessment Wizard** (`/assessment`)
- Select target certification (AZ-104, AZ-204, AZ-305, etc.)
- Choose experience level (Beginner, Intermediate, Advanced)
- Identify weak domains
- Set weekly study hours and exam date
- 🤖 **Agent: SkillProfilerAgent** builds learner profile

### 3. **Learning Paths** (`/paths`)
- View curated Microsoft Learn modules
- Toggle module selections
- 🤖 **Agent: LearnPathRAGAgent** queries Microsoft Learn MCP
- 🤖 **Agent: EligibilityAgent** checks prerequisites

### 4. **Study Plan** (`/plan`)
- Week-by-week breakdown with milestones
- Estimated hours per module
- Calendar integration (auto-book study sessions)
- 🤖 **Agent: StudyPlanAgent** creates temporal plan

### 5. **Practice Quiz** (`/quiz`)
- 5 scenario-based questions matching cert exam format
- Detailed explanations for correct/incorrect answers
- 🤖 **Agent: AssessmentAgent** generates diagnostic

### 6. **Dashboard** (`/dashboard`)
- Pipeline status tracker
- Domain readiness scores
- Activity log with agent reasoning traces
- 🤖 **Agent: FeedbackAgent** analyzes performance
  - Score ≥80%: Ready for certification exam ✅
  - Score <60%: Study plan revision triggered 🔄

### 🎭 **Demo Mode**
Add `?demo=true` to any route to auto-fill with AZ-204 defaults.

---

## 📂 Project Structure

```
certbridge-os/
├── src/
│   ├── agents/
│   │   ├── foundry-orchestrator.ts   # Microsoft Foundry orchestration ⭐
│   │   └── orchestrator.ts           # Fallback mock orchestrator
│   │
│   ├── lib/
│   │   ├── azure-config.ts           # Azure AI client setup ⭐
│   │   ├── foundry-agents.ts         # Agent definitions ⭐
│   │   ├── mcp-clients.ts            # MCP protocol clients ⭐
│   │   ├── telemetry.ts              # Telemetry & evaluation ⭐
│   │   └── store.ts                  # Zustand state
│   │
│   ├── app/
│   │   ├── (app)/                    # App pages
│   │   │   ├── assessment/
│   │   │   ├── dashboard/
│   │   │   ├── paths/
│   │   │   ├── plan/
│   │   │   └── quiz/
│   │   │
│   │   └── api/                      # API routes
│   │       ├── agents/               # Agent endpoints
│   │       ├── orchestrator/         # Orchestration
│   │       └── mcp/                  # MCP proxies
│   │
│   ├── components/
│   │   ├── app/                      # Feature components
│   │   ├── landing/                  # Marketing
│   │   └── ui/                       # Primitives
│   │
│   └── data/
│       ├── agents.ts                 # Agent metadata
│       └── certs.ts                  # Cert catalog
│
├── docs/
│   ├── AGENTS.md                     # Agent architecture guide ⭐
│   └── ARCHITECTURE.md               # System design doc ⭐
│
└── .env.example                      # Environment template ⭐

⭐ = Microsoft Foundry integration
```

---

## 🧠 Reasoning Patterns

CertBridge OS implements proven agentic patterns:

### 1. **Planner-Executor**
- **Planner**: LearnPathRAGAgent selects learning resources
- **Executor**: StudyPlanAgent distributes hours across weeks

### 2. **Critic/Verifier**
- **Critic**: FeedbackAgent reviews quiz performance
- **Verifier**: Decides if learner is exam-ready or needs more prep

### 3. **Self-Reflection & Iteration**
- FeedbackAgent analyzes weak domains
- Triggers loop back to StudyPlanAgent for remediation
- System adapts based on performance data

### 4. **Role-Based Specialization**
- Each agent has a single responsibility
- Clear input/output contracts
- No overlapping decision authority

📖 Read more: [`docs/AGENTS.md`](docs/AGENTS.md)

---

## 🔌 MCP Integrations

CertBridge OS uses **Model Context Protocol** for standardized tool integrations:

| Server | Purpose | Tools |
|--------|---------|-------|
| **Microsoft Learn** | Official learning content | `search_modules`, `get_learning_path`, `get_cert_prerequisites` |
| **Calendar** | Study session scheduling | `create_event`, `list_events` |
| **Notification** | Email reminders | `send_email` |

Implementation: [`src/lib/mcp-clients.ts`](src/lib/mcp-clients.ts)

---

## 📊 Telemetry & Evaluation

All agent executions are monitored:

- ✅ **Execution Time**: Per-agent latency tracking
- ✅ **Decision Points**: Reasoning traces at critical junctions
- ✅ **MCP Call Metrics**: Success/failure rates
- ✅ **Quality Scores**: Path relevance, question quality
- ✅ **User Outcomes**: Quiz scores, completion rates

**Enable telemetry**:
```env
ENABLE_TELEMETRY=true
ENABLE_EVALUATIONS=true
```

View: Dashboard page shows activity log with agent reasoning

📖 Read more: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#telemetry--observability)

---

## 🛠️ Development

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server (localhost:3000) |
| `pnpm build` | Build for production |
| `pnpm start` | Run production build |
| `pnpm lint` | Run ESLint |
| `pnpm type-check` | TypeScript validation |
| `pnpm format` | Format code with Prettier |

### Testing

```bash
# Unit tests
pnpm test

# Integration tests (requires Azure credentials)
pnpm test:integration

# E2E tests
pnpm test:e2e
```

### Initialize Foundry Agents

One-time setup to register agents in Azure AI Foundry:

```bash
node scripts/init-agents.js
```

This creates all 6 agents in your Foundry project. Agent IDs are saved to `.foundry-agents.json`.

---

## 🔒 Security & Responsible AI

### Azure Credentials
- ✅ Use **Azure Managed Identity** in production
- ✅ Never commit `.env` files (already in `.gitignore`)
- ✅ Use **Azure Key Vault** for secrets in deployed environments

### Responsible AI Principles
- ✅ **Transparency**: All agent reasoning is logged and visible
- ✅ **Human-in-the-Loop**: User confirms exam readiness
- ✅ **Fallback Handling**: Graceful degradation if services unavailable
- ✅ **Content Safety**: Only official Microsoft Learn content
- ✅ **Bias Mitigation**: Evaluation based on knowledge, not demographics

### Data Privacy
- No PII collected (learner profiles use synthetic IDs)
- Assessment data not logged externally
- All telemetry anonymized

---

## 📈 Performance

### Latency Targets (per agent)
- SkillProfiler: <1s
- Eligibility: <2s
- LearnPathRAG: <5s
- StudyPlanner: <3s
- Assessment: <8s
- Feedback: <2s

**Total pipeline**: ~20-25 seconds

### Scaling
- Stateless agents enable horizontal scaling
- MCP results are cacheable (24hr TTL)
- Future: Parallel execution of non-dependent agents

---

## 🎓 Challenge Requirements Met

This project fully complies with the **Microsoft Foundry Reasoning Agents** challenge:

| Requirement | Implementation |
|-------------|----------------|
| ✅ Multi-agent system | 6 specialized reasoning agents |
| ✅ Microsoft Foundry integration | Code-first with Azure AI Agent Service |
| ✅ Reasoning & decision-making | Profiler → Eligibility → RAG → Planner → Assessment → Feedback with loops |
| ✅ MCP integrations | Microsoft Learn, Calendar, Notification servers |
| ✅ Demoable | Live UI + `?demo=true` mode |
| ✅ Documentation | `docs/AGENTS.md`, `docs/ARCHITECTURE.md`, this README |
| ✅ Evaluations & telemetry | `src/lib/telemetry.ts` with metrics tracking |
| ✅ Reasoning patterns | Planner-Executor, Critic/Verifier, Self-Reflection, Role Specialization |
| ✅ Responsible AI | Transparent reasoning, human oversight, fallbacks |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Microsoft Foundry** team for the Agent Service SDK
- **Microsoft Learn** team for the MCP server
- **Agents League** community for inspiration and support

---

## 📚 Additional Resources

- **Microsoft Foundry Docs**: https://learn.microsoft.com/azure/ai-foundry/
- **Agent Framework Tutorials**: https://learn.microsoft.com/agent-framework/tutorials/overview
- **Model Context Protocol**: https://modelcontextprotocol.io/
- **AI Agents for Beginners**: https://aka.ms/ai-agents-beginners

---

## 💬 Support

- **Issues**: Open a [GitHub Issue](https://github.com/YOUR-USERNAME/certbridge-os/issues)
- **Discord**: [Agents League Community](https://aka.ms/agentsleague/discord)
- **Docs**: See [`docs/`](docs/) folder for detailed guides

---

**Built with ❤️ for the Microsoft Foundry Reasoning Agents Challenge**
````
| `pnpm dev` | Start dev server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm start` | Serve production build |
| `pnpm lint` | ESLint |
| `pnpm type-check` | TypeScript strict check |
| `pnpm format` | Prettier |

## Project Structure

```
src/
├── agents/          # Pipeline orchestrator
├── app/
│   ├── (app)/       # Inner pages (assessment, paths, plan, quiz, dashboard)
│   ├── api/         # Agent + MCP mock API routes
│   ├── globals.css  # Tailwind v4 tokens, keyframes, theme overrides
│   ├── layout.tsx   # Root layout (ThemeProvider, fonts)
│   └── page.tsx     # Landing page
├── components/
│   ├── app/         # Feature components (wizard, quiz, dashboard, etc.)
│   ├── icons/       # Lucide icon wrapper + brand logos
│   ├── landing/     # Hero, Features, HowItWorks
│   ├── layout/      # ThemeToggle, PipelineStrip
│   └── ui/          # Design system primitives (Button, GlassCard, Badge, etc.)
├── data/            # Static data (certs, domains, learn modules)
├── hooks/           # useReducedMotion, useDemoMode
├── lib/             # Store, API client, helpers, theme
└── types/           # TypeScript interfaces
```

## Tech Stack

- **Next.js 16.1.6** — App Router, Turbopack, React 19
- **Tailwind CSS v4** — `@theme inline` design tokens
- **Framer Motion** — Page transitions, staggered reveals
- **Zustand** — Client state (pipeline step, form, quiz)
- **Zod 4** — API request/response validation
- **tsParticles** — Topology-style particle background
- **next-themes** — Dark/light mode with `data-theme` attribute
- **class-variance-authority** — Component variants

## Accessibility

- `prefers-reduced-motion` — Particles disabled, page transitions instant
- Keyboard navigation — All interactive elements focusable with visible focus rings
- Screen reader — `aria-live` announcements for quiz results
- Semantic HTML — Proper roles, labels, and ARIA attributes throughout
