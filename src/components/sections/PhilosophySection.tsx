"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PHILOSOPHY_STEPS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function PhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PHILOSOPHY_STEPS[activeIndex];

  return (
    <section id="philosophy" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Workflow"
          title="How I Build"
          highlight="Digital Products"
          description="A disciplined six-stage engineering loop designed to turn complex product ideas into reliable, scalable, and user-centric software."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive Timeline Steps */}
          <div className="relative space-y-3 lg:col-span-7">
            <div className="absolute bottom-6 left-[23px] top-6 hidden w-px bg-gradient-to-b from-blue-500/60 via-violet-500/50 to-emerald-500/40 sm:block" />

            {PHILOSOPHY_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={cn(
                    "relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:p-5",
                    isActive
                      ? "glass-panel border-blue-500/50 shadow-[0_12px_36px_-12px_rgba(59,130,246,0.3)]"
                      : "border-slate-800/80 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/50"
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors",
                      isActive
                        ? "bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/30"
                        : "border border-slate-700 bg-slate-900 text-slate-400"
                    )}
                  >
                    {item.step}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                        {item.title}
                      </h3>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform",
                          isActive
                            ? "translate-x-0.5 text-sky-400"
                            : "text-slate-600"
                        )}
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {item.summary}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Stage Detail Inspector */}
          <div className="lg:col-span-5">
            <motion.div
              key={activeStep.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-panel sticky top-28 rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-3 py-1 font-mono text-xs font-semibold text-violet-300">
                  Stage {activeStep.step} / 06
                </span>
                <span className="font-mono text-xs text-emerald-400">
                  Active Focus
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                {activeStep.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeStep.details}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Primary Outcome
                </p>
                <p className="mt-1.5 flex items-center gap-2 font-display text-sm font-semibold text-sky-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  {activeStep.deliverable}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5">
                {PHILOSOPHY_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Select step ${s.step}: ${s.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-all",
                      idx === activeIndex
                        ? "bg-gradient-to-r from-sky-400 to-violet-500"
                        : idx < activeIndex
                          ? "bg-blue-500/40"
                          : "bg-slate-800"
                    )}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
