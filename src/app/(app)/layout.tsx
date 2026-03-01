"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { CertBridgeLogo } from "@/components/icons/brand";
import { Icon } from "@/components/icons";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { PipelineStrip } from "@/components/layout/PipelineStrip";
import { DemoModeGuard } from "@/components/app/DemoModeGuard";
import { cn } from "@/lib/cn";

const APP_LINKS = [
  { label: "Assess", href: "/assessment", icon: "clipboard-list" },
  { label: "Paths", href: "/paths", icon: "map" },
  { label: "Plan", href: "/plan", icon: "calendar" },
  { label: "Test", href: "/quiz", icon: "file-edit" },
  { label: "Dashboard", href: "/dashboard", icon: "bar-chart" },
] as const;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col">
      <DemoModeGuard />
      {/* ── Compact nav ─────────────────────────────────── */}
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex h-[52px] items-center px-4 sm:px-8",
          "bg-bg/80 backdrop-blur-2xl backdrop-saturate-[160%]",
          "border-b border-border/50",
        )}
      >
        {/* Home link */}
        <Link href="/" className="shrink-0" aria-label="Back to home">
          <CertBridgeLogo size="sm" />
        </Link>

        {/* Desktop links */}
        <div className="ml-6 hidden items-center gap-0.5 md:flex">
          {APP_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 border-b-2 px-3 py-1.5",
                  "font-mono text-[10px] uppercase tracking-[0.07em]",
                  "transition-colors duration-200",
                  active
                    ? "border-glow text-glow"
                    : "border-transparent text-muted hover:text-fg",
                )}
              >
                <Icon name={link.icon} size={13} />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right controls */}
        <div className="ml-auto flex items-center gap-2.5">
          <Link
            href="/"
            className="hidden font-mono text-[9px] uppercase tracking-wider text-muted transition-colors hover:text-fg sm:inline-flex items-center gap-1"
          >
            <Icon name="globe" size={12} />
            Home
          </Link>

          <ThemeToggle />

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center justify-center text-muted transition-colors hover:text-glow md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <Icon name={mobileOpen ? "x" : "menu"} size={20} />
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div
            className={cn(
              "absolute left-0 top-[52px] w-full",
              "flex flex-col gap-1 p-4",
              "bg-bg/95 backdrop-blur-2xl",
              "border-b border-border/50",
              "md:hidden",
            )}
          >
            {APP_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2",
                    "font-mono text-[11px] uppercase tracking-wider",
                    active
                      ? "bg-glow/10 text-glow"
                      : "text-muted hover:bg-card/40 hover:text-fg",
                  )}
                >
                  <Icon name={link.icon} size={14} />
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>

      {/* ── Pipeline strip ──────────────────────────────── */}
      <div className="mt-[52px]">
        <PipelineStrip />
      </div>

      {/* ── Content ─────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 lg:px-12">
        <AnimatePresence mode="wait">
          {children}
        </AnimatePresence>
      </main>
    </div>
  );
}
