"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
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

  const connectedNames = SKILLS.filter(
    (s) =>
      s.id !== activeSkill.id &&
      (activeSkill.connectsTo.includes(s.id) || s.connectsTo.includes(activeSkill.id))
  );

  return (
    <section
      id="skills"
      className="relative z-10 border-t border-[#a3b0a8]/15 bg-[#131c18]/95 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Stack Explorer"
          title="Verified Technologies &"
          accent="Connected Architecture"
          description="Select any verified technology to highlight its architectural dependencies, live snippet, and actual project usage."
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LAYERS.map((layer) => {
            const items = SKILLS.filter((s) => s.category === layer);
            return (
              <div
                key={layer}
                className="rounded-2xl border border-[#a3b0a8]/15 bg-[#0c1210] p-4"
              >
                <div className="mb-3 flex items-center justify-between border-b border-[#a3b0a8]/15 pb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#3ee07f]">
                    {layer}
                  </span>
                  <span className="font-mono text-[10px] text-[#8a9991]">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {items.map((skill) => {
                    const isSelected = skill.id === activeSkill.id;
                    const isConnected =
                      activeSkill.connectsTo.includes(skill.id) ||
                      skill.connectsTo.includes(activeSkill.id);

                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setActiveId(skill.id)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all",
                          isSelected
                            ? "border-[#3ee07f] bg-[#3ee07f]/15 text-[#f3f1ea]"
                            : isConnected
                              ? "border-[#e89b3c]/45 bg-[#e89b3c]/10 text-[#f3f1ea]"
                              : "border-[#a3b0a8]/10 bg-[#131c18] text-[#a3b0a8] hover:border-[#a3b0a8]/35 hover:text-[#f3f1ea]"
                        )}
                      >
                        <TechLogo logoKey={skill.logoKey} className="h-4 w-4 shrink-0" />
                        <span className="min-w-0 flex-1 truncate font-display text-xs font-semibold sm:text-sm">
                          {skill.name}
                        </span>
                        {isSelected ? (
                          <span className="h-2 w-2 rounded-full bg-[#3ee07f]" />
                        ) : isConnected ? (
                          <span className="font-mono text-[9px] uppercase text-[#e89b3c]">
                            linked
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <motion.div
          key={activeSkill.id}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.2 }}
          className="obsidian-card mt-6 grid gap-5 rounded-2xl p-5 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3ee07f]/40 bg-[#0c1210]">
                <TechLogo logoKey={activeSkill.logoKey} className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-[#3ee07f]">
                  {activeSkill.category}
                </p>
                <h3 className="font-display text-lg font-bold text-[#f3f1ea]">
                  {activeSkill.name}
                </h3>
              </div>
            </div>
            <p className="mt-2.5 text-sm text-[#c6d1cb]">{activeSkill.note}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {connectedNames.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => setActiveId(rel.id)}
                  className="rounded-full border border-[#e89b3c]/35 bg-[#e89b3c]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#e89b3c] hover:bg-[#e89b3c]/20"
                >
                  ↔ {rel.name}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#090e0c] p-3.5 font-mono text-xs">
              <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-[#8a9991]">
                <Code2 className="h-3.5 w-3.5 text-[#3ee07f]" />
                <span>Applied Architecture Pattern</span>
              </div>
              <code className="block break-words text-[#3ee07f]">
                {activeSkill.snippet}
              </code>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[10px] uppercase text-[#8a9991]">
                Used In:
              </span>
              {activeSkill.usedIn.map((proj) => (
                <span
                  key={proj}
                  className="rounded-full border border-[#a3b0a8]/20 bg-[#0c1210] px-2.5 py-0.5 font-mono text-[11px] text-[#f3f1ea]"
                >
                  {proj}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
