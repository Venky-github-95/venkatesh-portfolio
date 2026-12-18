"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Coins,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  FIREFOX_VIP_HIGHLIGHT,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  const [primaryRole, ...earlierRoles] = WORK_EXPERIENCE;

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Work Experience"
          title="FinTech & Cryptocurrency"
          highlight="Engineering Experience"
          description="Professional software development building cryptocurrency exchange interfaces, automated trading workflows, real-time dashboards, and Telegram Mini Apps."
        />

        {/* Primary Role: Pixel Web Solutions */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="workspace-card mt-10 overflow-hidden rounded-2xl"
        >
          {/* Role Top Banner */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] bg-white/[0.02] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  {primaryRole.company}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                  <Calendar className="h-3.5 w-3.5" />
                  {primaryRole.period}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {primaryRole.role}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-indigo-300">
                {primaryRole.domain}
              </p>
            </div>

            <div className="max-w-md rounded-xl border border-white/[0.08] bg-[#06070b] p-4">
              <p className="text-sm leading-relaxed text-slate-300">
                {primaryRole.summary}
              </p>
            </div>
          </div>

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
            {/* Responsibilities List */}
            <div className="space-y-3 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Core Contributions &amp; Systems Built
              </p>
              <div className="space-y-2.5">
                {primaryRole.contributions.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#06070b]/80 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <p className="text-sm leading-relaxed text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {primaryRole.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Firefox.VIP / Firefox.vap Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-cyan-500/[0.07] to-[#06070b] p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                      <Coins className="h-3.5 w-3.5" />
                      Platform Spotlight
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {FIREFOX_VIP_HIGHLIGHT.aliasNote}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-2xl font-bold text-white">
                    {FIREFOX_VIP_HIGHLIGHT.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-cyan-300/90">
                    {FIREFOX_VIP_HIGHLIGHT.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {FIREFOX_VIP_HIGHLIGHT.description}
                  </p>

                  <div className="mt-5 space-y-2">
                    {FIREFOX_VIP_HIGHLIGHT.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-[#06070b]/90 px-3 py-2.5 text-xs text-slate-200"
                      >
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.07] pt-4 font-mono text-[11px] text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  <span>
                    Crypto Exchange · Personal &amp; Business Accounts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Earlier Internships Timeline Strip */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {earlierRoles.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="workspace-card workspace-card-interactive flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-300">
                    {exp.company}
                  </span>
                  <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    {exp.period}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-semibold text-white">
                  {exp.role}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {exp.summary}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/[0.08] bg-[#06070b] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
