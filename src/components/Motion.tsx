"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** Shared spring so cards, chips and buttons all feel like one family. */
export const SPRING_POP = { type: "spring", stiffness: 420, damping: 22 } as const;
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Expanding ring behind a "Continue" target. Transform + opacity only.
 * Renders nothing when the user prefers reduced motion.
 */
export function PulseRing({
  className = "rounded-full border-2 border-accent",
  duration = 1.8,
  scale = 1.22,
}: {
  className?: string;
  duration?: number;
  /** How far the ring grows. Use ~1.08 on wide buttons. */
  scale?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      animate={{ scale: [1, scale, scale], opacity: [0.7, 0, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

/** Fade + rise on mount. Use `delay` to stagger sibling sections. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 14,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: reduce ? 0 : delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Lift on hover, squish on press — for tappable cards. */
export function HoverLift({
  children,
  className,
  lift = 3,
}: {
  children: ReactNode;
  className?: string;
  lift?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileHover={reduce ? undefined : { y: -lift }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={SPRING_POP}
    >
      {children}
    </motion.div>
  );
}
