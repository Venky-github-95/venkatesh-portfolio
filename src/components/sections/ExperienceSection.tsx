"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Engineering at"
          highlight="Pixel Web Solutions"
          description="Hands-on experience building mission-critical FinTech applications, real-time crypto trading systems, and full-stack web products."
        />

        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute bottom-0 left-2.5 top-2 w-px bg-gradient-to-b from-sky-400 via-violet-500 to-emerald-400/30 sm:left-4"
          />

          {EXPERIENCE.map((item) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-sky-400 bg-[#040711] shadow-[0_0_20px_rgba(56,189,248,0.6)] sm:-left-[32px]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>

              <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {item.role}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                      {item.summary}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl border border-violet-500/25 bg-violet-500/10 px-4 py-3">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-violet-300">
                      <Sparkles className="h-3.5 w-3.5" />
                      Core Domain
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-white">
                      {item.domain}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {item.responsibilities.map((resp, idx) => (
                    <motion.div
                      key={resp}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 transition-colors hover:border-blue-500/35"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <p className="text-sm leading-snug text-slate-300">{resp}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-6">
                  <span className="mr-2 font-mono text-xs uppercase tracking-wider text-slate-500">
                    Stack:
                  </span>
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
