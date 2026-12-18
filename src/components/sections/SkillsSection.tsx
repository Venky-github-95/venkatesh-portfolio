"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_NODES, type SkillLayer } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogos";
import { cn } from "@/lib/utils";

const LAYERS: SkillLayer[] = [
  "Frontend",
  "Protocols & Tooling",
  "Backend",
  "Databases",
];

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>("react");
  const activeNode =
    SKILL_NODES.find((node) => node.id === selectedId) ?? SKILL_NODES[0];

  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.08] bg-[#101217] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Expertise"
          title="Connected Full-Stack"
          accent="Technology Network"
          description="Select any technology below to inspect how it connects across Frontend, Protocols, Backend, and Database layers—and where it is used in real builds."
        />

        {/* 4-Layer Interactive Architecture Matrix */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LAYERS.map((layer) => {
            const nodes = SKILL_NODES.filter((n) => n.layer === layer);
            return (
              <div
                key={layer}
                className="editorial-panel flex flex-col rounded-2xl p-4"
              >
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {layer}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-600">
                    {nodes.length} nodes
                  </span>
                </div>

                <div className="space-y-2">
                  {nodes.map((node) => {
                    const isSelected = node.id === activeNode.id;
                    const isConnected =
                      activeNode.connectsTo.includes(node.id) ||
                      node.connectsTo.includes(activeNode.id);

                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                          isSelected
                            ? "border-[#c8f560] bg-[#c8f560]/12 text-[#f3efe6]"
                            : isConnected
                              ? "border-amber-400/40 bg-amber-400/[0.06] text-[#f3efe6]"
                              : "border-white/[0.06] bg-[#0c0d10]/75 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                        )}
                      >
                        <TechLogo
                          logoKey={node.logoKey}
                          className="h-5 w-5 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm font-semibold">
                            {node.name}
                          </p>
                        </div>
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-[#c8f560]" />
                        )}
                        {!isSelected && isConnected && (
                          <span className="font-mono text-[9px] uppercase text-amber-300">
                            link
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

        {/* Active Node Topology Inspector */}
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="editorial-panel mt-5 flex flex-col justify-between gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c8f560]/35 bg-[#0c0d10]">
              <TechLogo logoKey={activeNode.logoKey} className="h-7 w-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-[#f3efe6]">
                  {activeNode.name}
                </h3>
                <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#c8f560]">
                  {activeNode.layer}
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-400">{activeNode.summary}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Applied In:
            </span>
            {activeNode.usedIn.map((proj) => (
              <span
                key={proj}
                className="rounded-lg border border-white/10 bg-[#0c0d10] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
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
