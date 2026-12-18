"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { FeaturedProjectDetail } from "@/data/portfolio";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { GitHubIcon } from "@/components/ui/TechLogos";

interface ProjectModalProps {
  project: FeaturedProjectDetail | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project case study"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0c0d10] text-zinc-300 hover:border-[#c8f560]/60 hover:text-[#c8f560]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="font-mono text-xs text-[#c8f560]">
                CASE STUDY {project.index} · {project.category}
              </span>
              <h3
                id="case-study-title"
                className="mt-2 font-display text-2xl font-bold text-[#f3efe6] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-400">
                {project.repoName}
              </p>
            </div>

            <div className="mt-6 space-y-5">
              {/* 01. Project Overview */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                  01. Project Overview
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.overview}
                </p>
              </div>

              {/* 02. Problem & Solution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                    02A. Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                    02B. Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* 03. My Contributions */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                  03. My Contributions
                </p>
                <ul className="mt-2.5 space-y-2">
                  {project.contributions.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f560]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 04. Key Features */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                  04. Key Features
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <div
                      key={f}
                      className="rounded-lg border border-white/[0.06] bg-[#13151b] px-3 py-2 text-xs text-zinc-300"
                    >
                      • {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* 05. Technology Stack */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                  05. Technology Stack
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3 font-mono text-xs">
                  <div>
                    <p className="text-[10px] uppercase text-zinc-500">Frontend</p>
                    <p className="mt-1 text-zinc-200">
                      {project.frontendStack.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-zinc-500">Backend</p>
                    <p className="mt-1 text-zinc-200">
                      {project.backendStack.join(" · ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-zinc-500">
                      APIs &amp; Data
                    </p>
                    <p className="mt-1 text-zinc-200">
                      {project.apisAndStorage.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              {/* 06. Technical Implementation */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                  06. Technical Implementation
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {project.technicalImplementation}
                </p>
              </div>

              {/* 07. Project Visuals */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#c8f560]">
                    07. Project Visuals ({project.conceptStatus})
                  </p>
                </div>
                <ProjectMockupRenderer projectId={project.id} />
              </div>
            </div>

            <div className="mt-6 flex justify-end border-t border-white/[0.08] pt-5">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#c8f560] px-5 py-2.5 text-xs font-semibold text-[#0c0d10] transition-transform hover:-translate-y-0.5"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Inspect Source on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
