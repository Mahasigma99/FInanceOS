"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { fadeInUp } from "@/lib/animations";

/**
 * PageTransition — soft fade-up that re-runs on every route change.
 * Wrap page content inside the dashboard shell.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      initial="hidden"
      animate="show"
      variants={fadeInUp}
      className="contents"
    >
      {children}
    </motion.div>
  );
}
