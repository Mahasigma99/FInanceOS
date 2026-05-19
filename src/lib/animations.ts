import type { Transition, Variants } from "motion/react";

/**
 * Centralized animation primitives. Importing variants from one source keeps
 * motion feel consistent across the app and lets us tune the entire product
 * from a single file.
 */

export const easings = {
  // Cubic-bezier curves tuned for premium SaaS feel.
  smooth: [0.32, 0.72, 0, 1] as const,
  swift: [0.16, 1, 0.3, 1] as const,
  spring: [0.43, 0.13, 0.23, 0.96] as const,
};

export const durations = {
  instant: 0.12,
  fast: 0.18,
  base: 0.24,
  slow: 0.36,
  slower: 0.5,
};

export const baseTransition: Transition = {
  duration: durations.base,
  ease: easings.smooth,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: baseTransition },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.slow, ease: easings.smooth },
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: durations.slow, ease: easings.smooth },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: durations.base, ease: easings.swift },
  },
};

/**
 * Stagger container for list / grid reveals. Children should use `fadeInUp`
 * or `scaleIn`.
 */
export const staggerContainer = (delayChildren = 0.04, stagger = 0.06): Variants => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      delayChildren,
      staggerChildren: stagger,
    },
  },
});
