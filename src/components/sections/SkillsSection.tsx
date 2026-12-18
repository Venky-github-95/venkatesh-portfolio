"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

const LAYERS: SkillCategory[] = [
  "Frontend Engineering",
  "Backend & Frameworks",
  "Databases & Data",
  "Real-Time, Tools & AI",
];

export function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("react");
  const activeSkill = SKILLS.find((s) => s.id === activeId) ?? SKILLS[0];

  return (
    <section
      id="skills"
      className="relative border-t border-slate-700/40 bg-[#1d2d44] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Connected Full-Stack"
          accent="Technology Ecosystem"
          description="Select any technology node to inspect how it connects across Frontend, Backend, Database, and Real-Time layers—and where it was applied."
        />

        {/* 4-Layer Connected Topology Matrix */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LAYERS.map((layer) => {
            const items = SKILLS.filter((s) => s.category === layer);
            return (
              <div
                key={layer}
                className="rounded-2xl border border-slate-400/20 bg-[#142236] p-4"
              >
                <div className="mb-3 flex items-center justify-between border-b border-slate-500/25 pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                    {layer}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {items.map((skill) => {
                    const isSelected = skill.id === activeSkill.id;
                    const isConnected =
                      activeSkill.connectsTo.includes(skill.id) ||
                      skill.connectsTo.includes(activeSkill.id);

                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        onClick={() => setActiveId(skill.id)}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                          isSelected
                            ? "border-teal-300 bg-teal-400/15 text-white"
                            : isConnected
                              ? "border-sky-300/45 bg-sky-400/10 text-slate-100"
                              : "border-slate-600/35 bg-[#192940] text-slate-300 hover:border-slate-400/50 hover:text-white"
                        )}
                      >
                        <TechLogo
                          logoKey={skill.logoKey}
                          className="h-5 w-5 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm font-semibold">
                            {skill.name}
                          </p>
                        </div>
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-teal-300" />
                        )}
                        {!isSelected && isConnected && (
                          <span className="font-mono text-[9px] uppercase text-sky-300">
                            linked
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Node Detail Strip */}
        <motion.div
          key={activeSkill.id}
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-slate-400/25 bg-[#142236] p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-teal-300/40 bg-[#101b2d]">
              <TechLogo logoKey={activeSkill.logoKey} className="h-7 w-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-white">
                  {activeSkill.name}
                </h3>
                <span className="rounded bg-teal-400/15 px-2 py-0.5 font-mono text-[10px] text-teal-200">
                  {activeSkill.category}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{activeSkill.note}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Applied In:
            </span>
            {activeSkill.usedIn.map((proj) => (
              <span
                key={proj}
                className="rounded-lg border border-slate-500/35 bg-[#101b2d] px-2.5 py-1 font-mono text-[11px] text-sky-200"
              >
                {proj}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
