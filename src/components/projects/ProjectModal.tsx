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
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#060908]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="personal-project-title"
        >
          <motion.div
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="obsidian-card relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 text-[#f3f1ea] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#a3b0a8]/25 bg-[#0c1210] text-[#f3f1ea] hover:border-[#3ee07f] hover:text-[#3ee07f]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="font-mono text-xs text-[#3ee07f]">
                PERSONAL PROJECT {project.index} · {project.role}
              </span>
              <h3
                id="personal-project-title"
                className="mt-1.5 font-display text-2xl font-bold text-[#f3f1ea] sm:text-3xl"
              >
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#a3b0a8]">
                {project.repoName}
              </p>
            </div>

            <div className="mt-5">
              <ProjectMockupRenderer projectId={project.id} />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#a3b0a8]/15 bg-[#0c1210] p-4">
                <p className="font-mono text-[11px] uppercase text-[#e89b3c]">
                  Problem Statement
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d4ddd8]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-[#a3b0a8]/15 bg-[#0c1210] p-4">
                <p className="font-mono text-[11px] uppercase text-[#3ee07f]">
                  Solution &amp; Architecture
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#d4ddd8]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-[#a3b0a8]/15 bg-[#0c1210] p-4">
              <p className="font-mono text-[11px] uppercase text-[#3ee07f]">
                Implementation Details
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#d4ddd8]">
                {project.implementation}
              </p>
            </div>

            <div className="mt-5">
              <p className="font-mono text-[11px] uppercase text-[#8a9991]">
                Verified Features
              </p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-xl border border-[#a3b0a8]/15 bg-[#0c1210] p-3 text-xs text-[#d4ddd8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3ee07f]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#a3b0a8]/15 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#a3b0a8]/20 bg-[#0c1210] px-2.5 py-0.5 font-mono text-[11px] text-[#f3f1ea]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3ee07f] px-4 py-2 font-mono text-xs font-semibold text-[#0c1210] hover:bg-[#5ce895]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Open Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
