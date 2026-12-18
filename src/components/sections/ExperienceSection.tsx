"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, Layers } from "lucide-react";
import { DEVELOPER, PRIOR_INTERNSHIPS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-slate-700/40 bg-[#0f1e34] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Category A · Employment"
          title="Professional Experience —"
          accent="Pixel Web Solutions"
          description="Employed full-time in FinTech and Cryptocurrency software development, building live exchange interfaces, automated copy trading, WebSockets, Telegram Mini Apps, and Laravel APIs."
        />

        {/* Primary Employment Overview Banner */}
        <motion.div
          initial={{ y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="navy-card mt-10 rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-slate-500/25 pb-6 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3 py-1 font-semibold text-[#0a192f]">
                  <Briefcase className="h-3.5 w-3.5" />
                  {DEVELOPER.company}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-teal-400/40 bg-teal-400/10 px-3 py-1 text-teal-200">
                  <Calendar className="h-3.5 w-3.5" />
                  {DEVELOPER.employmentPeriod} ({DEVELOPER.experienceYears})
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Web Developer / Full-Stack Web Developer
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-sky-300">
                Domain: FinTech &amp; Cryptocurrency Exchange Platforms
              </p>
            </div>

            <div className="max-w-md rounded-xl border border-slate-500/25 bg-[#0a192f] p-4">
              <p className="flex items-center gap-2 font-mono text-xs text-teal-300">
                <Layers className="h-4 w-4" />
                5 Core Individual Work Items Below
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                Explore each production module I engineered at Pixel Web Solutions
                in the interactive breakdown immediately below, completely separate
                from my personal projects.
              </p>
            </div>
          </div>

          {/* Prior Internships Timeline Strip */}
          <div className="mt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Earlier Web Development Internships (2021 – 2025)
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {PRIOR_INTERNSHIPS.map((intern) => (
                <div
                  key={`${intern.company}-${intern.period}`}
                  className="rounded-xl border border-slate-500/20 bg-[#0a192f]/80 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-white">
                      {intern.company}
                    </span>
                    <span className="font-mono text-xs text-sky-300">
                      {intern.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-teal-300">
                    {intern.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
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
