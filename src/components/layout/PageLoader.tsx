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
            transition: { duration: 0.48, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#16253a] p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-slate-300">
            <span>VENKATESH M // PORTFOLIO</span>
            <span className="text-teal-300">ATELIER BUILD</span>
          </div>

          <div className="mx-auto w-full max-w-sm space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-[#f5f4ef]">
              <span>loading workspace &amp; modules</span>
              <span className="text-teal-300">READY</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-slate-700/70">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="h-full w-full bg-gradient-to-r from-teal-300 to-sky-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>FULL-STACK WEB DEVELOPER</span>
            <span>~1.5 YEARS EXP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
