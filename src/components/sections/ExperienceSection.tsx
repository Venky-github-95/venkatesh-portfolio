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
      className="relative border-t border-slate-200 bg-[#f8fafc] py-24 text-[#14151a] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Category A · Previous Employment"
          title="Professional Experience —"
          accent="Pixel Web Solutions"
          description="Previously worked at Pixel Web Solutions (~1 year and 5 months) building cryptocurrency exchange modules, copy trading engines, WebSockets, Telegram Mini Apps, and Laravel backends."
          tone="light"
        />

        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="editorial-light-card mt-10 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14151a] px-3.5 py-1 font-semibold text-teal-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  {DEVELOPER.company}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 font-semibold text-[#14151a]">
                  <Calendar className="h-3.5 w-3.5 text-[#1a2ffb]" />
                  {DEVELOPER.employmentPeriod}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-semibold text-amber-800">
                  <History className="h-3.5 w-3.5" />
                  Previous Employment · No Longer Employed There
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-[#14151a] sm:text-3xl">
                {DEVELOPER.role}
              </h3>

              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs text-slate-600">
                <span>
                  Joining Date: <strong className="text-[#14151a]">{DEVELOPER.joiningDate}</strong>
                </span>
                <span>
                  Last Working Day: <strong className="text-[#14151a]">{DEVELOPER.lastWorkingDay}</strong>
                </span>
                <span>
                  Total Experience: <strong className="text-[#1a2ffb]">~1 Year 5 Months</strong>
                </span>
              </div>
            </div>

            <div className="max-w-md rounded-2xl border border-slate-200 bg-[#f0f2fa] p-4">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold text-[#1a2ffb]">
                <Layers className="h-4 w-4" />
                5 Individual Work Items Below
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                Each platform module delivered during my tenure at Pixel Web
                Solutions is detailed below, strictly separate from my
                personal projects.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Prior Web Development Internships (2021 – 2025)
            </p>
            <div className="sibling-dim-group grid gap-4 md:grid-cols-3">
              {PRIOR_INTERNSHIPS.map((intern) => (
                <div
                  key={`${intern.company}-${intern.period}`}
                  className="sibling-dim-item rounded-2xl border border-slate-200 bg-slate-50 p-4 hover:border-[#1a2ffb]/45 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#14151a]">
                      {intern.company}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#1a2ffb]">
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
