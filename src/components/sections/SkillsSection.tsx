"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | SkillCategory> = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools & Technologies",
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | SkillCategory>("All");

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Technologies & Tools I"
            highlight="Ship Production With"
            description="A full-stack engineering toolkit spanning modern reactive UIs, server-side frameworks, relational & NoSQL databases, and real-time protocols."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/80 p-1.5 backdrop-blur-md"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                    active ? "text-white" : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-blue-500/40 bg-gradient-to-r from-blue-600/30 to-violet-600/25"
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
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              whileHover={{ y: -4 }}
              className="glass-panel glass-panel-hover group flex items-center gap-4 rounded-2xl p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/90 transition-transform duration-300 group-hover:scale-110 group-hover:border-blue-500/40">
                <TechLogo logoKey={skill.logoKey} className="h-7 w-7" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-display text-sm font-semibold text-white">
                    {skill.name}
                  </h3>
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-400">
                  {skill.note}
                </p>
                <span className="mt-1.5 inline-block font-mono text-[10px] uppercase tracking-wider text-sky-400/80">
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
