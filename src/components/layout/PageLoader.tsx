"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(18);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const quick = window.setTimeout(() => setVisible(false), 80);
      return () => window.clearTimeout(quick);
    }

    const t1 = window.setTimeout(() => setPct(64), 160);
    const t2 = window.setTimeout(() => setPct(100), 340);
    const t3 = window.setTimeout(() => setVisible(false), 560);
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
            transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#081820] p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-slate-300">
            <span>VENKATESH M // ENGINEERING PORTFOLIO</span>
            <span className="text-teal-300">/{String(pct).padStart(3, "0")}</span>
          </div>

          <div className="mx-auto w-full max-w-sm space-y-3">
            <div className="flex items-baseline justify-between font-mono text-xs">
              <span className="text-slate-300">initializing workspace</span>
              <span className="text-2xl font-bold text-white">/{pct}</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-slate-800">
              <motion.div
                initial={{ width: "18%" }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-teal-300 via-sky-400 to-[#1a2ffb]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>FULL-STACK DEVELOPER</span>
            <span>FINTECH &amp; REAL-TIME SYSTEMS</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
