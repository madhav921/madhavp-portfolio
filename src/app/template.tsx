"use client";

import { motion } from "motion/react";

/** Lightweight page transition: re-mounts on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      // Starts partially visible so first paint (LCP) is never blocked on JS.
      initial={{ opacity: 0.6, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
