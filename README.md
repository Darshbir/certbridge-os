# CertBridge OS

An AI-powered certification study planner featuring a multi-agent pipeline that profiles your skills, recommends learning paths, builds a personalized study plan, and tests your knowledge — all through a polished glass-morphism interface.

Built for the Microsoft Imagine Cup / Azure AI hackathon.

## Architecture

```
Landing → Assessment Wizard → Learning Paths → Study Plan → Quiz → Dashboard
            ↓                                                       ↑
      SkillProfilerAgent                                    OrchestratorAgent
      EligibilityAgent                                      (trace replay)
      ContentCuratorAgent
      StudyPlanAgent
      AssessmentAgent
      FeedbackAgent
```

**Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, Zustand  
**Backend**: Next.js API routes with mock MCP servers (Microsoft Learn, Exam Catalog, Calendar)  
**Agents**: 6 specialized agents orchestrated through a pipeline with full trace logging

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Golden Path

Append `?demo=true` to any app route (e.g. `http://localhost:3000/assessment?demo=true`) to auto-fill the assessment wizard with AZ-204 defaults and skip straight to the generation step.

Manual path:

1. **/** — Landing page. Click "Begin Assessment".
2. **/assessment** — Select AZ-204, Intermediate, pick 2-3 weak domains, set hours.
3. Click "Generate Learning Path" → watch agent processing steps.
4. **/paths** — Review recommended Microsoft Learn modules. Toggle selections.
5. **/plan** — View personalized week-by-week study plan. Expand weeks.
6. **/quiz** — Take practice quiz. Review answers with explanations.
7. **/dashboard** — See pipeline status, domain readiness, activity log, and orchestration replay.

## Scripts

| Command | Description |
|---------|-------------|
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
