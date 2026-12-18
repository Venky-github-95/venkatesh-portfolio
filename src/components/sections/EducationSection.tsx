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
      className="relative border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Education"
          title="Academic"
          highlight="Foundation"
          description="Postgraduate and undergraduate computer science & information technology education in Madurai, Tamil Nadu."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Academic Timeline */}
          <div className="space-y-4 lg:col-span-7">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="workspace-card workspace-card-interactive flex flex-col justify-between gap-3 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {edu.institution}, {edu.location}
                    </p>
                    {edu.note && (
                      <p className="mt-1 font-mono text-[11px] text-emerald-300">
                        {edu.note}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 sm:text-right">
                  <span className="inline-block rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-cyan-300">
                    {edu.score}
                  </span>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    {edu.period}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Academic & Technical Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="workspace-card rounded-2xl p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2.5 border-b border-white/[0.07] pb-4">
              <Trophy className="h-5 w-5 text-amber-400" />
              <h3 className="font-display text-lg font-bold text-white">
                Honors &amp; Achievements
              </h3>
            </div>

            <ul className="mt-4 space-y-3">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/[0.06] bg-[#06070b] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
