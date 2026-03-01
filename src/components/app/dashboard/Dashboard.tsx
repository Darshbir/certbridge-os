"use client";

import { Badge } from "@/components/ui";
import { ActivityLog } from "./ActivityLog";
import { DomainReadiness } from "./DomainReadiness";
import { PipelineStatus } from "./PipelineStatus";
import { CertRecommendation } from "./CertRecommendation";
import { OrchestrationReplay } from "../OrchestrationReplay";

export function Dashboard() {
  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            System Dashboard
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-fg">
            Agent <span className="text-glow">Activity Overview</span>
          </h2>
        </div>
        <Badge variant="teal" pulse>
          OrchestratorAgent · Running
        </Badge>
      </div>

      <ActivityLog />

      <div className="mt-3.5 grid gap-3.5 lg:grid-cols-2">
        <DomainReadiness />
        <PipelineStatus />
      </div>

      <div className="mt-3.5">
        <CertRecommendation />
      </div>

      <div className="mt-3.5">
        <OrchestrationReplay />
      </div>
    </div>
  );
}
