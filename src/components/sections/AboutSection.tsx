"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SNAPSHOT_METRICS = [
  { label: "Total Experience", value: "~1.5 Years (1 Yr 5 Mos)" },
  { label: "Previous Employer", value: "Pixel Web Solutions" },
  { label: "Tenure", value: "Jun 16, 2025 – Nov 30, 2026" },
  { label: "Recognition", value: "OKR Winner · Q4 2025" },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const quoteX = useTransform(scrollYProgress, [0, 1], [-12, 10]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-t border-slate-200 bg-[#f0f2fa] py-24 text-[#14151a] sm:py-28"
    >
      <div className="bg-light-crosshair-grid pointer-events-none absolute inset-0 opacity-90" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building Reliable Systems for"
          accent="Real-Time Web & FinTech"
          tone="light"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div style={{ x: quoteX }} className="lg:col-span-6">
            <p className="font-display text-2xl font-bold leading-snug text-[#14151a] sm:text-3xl">
              {DEVELOPER.professionalSummary}
            </p>
          </motion.div>

          <div className="sibling-dim-group space-y-3.5 lg:col-span-6">
            {DEVELOPER.aboutHighlights.map((item) => (
              <div
                key={item}
                className="sibling-dim-item editorial-light-card flex items-start gap-3 rounded-2xl p-4 hover:border-[#1a2ffb]/40"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1a2ffb]" />
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-300 border-y border-slate-300 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SNAPSHOT_METRICS.map((item) => (
            <div key={item.label} className="px-0 py-5 sm:px-6 first:sm:pl-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-[#14151a] sm:text-lg">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
