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
  "Databases",
  "Protocols & Tooling",
];

export function SkillsSection() {
  const [selected, setSelected] = useState<"All" | SkillCategory>("All");

  const visibleSkills =
    selected === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Skills & Technologies"
            title="Core Stack Across"
            highlight="Frontend, Backend & Real-Time"
            description="Organized by engineering layer—covering reactive UI frameworks, server runtimes, relational & NoSQL storage, and real-time communication protocols."
          />

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#0b0e17] p-1"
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
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-category-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-cyan-400/35 bg-cyan-400/10"
                    />
                  )}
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
          {visibleSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="workspace-card workspace-card-interactive group flex items-center gap-3.5 rounded-xl p-3.5 sm:p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#06070b] transition-transform duration-200 group-hover:scale-105 group-hover:border-cyan-400/40">
                <TechLogo logoKey={skill.logoKey} className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-sm font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {skill.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
