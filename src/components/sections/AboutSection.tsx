"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, Database, Layers } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FOCUS_AREAS = [
  {
    icon: Activity,
    title: "Real-Time FinTech Interfaces",
    detail:
      "Built responsive Spot & Futures interfaces, live price updates, and WebSocket-driven order books.",
    tag: "WebSockets · Live Feeds",
  },
  {
    icon: Layers,
    title: "Full-Stack Web Architecture",
    detail:
      "End-to-end delivery across React/Next.js frontends and Laravel, Node.js, Express, and PHP backends.",
    tag: "Frontend + Backend",
  },
  {
    icon: Cpu,
    title: "API & System Integration",
    detail:
      "Structured REST APIs, exchange integrations, AI service proxies, and Telegram Mini App workflows.",
    tag: "REST · Third-Party APIs",
  },
  {
    icon: Database,
    title: "Data Modeling & Reliability",
    detail:
      "Relational MySQL schemas and MongoDB aggregation pipelines supporting secure, data-heavy apps.",
    tag: "MongoDB · MySQL",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Bio */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title="Engineering Web Products with"
              highlight="Clarity & Speed"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {DEVELOPER.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#0b0e17] p-4 font-mono text-xs text-slate-300">
              <div className="flex items-center justify-between text-slate-400">
                <span>Recent Role</span>
                <span className="text-emerald-400">FinTech &amp; Crypto</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-white">
                {DEVELOPER.role} @ {DEVELOPER.company}
              </p>
              <p className="mt-0.5 text-[11px] text-cyan-400">
                {DEVELOPER.employmentPeriod}
              </p>
            </div>
          </div>

          {/* Right Engineering Focus Matrix (2x2 Distinct Grid) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {FOCUS_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="workspace-card workspace-card-interactive flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {area.detail}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-cyan-300/90">
                    {area.tag}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
