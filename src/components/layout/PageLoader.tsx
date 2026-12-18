"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 80 : 480
    );
    return () => window.clearTimeout(timer);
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
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#0a192f] p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span>VENKATESH M // PORTFOLIO</span>
            <span className="text-sky-400">INIT</span>
          </div>

          <div className="mx-auto w-full max-w-sm space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-teal-300">
              <span>mounting workspace modules</span>
              <span>1.5+ yrs</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="h-full w-full bg-gradient-to-r from-sky-400 to-teal-300"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
            <span>PIXEL WEB SOLUTIONS · FINTECH</span>
            <span>FULL-STACK ENGINEER</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
