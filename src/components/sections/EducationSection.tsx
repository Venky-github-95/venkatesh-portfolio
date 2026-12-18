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
      className="relative border-t border-slate-700/40 bg-[#162438] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Education"
          title="Academic"
          accent="Qualifications"
          description="Postgraduate and undergraduate computer science & information technology education in Madurai, Tamil Nadu."
        />

        <div className="navy-card mt-10 divide-y divide-slate-600/35 overflow-hidden rounded-2xl">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="grid items-center gap-4 p-5 sm:grid-cols-12 sm:p-6"
            >
              <div className="flex items-center gap-3.5 sm:col-span-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-[#0a192f] text-sky-300">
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
                  <span className="inline-block rounded-lg border border-teal-400/30 bg-teal-400/10 px-3 py-1 font-mono text-[11px] text-teal-200">
                    {edu.highlight}
                  </span>
                ) : (
                  <span className="font-mono text-xs text-slate-400">
                    Higher Secondary Studies
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:justify-end">
                <span className="rounded-lg border border-sky-400/30 bg-[#0a192f] px-3 py-1 font-mono text-xs font-semibold text-sky-300">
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
