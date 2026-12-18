"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const BOOT_STEPS = [
  "mount core/venkatesh.ts",
  "sync fintech/firefox.vip",
  "compile portfolio.bundle",
];

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const quick = window.setTimeout(() => setVisible(false), 120);
      return () => window.clearTimeout(quick);
    }

    const t1 = window.setTimeout(() => setStepIndex(1), 220);
    const t2 = window.setTimeout(() => setStepIndex(2), 460);
    const t3 = window.setTimeout(() => setVisible(false), 820);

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
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#0c0d10] p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
            <span>VENKATESH M // PORTFOLIO</span>
            <span className="text-[#c8f560]">BUILD READY</span>
          </div>

          <div className="mx-auto w-full max-w-md space-y-4">
            <div className="flex items-baseline justify-between font-display">
              <span className="text-4xl font-bold tracking-tight text-[#f3efe6] sm:text-5xl">
                {stepIndex === 0 ? "32%" : stepIndex === 1 ? "68%" : "100%"}
              </span>
              <span className="font-mono text-xs text-[#c8f560]">
                {BOOT_STEPS[stepIndex]}
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{
                  width:
                    stepIndex === 0 ? "32%" : stepIndex === 1 ? "68%" : "100%",
                }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="h-full bg-[#c8f560]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
            <span>NEXT.JS · TYPESCRIPT · GSAP</span>
            <span>FULL-STACK ENGINEER</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
