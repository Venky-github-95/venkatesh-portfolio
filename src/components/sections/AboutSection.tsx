"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SNAPSHOT_METRICS = [
  { label: "Total Experience", value: "~1.5 Years (1 Yr 5 Mos)" },
  { label: "Previous Employer", value: "Pixel Web Solutions" },
  { label: "Employment Tenure", value: "Jun 16, 2025 – Nov 30, 2026" },
  { label: "Recognition", value: "OKR Winner · Q4 2025" },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const quoteX = useTransform(scrollYProgress, [0, 1], [-14, 10]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-t border-slate-300/60 bg-[#f5f4ef] py-24 text-[#101b2d] sm:py-28"
    >
      <div className="bg-atelier-light-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Building Scalable Systems for"
          accent="Real-Time Web & FinTech"
          tone="light"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div style={{ x: quoteX }} className="lg:col-span-6">
            <p className="font-display text-2xl font-bold leading-snug text-[#101b2d] sm:text-3xl">
              {DEVELOPER.professionalSummary}
            </p>
          </motion.div>

          <div className="space-y-3.5 lg:col-span-6">
            {DEVELOPER.aboutHighlights.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="atelier-light-panel flex items-start gap-3 rounded-xl p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488]" />
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 divide-y divide-slate-300 border-y border-slate-300 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SNAPSHOT_METRICS.map((item) => (
            <div key={item.label} className="px-0 py-5 sm:px-6 first:sm:pl-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-[#101b2d] sm:text-lg">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
