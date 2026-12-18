"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, History, Layers } from "lucide-react";
import { DEVELOPER, PRIOR_INTERNSHIPS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-slate-300/60 bg-[#ebf0f5] py-24 text-[#101b2d] sm:py-28"
    >
      <div className="bg-atelier-light-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Category A · Previous Employment"
          title="Professional Experience —"
          accent="Pixel Web Solutions"
          description="Previously worked as a Web Developer / Full-Stack Web Developer (~1 year and 5 months) building cryptocurrency exchange modules, copy trading engines, WebSockets, Telegram Mini Apps, and Laravel backends."
          tone="light"
        />

        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="atelier-light-panel mt-10 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#16253a] px-3 py-1 font-semibold text-teal-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  {DEVELOPER.company}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 font-semibold text-[#101b2d]">
                  <Calendar className="h-3.5 w-3.5 text-[#0d9488]" />
                  {DEVELOPER.employmentPeriod}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1 font-semibold text-amber-800">
                  <History className="h-3.5 w-3.5" />
                  Previous Experience · ~1 Yr 5 Mos
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#101b2d] sm:text-3xl">
                {DEVELOPER.role}
              </h3>

              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-slate-600">
                <span>
                  Joining Date: <strong className="text-[#101b2d]">{DEVELOPER.joiningDate}</strong>
                </span>
                <span>
                  Last Working Day: <strong className="text-[#101b2d]">{DEVELOPER.lastWorkingDay}</strong>
                </span>
                <span>
                  Status: <strong className="text-[#0d9488]">Completed Tenure</strong>
                </span>
              </div>
            </div>

            <div className="max-w-md rounded-xl border border-slate-200 bg-[#f5f4ef] p-4">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold text-[#0d9488]">
                <Layers className="h-4 w-4" />
                5 Individual Work Items Detailed Below
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Each module engineered during my tenure at Pixel Web Solutions is
                documented individually below, completely separated from my
                personal projects.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Prior Web Development Internships (2021 – 2025)
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {PRIOR_INTERNSHIPS.map((intern) => (
                <div
                  key={`${intern.company}-${intern.period}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#101b2d]">
                      {intern.company}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#0d9488]">
                      {intern.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-600">
                    {intern.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    {intern.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
