"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { PersonalProject } from "@/data/portfolio";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { GitHubIcon } from "@/components/ui/TechLogos";

interface ProjectModalProps {
  project: PersonalProject | null;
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
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#06101f]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="personal-project-title"
        >
          <motion.div
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="navy-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl p-6 text-white sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-500/40 bg-[#0a192f] text-slate-200 hover:border-sky-400 hover:text-sky-300"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="font-mono text-xs text-teal-300">
                PERSONAL PROJECT {project.index} · {project.role}
              </span>
              <h3
                id="personal-project-title"
                className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-300">
                {project.repoName}
              </p>
            </div>

            <div className="mt-6">
              <ProjectMockupRenderer projectId={project.id} />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-500/25 bg-[#0a192f] p-4">
                <p className="font-mono text-[11px] uppercase text-amber-300">
                  Problem Statement
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-slate-500/25 bg-[#0a192f] p-4">
                <p className="font-mono text-[11px] uppercase text-sky-300">
                  Solution &amp; Architecture
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-500/25 bg-[#0a192f] p-4">
              <p className="font-mono text-[11px] uppercase text-teal-300">
                Implementation Details
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {project.implementation}
              </p>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-2 rounded-lg border border-slate-600/30 bg-[#0a192f] p-3 text-xs text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-300" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-600/40 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-500/30 bg-[#0a192f] px-2.5 py-1 font-mono text-xs text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-xs font-semibold text-[#0a192f] hover:bg-sky-300"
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
