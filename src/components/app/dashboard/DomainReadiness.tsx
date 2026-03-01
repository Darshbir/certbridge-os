"use client";

import { GlassCard, ProgressBar } from "@/components/ui";

const DOMAINS = [
  { name: "Azure Functions", value: 82, color: "#1B998B" },
  { name: "Cosmos DB", value: 74, color: "#3AA6B9" },
  { name: "App Service", value: 91, color: "#5CD2E6" },
  { name: "Security & Auth", value: 58, color: "#E63946" },
  { name: "Storage", value: 85, color: "#1B998B" },
  { name: "Messaging", value: 63, color: "#F4A261" },
] as const;

export function DomainReadiness() {
  return (
    <GlassCard className="px-5 py-5">
      <p className="mb-4 font-mono text-[9px] uppercase tracking-widest text-muted">
        Domain Readiness
      </p>
      <div className="space-y-3.5">
        {DOMAINS.map((d) => (
          <div key={d.name}>
            <div className="mb-1.5 flex justify-between">
              <span className="font-mono text-[11px] text-muted">{d.name}</span>
              <span className="font-mono text-[11px]" style={{ color: d.color }}>
                {d.value}%
              </span>
            </div>
            <ProgressBar value={d.value} color={d.color} />
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
