"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SNAPSHOT_METRICS = [
  { label: "Professional Experience", value: "1.5+ Years" },
  { label: "Employment", value: "Pixel Web Solutions" },
  { label: "Domain Focus", value: "FinTech & Crypto" },
  { label: "Recognition", value: "OKR Winner · Q4 2025" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-slate-200 bg-[#eef2f6] py-24 text-[#0a192f] sm:py-28"
    >
      <div className="bg-light-grid pointer-events-none absolute inset-0 opacity-80" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building Reliable Systems for"
          accent="Real-Time Web & FinTech"
          tone="light"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="font-display text-2xl font-bold leading-snug text-[#0a192f] sm:text-3xl">
              {DEVELOPER.professionalSummary}
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="space-y-3.5 lg:col-span-6"
          >
            {DEVELOPER.aboutHighlights.map((item) => (
              <div
                key={item}
                className="light-card flex items-start gap-3 rounded-xl p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0284c7]" />
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Clean Horizontal Architectural Strip */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-300 border-y border-slate-300 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SNAPSHOT_METRICS.map((item) => (
            <div key={item.label} className="px-0 py-5 sm:px-6 first:sm:pl-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#0a192f]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
