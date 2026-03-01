"use client";

import { useState } from "react";
import Link from "next/link";
import { CertBridgeLogo } from "@/components/icons/brand";
import { Icon } from "@/components/icons";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how" },
  { label: "Pipeline", href: "#pipeline" },
] as const;

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex h-[58px] items-center px-6 sm:px-10",
        "bg-bg/80 backdrop-blur-2xl backdrop-saturate-[160%]",
        "border-b border-border/50",
      )}
    >
      {/* Brand */}
      <Link href="/" className="shrink-0">
        <CertBridgeLogo size="md" />
      </Link>

      {/* Desktop links */}
      <div className="ml-8 hidden items-center gap-0.5 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={cn(
              "border-b-2 border-transparent px-3 py-1.5",
              "font-mono text-[10px] uppercase tracking-[0.07em] text-muted",
              "transition-colors duration-200",
              "hover:text-glow",
            )}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2.5">
        {/* Target badge */}
        <span className="hidden font-mono text-[9px] tracking-[0.05em] text-muted border border-border/80 px-2.5 py-1 rounded-sm sm:inline-flex">
          TARGET: <span className="ml-1 text-glow">AZ-204</span>
        </span>

        {/* Avatar */}
        <div
          className="hidden h-7 w-7 items-center justify-center rounded-full font-mono text-[10px] text-bg sm:flex"
          style={{
            background:
              "linear-gradient(135deg, var(--theme-primary), var(--theme-secondary))",
            boxShadow: "0 0 10px rgba(27, 153, 139, 0.4)",
          }}
        >
          JS
        </div>

        <ThemeToggle />

        {/* Launch app CTA */}
        <Link href="/assessment">
          <Button size="sm" className="hidden sm:inline-flex">
            Launch App ›
          </Button>
        </Link>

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
            "absolute left-0 top-[58px] w-full",
            "flex flex-col gap-1 p-4",
            "bg-bg/95 backdrop-blur-2xl",
            "border-b border-border/50",
            "md:hidden",
          )}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.07em] text-muted transition-colors hover:text-glow"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-2 border-t border-border/40 pt-3">
            <Link href="/assessment" onClick={() => setMobileOpen(false)}>
              <Button size="sm" className="w-full">
                Launch App ›
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
