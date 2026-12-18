"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(18);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const quick = window.setTimeout(() => setVisible(false), 60);
      return () => window.clearTimeout(quick);
    }

    const t1 = window.setTimeout(() => setPct(64), 140);
    const t2 = window.setTimeout(() => setPct(100), 300);
    const t3 = window.setTimeout(() => setVisible(false), 490);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#0c1210] p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-[#a3b0a8]">
            <span>VENKATESH M // PORTFOLIO</span>
            <span className="text-[#3ee07f]">/{String(pct).padStart(3, "0")}</span>
          </div>

          <div className="mx-auto w-full max-w-sm space-y-3">
            <div className="flex items-baseline justify-between font-mono text-xs">
              <span className="text-[#a3b0a8]">mounting interactive environment</span>
              <span className="text-xl font-bold text-[#f3f1ea]">/{pct}</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#1a2621]">
              <motion.div
                initial={{ width: "18%" }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#3ee07f] to-[#e89b3c]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#8a9991]">
            <span>FULL-STACK DEVELOPER</span>
            <span>FINTECH · REAL-TIME · WEB</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
