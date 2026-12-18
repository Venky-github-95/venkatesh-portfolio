"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Trophy } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.08] bg-[#0c0d10] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Education"
          title="Academic"
          accent="Background & Honors"
          description="Computer Science and Information Technology degrees completed in Madurai, Tamil Nadu."
        />

        {/* Swiss-Grid Academic Rows */}
        <div className="editorial-panel mt-12 divide-y divide-white/[0.08] overflow-hidden rounded-2xl">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="grid items-center gap-4 p-5 sm:grid-cols-12 sm:p-6"
            >
              <div className="flex items-center gap-3 sm:col-span-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c8f560]/30 bg-[#0c0d10] text-[#c8f560]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#f3efe6]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-zinc-400">
                    {edu.institution}, {edu.location}
                  </p>
                </div>
              </div>

              <div className="sm:col-span-4">
                {edu.highlight ? (
                  <span className="inline-block rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] text-amber-200">
                    {edu.highlight}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-zinc-500">
                    Higher Secondary Studies
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                <span className="rounded border border-white/10 bg-[#0c0d10] px-2.5 py-1 font-mono text-xs text-[#c8f560]">
                  {edu.score}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {edu.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Honors & Achievements Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item}
              className="editorial-panel flex items-start gap-3 rounded-xl p-4"
            >
              <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <p className="text-xs leading-relaxed text-zinc-300">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
