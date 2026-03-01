import Link from "next/link";
import { CertBridgeLogo } from "@/components/icons/brand";
import { cn } from "@/lib/cn";

const FOOTER_LINKS = [
  { label: "Assessment", href: "/assessment" },
  { label: "Paths", href: "/paths" },
  { label: "Study Plan", href: "/plan" },
  { label: "Dashboard", href: "/dashboard" },
] as const;

const CREDITS = [
  "Microsoft Foundry SDK",
  "Next.js",
  "Framer Motion",
  "MCP Integration",
];

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-bg/80 px-6 py-12 sm:px-12">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6">
        {/* Brand */}
        <div>
          <CertBridgeLogo size="sm" />
        </div>

        {/* Links */}
        <nav className="flex gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[10px] uppercase tracking-[0.07em] text-muted transition-colors hover:text-glow"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right — hackathon badge + credits */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-muted">
            <span className="inline-block h-[5px] w-[5px] rounded-full bg-primary animate-pulse-dot" />
            Built for Agents League Hackathon · Microsoft Foundry Track
          </div>
          <div className="flex flex-wrap justify-end gap-2.5">
            {CREDITS.map((credit) => (
              <span
                key={credit}
                className="rounded-[1px] border border-border/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.06em] text-muted"
              >
                {credit}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
