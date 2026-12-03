"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 150 : 750
    );
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#040711]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/30 bg-slate-950/90 shadow-[0_0_50px_rgba(59,130,246,0.22)]"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-gradient">
                VM
              </span>
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_#10b981]" />
            </motion.div>

            <div className="h-1 w-40 overflow-hidden rounded-full bg-slate-800/80">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-sky-400 via-violet-500 to-emerald-400"
              />
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">
              Initializing Workspace
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
