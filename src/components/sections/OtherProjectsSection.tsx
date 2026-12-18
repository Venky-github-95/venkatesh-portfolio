"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, FolderGit2 } from "lucide-react";
import { DEVELOPER, OTHER_PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/TechLogos";
import { GuardianXMockup } from "@/components/projects/GuardianXMockup";

export function OtherProjectsSection() {
  const [showGuardianPreview, setShowGuardianPreview] = useState(false);

  return (
    <section
      id="other-projects"
      className="relative border-t border-white/[0.06] bg-[#080a11] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            index="06"
            eyebrow="Other Projects"
            title="Additional Builds &"
            highlight="Repositories"
            description="Supporting full-stack, security authentication, search-indexed, and frontend projects across my portfolio and GitHub."
          />

          <a
            href={DEVELOPER.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white sm:self-auto"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>All GitHub Repos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {OTHER_PROJECTS.map((item, idx) => {
            const isGuardian = item.id === "guardianx-mfa";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="workspace-card workspace-card-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-400/10 text-indigo-300">
                      <FolderGit2 className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-3">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs leading-relaxed text-slate-300"
                      >
                        • {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-[#06070b] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-cyan-200"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>View Source</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {isGuardian && (
                      <button
                        type="button"
                        onClick={() =>
                          setShowGuardianPreview((prev) => !prev)
                        }
                        className="inline-flex items-center gap-1 font-mono text-xs text-indigo-300 hover:text-indigo-200"
                      >
                        <span>
                          {showGuardianPreview
                            ? "Hide MFA Preview"
                            : "Interactive MFA Preview"}
                        </span>
                        {showGuardianPreview ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {showGuardianPreview && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="workspace-card mt-6 rounded-2xl p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-xs text-cyan-300">
                Unified MFA System (GuardianX) — Interactive Preview
              </p>
              <button
                type="button"
                onClick={() => setShowGuardianPreview(false)}
                className="font-mono text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <GuardianXMockup />
          </motion.div>
        )}
      </div>
    </section>
  );
}
