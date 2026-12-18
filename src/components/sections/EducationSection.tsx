"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-slate-700/40 bg-[#13243b] py-24 sm:py-28"
    >
      <div className="bg-dark-crosshair-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Education"
          title="Academic"
          accent="Qualifications"
          description="Postgraduate and undergraduate computer science & information technology degrees completed in Madurai, Tamil Nadu."
        />

        <div className="hud-panel sibling-dim-group mt-10 divide-y divide-slate-500/20 overflow-hidden rounded-3xl">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="sibling-dim-item grid items-center gap-4 p-5 hover:bg-white/[0.02] sm:grid-cols-12 sm:p-6"
            >
              <div className="flex items-center gap-3.5 sm:col-span-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-teal-300/35 bg-[#0f1b2d] text-teal-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-slate-300">{edu.institution}</p>
                </div>
              </div>

              <div className="sm:col-span-4">
                {edu.highlight ? (
                  <span className="inline-block rounded-full border border-teal-300/30 bg-teal-400/10 px-3.5 py-1 font-mono text-[11px] text-teal-200">
                    {edu.highlight}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-slate-400">
                    Higher Secondary Studies
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                <span className="rounded-full border border-teal-300/30 bg-[#0f1b2d] px-3.5 py-1 font-mono text-xs font-semibold text-teal-300">
                  {edu.score}
                </span>
                <span className="font-mono text-xs text-slate-300">
                  {edu.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
