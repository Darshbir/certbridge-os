"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui";
import { AgentFlowCard } from "./AgentFlowCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ------------------------------------------------------------------ */
/*  tsParticles — lazy-loaded so SSR doesn't choke                    */
/* ------------------------------------------------------------------ */
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

const PARTICLE_OPTIONS: ISourceOptions = {
  fullScreen: false,
  fpsLimit: 60,
  particles: {
    number: { value: 65, density: { enable: true } },
    color: { value: ["#1B998B", "#5CD2E6", "#3AA6B9"] },
    links: {
      enable: true,
      color: "#1B998B",
      opacity: 0.12,
      distance: 180,
      width: 0.8,
      triangles: { enable: true, opacity: 0.018 },
    },
    move: {
      enable: true,
      speed: 0.4,
      outModes: { default: "bounce" },
      straight: false,
    },
    opacity: { value: { min: 0.06, max: 0.3 } },
    size: { value: { min: 1, max: 2.8 } },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "grab" },
    },
    modes: {
      grab: { distance: 160, links: { opacity: 0.35 } },
    },
  },
  detectRetina: true,
};

/* ------------------------------------------------------------------ */
/*  Staggered entrance variants                                       */
/* ------------------------------------------------------------------ */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const slideIn = {
  hidden: { opacity: 0, x: 30 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const, delay: 0.5 },
  },
};

/* ------------------------------------------------------------------ */
/*  Tags                                                              */
/* ------------------------------------------------------------------ */
const HERO_TAGS = [
  "Adaptive Study Plans",
  "Dynamic Feedback",
  "Multi-Agent Reasoning",
  "MCP Connected",
];

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [particlesReady, setParticlesReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setParticlesReady(true));
  }, [prefersReducedMotion]);

  const particlesLoaded = useCallback(async () => {}, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-[58px]"
    >
      {/* ── Particle background ───────────────────────────── */}
      <div className="hero-particles absolute inset-0 z-0">
        {particlesReady && (
          <Particles
            id="hero-particles"
            options={PARTICLE_OPTIONS}
            particlesLoaded={particlesLoaded}
            className="absolute inset-0"
          />
        )}
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-bg pointer-events-none z-[1]" />
        {/* Left fade */}
        <div className="absolute inset-y-0 left-0 w-[35%] bg-gradient-to-r from-bg/95 to-transparent pointer-events-none z-[1]" />
      </div>

      {/* ── Scan line ─────────────────────────────────────── */}
      <div
        className="hero-scan absolute inset-x-0 top-[-4px] z-[2] h-[2px] opacity-50 pointer-events-none animate-scan-y"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(92,210,230,0.25) 50%, transparent 100%)",
        }}
      />

      {/* ── Ambient orb ───────────────────────────────────── */}
      <div
        className="hero-orb absolute left-[-120px] top-1/2 z-[3] h-[600px] w-[600px] -translate-y-1/2 rounded-full pointer-events-none blur-[2px] animate-orb-pulse"
        style={{
          background:
            "radial-gradient(circle at center, rgba(27,153,139,0.24) 0%, rgba(58,166,185,0.12) 30%, rgba(92,210,230,0.05) 55%, transparent 72%)",
        }}
      >
        {/* Inner bright spot */}
        <div
          className="absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(92,210,230,0.18), transparent 70%)",
            animation: "orb-pulse 4s ease-in-out infinite reverse",
          }}
        />
      </div>

      {/* ── Content grid ──────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-16 sm:px-12 lg:grid lg:grid-cols-[1fr_480px] lg:gap-16 lg:py-20">
        {/* LEFT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-[5]"
        >
          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            className="mb-5 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-glow"
          >
            <span className="block h-px w-7 bg-glow" />
            Multi-Agent AI System · Microsoft Foundry SDK
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="mb-4 font-display text-[clamp(40px,5.5vw,66px)] font-black leading-[0.98] tracking-tight"
          >
            <span className="block text-text">CertBridge</span>
            <span
              className="block text-glow"
              style={{ textShadow: "0 0 40px rgba(92,210,230,0.35)" }}
            >
              OS
            </span>
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            variants={fadeUp}
            className="mb-2.5 font-display text-[15px] font-semibold tracking-wide text-muted"
          >
            AI-Driven Certification Preparation Platform
          </motion.p>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mb-9 max-w-[440px] text-[15px] font-light leading-[1.68] text-muted"
          >
            Custom study paths tailored to your skills and goals, powered by
            intelligent multi-agent orchestration and Microsoft Learn MCP
            integration.
          </motion.p>

          {/* Tags */}
          <motion.div
            variants={fadeUp}
            className="mb-8 flex flex-wrap gap-2"
          >
            {HERO_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-[1px] border border-border/70 bg-bg/50 px-2.5 py-1 font-mono text-[9px] tracking-[0.07em] text-muted"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
            <Button size="md" asChild>
              <a href="/assessment">Start Your Journey ›</a>
            </Button>
            <Button variant="ghost" size="md" asChild>
              <a href="/dashboard">View Dashboard</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* RIGHT — agent flow card */}
        <motion.div
          variants={slideIn}
          initial="hidden"
          animate="show"
          className="relative z-[5] mt-10 lg:mt-0"
        >
          <AgentFlowCard />
        </motion.div>
      </div>
    </section>
  );
}
