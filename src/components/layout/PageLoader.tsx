"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 100 : 550
    );
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#06070b]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0b0e17] px-4 py-2.5 font-mono text-sm text-white shadow-2xl">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>venkatesh.dev</span>
              <span className="text-cyan-400">~</span>
            </div>
            <div className="h-0.5 w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
