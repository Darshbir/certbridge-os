"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const variants = {
  hidden: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
} as const;

const noMotion = {
  hidden: { opacity: 1, y: 0 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 1, y: 0 },
} as const;

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Wrap each page's content in this for a subtle fade-up entrance.
 * AnimatePresence lives in the (app) layout so exit animations work.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={reduced ? noMotion : variants}
      initial="hidden"
      animate="enter"
      exit="exit"
      transition={{ duration: reduced ? 0 : 0.25, ease: [0.25, 0.1, 0.25, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
