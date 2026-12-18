"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Wrench, X } from "lucide-react";
import type { FeaturedProjectItem } from "@/data/portfolio";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { GitHubIcon } from "@/components/ui/TechLogos";

interface ProjectModalProps {
  project: FeaturedProjectItem | null;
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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="featured-project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="workspace-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-400/50 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="inline-block rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                {project.category} · {project.demoNote}
              </span>
              <h3
                id="featured-project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-400">
                {project.tagline}
              </p>
            </div>

            <div className="mt-6">
              <ProjectMockupRenderer projectId={project.id} />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.07] bg-[#06070b] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Problem Solved
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.problemSolved}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#06070b] p-4">
                <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                  <Wrench className="h-3.5 w-3.5" />
                  My Contribution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.contribution}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="text-xs leading-relaxed text-slate-300">
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:shadow-lg hover:shadow-cyan-400/25"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Repository</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
