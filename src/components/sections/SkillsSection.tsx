"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | SkillCategory> = [
  "All",
  "Frontend Engineering",
  "Backend & Frameworks",
  "Databases & Data",
  "Real-Time, Tools & AI",
];

export function SkillsSection() {
  const [selected, setSelected] = useState<"All" | SkillCategory>("All");

  const visible =
    selected === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === selected);

  return (
    <section
      id="skills"
      className="relative border-t border-slate-700/40 bg-[#132338] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Technical Skills"
            title="Technologies &"
            accent="Engineering Stack"
            description="Full-stack technologies verified across my resume, production FinTech systems, and independent GitHub repositories."
          />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1 rounded-xl border border-slate-500/30 bg-[#0d1a2d] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelected(category)}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors",
                    active
                      ? "bg-sky-400 font-semibold text-[#0a192f]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {visible.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              whileHover={{ y: -3 }}
              className="group flex items-center gap-3.5 rounded-xl border border-slate-500/25 bg-[#1a2e47] p-4 transition-colors hover:border-sky-400/60"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-500/30 bg-[#0e1b2e] transition-transform duration-200 group-hover:scale-105">
                <TechLogo logoKey={skill.logoKey} className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-sm font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-slate-300">
                  {skill.note}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
