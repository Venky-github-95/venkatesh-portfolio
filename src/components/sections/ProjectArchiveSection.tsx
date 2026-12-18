"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import {
  DEVELOPER,
  PROJECT_ARCHIVE,
  type ArchiveProjectRow,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/TechLogos";
import { GuardianXMockup } from "@/components/projects/GuardianXMockup";
import { cn } from "@/lib/utils";

const FILTERS: Array<"All" | ArchiveProjectRow["category"]> = [
  "All",
  "FinTech",
  "Full-Stack",
  "Security",
  "AI",
  "Frontend",
];

export function ProjectArchiveSection() {
  const [filter, setFilter] = useState<"All" | ArchiveProjectRow["category"]>("All");
  const [showGuardian, setShowGuardian] = useState(false);

  const rows =
    filter === "All"
      ? PROJECT_ARCHIVE
      : PROJECT_ARCHIVE.filter((r) => r.category === filter);

  return (
    <section
      id="archive"
      className="relative border-t border-white/[0.08] bg-[#101217] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Complete Project Archive"
            title="Full Repository &"
            accent="Platform Index"
            description="A structured directory of platforms and repositories built across FinTech, Security, Healthcare, AI, SEO search, and frontend engineering."
          />

          <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#0c0d10] p-1">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors",
                  filter === item
                    ? "bg-[#c8f560] font-semibold text-[#0c0d10]"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Archive Index Table */}
        <div className="editorial-panel mt-10 overflow-hidden rounded-2xl">
          <div className="hidden grid-cols-12 border-b border-white/[0.08] bg-[#171a22] px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-zinc-400 md:grid">
            <span className="col-span-1">Year</span>
            <span className="col-span-4">Project</span>
            <span className="col-span-4">Stack</span>
            <span className="col-span-3 text-right">Links</span>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {rows.map((row) => (
              <motion.div
                key={row.id}
                layout
                className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-white/[0.02] md:grid-cols-12"
              >
                <span className="font-mono text-xs text-zinc-500 md:col-span-1">
                  {row.year}
                </span>

                <div className="md:col-span-4">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-[#f3efe6] sm:text-base">
                      {row.title}
                    </h3>
                    <span className="rounded border border-white/10 bg-[#0c0d10] px-1.5 py-0.5 font-mono text-[9px] text-[#c8f560]">
                      {row.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {row.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 md:col-span-4">
                  {row.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/[0.08] bg-[#0c0d10] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:justify-end">
                  {row.id === "guardianx-mfa" && (
                    <button
                      type="button"
                      onClick={() => setShowGuardian((prev) => !prev)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-amber-300 hover:text-amber-200"
                    >
                      <span>{showGuardian ? "Hide MFA" : "MFA Preview"}</span>
                      {showGuardian ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}

                  {row.featuredTarget && (
                    <a
                      href={row.featuredTarget}
                      className="font-mono text-xs text-[#c8f560] hover:underline"
                    >
                      Showcase ↓
                    </a>
                  )}

                  {row.githubUrl && (
                    <a
                      href={row.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300 hover:text-[#c8f560]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repo</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}

                  {row.referenceUrl && (
                    <a
                      href={row.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300 hover:text-[#c8f560]"
                    >
                      <span>Site</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {showGuardian && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="editorial-panel mt-5 rounded-2xl p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs text-[#c8f560]">
                Unified MFA System (GuardianX) — Concept UI
              </span>
              <button
                type="button"
                onClick={() => setShowGuardian(false)}
                className="font-mono text-xs text-zinc-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <GuardianXMockup />
          </motion.div>
        )}

        <div className="mt-6 flex justify-end">
          <a
            href={DEVELOPER.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-[#c8f560]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Browse all repositories on github.com/Venky-github-95</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
