"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  History,
} from "lucide-react";
import {
  DEVELOPER,
  PRIOR_INTERNSHIPS,
  PROFESSIONAL_CONTRIBUTIONS,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showInternships, setShowInternships] = useState(false);

  const current = PROFESSIONAL_CONTRIBUTIONS[activeIdx];

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-stone-300 bg-[#eae6da] py-20 text-[#101714] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Category A · Previous Employment"
          title="Career Journey at"
          accent="Pixel Web Solutions"
          description="Select each work folder to inspect verified full-stack engineering contributions across cryptocurrency trading interfaces, automated systems, WebSockets, Telegram Mini Apps, and Laravel backends."
          tone="light"
        />

        {/* Verified Tenure Header */}
        <div className="stone-card mt-8 rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-5 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#101714] px-3 py-1 font-semibold text-[#3ee07f]">
                  <Briefcase className="h-3.5 w-3.5" />
                  {DEVELOPER.company}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#f3f1ea] px-3 py-1 font-semibold text-[#101714]">
                  <Calendar className="h-3.5 w-3.5 text-[#15803d]" />
                  {DEVELOPER.employmentPeriod}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-semibold text-[#b45309]">
                  <History className="h-3.5 w-3.5" />
                  Previous Employment · No Longer Employed There
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-[#101714] sm:text-2xl">
                {DEVELOPER.role}
              </h3>

              <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[#47544d]">
                <span>
                  Joining Date: <strong className="text-[#101714]">{DEVELOPER.joiningDate}</strong>
                </span>
                <span>
                  Last Working Day: <strong className="text-[#101714]">{DEVELOPER.lastWorkingDay}</strong>
                </span>
                <span>
                  Duration: <strong className="text-[#15803d]">~1 Year 5 Months</strong>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInternships((prev) => !prev)}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-stone-300 bg-[#f3f1ea] px-4 py-2 font-mono text-xs font-semibold text-[#101714] transition-colors hover:border-[#15803d] hover:text-[#15803d] lg:self-auto"
            >
              <span>Prior Internships (2021–2025)</span>
              {showInternships ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {showInternships && (
            <div className="mt-4 grid gap-3 border-b border-stone-200 pb-5 md:grid-cols-3">
              {PRIOR_INTERNSHIPS.map((intern) => (
                <div
                  key={`${intern.company}-${intern.period}`}
                  className="rounded-2xl border border-stone-200 bg-[#f3f1ea] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#101714]">
                      {intern.company}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#15803d]">
                      {intern.period}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-[#47544d]">{intern.role}</p>
                  <p className="mt-1.5 text-xs text-[#47544d]">{intern.summary}</p>
                </div>
              ))}
            </div>
          )}

          {/* Interactive 5 Engineering Folders */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-2 lg:col-span-5">
              {PROFESSIONAL_CONTRIBUTIONS.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-all",
                      active
                        ? "border-[#101714] bg-[#101714] text-[#f3f1ea] shadow-md"
                        : "border-stone-200 bg-[#f3f1ea] text-[#101714] hover:border-[#15803d]"
                    )}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className={active ? "text-[#3ee07f]" : "text-[#15803d]"}>
                        STAGE {item.index}
                      </span>
                      <span className={active ? "text-[#e89b3c]" : "text-[#47544d]"}>
                        {item.technologies.slice(0, 2).join(" · ")}
                      </span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-bold">
                      {item.name}
                    </h4>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={current.id}
              initial={{ y: 6 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.2 }}
              className="min-w-0 rounded-2xl border border-stone-200 bg-[#f3f1ea] p-5 sm:p-6 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300 pb-3">
                <span className="font-mono text-xs font-semibold text-[#15803d]">
                  STAGE {current.index} · {current.context}
                </span>
              </div>

              <h4 className="mt-3 font-display text-xl font-bold text-[#101714]">
                {current.name}
              </h4>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#b45309]">
                    Scope &amp; System Built
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#47544d] sm:text-sm">
                    {current.developed}
                  </p>
                </div>
                <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase text-[#15803d]">
                    My Contribution
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#47544d] sm:text-sm">
                    {current.individualContribution}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {current.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2 rounded-xl border border-stone-200 bg-white p-2.5 text-xs text-[#101714]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-stone-200 bg-white p-3 text-xs text-[#47544d]">
                <span className="font-mono text-[10px] font-bold uppercase text-[#101714]">
                  Technical Notes:{" "}
                </span>
                {current.technicalImplementation}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {current.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#101714] px-3 py-1 font-mono text-[11px] font-medium text-[#3ee07f]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
