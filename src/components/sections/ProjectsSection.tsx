"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Lock } from "lucide-react";
import { GitHubIcon } from "@/components/ui/TechLogos";
import {
  DEVELOPER,
  FEATURED_PROJECTS,
  PUBLIC_GITHUB_REPOS,
  type ProjectItem,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { ProjectModal } from "@/components/projects/ProjectModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Interactive Application"
          highlight="Engineering Showcase"
          description="Explore custom-built, interactive application UI previews representing real systems across cryptocurrency trading, MFA security, image processing, and mobile fitness."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-7"
            >
              <div>
                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                    {project.categoryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                    {!project.githubUrl && <Lock className="h-3 w-3 text-slate-500" />}
                    {project.availabilityNote}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-sky-300">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-violet-300/90">
                  {project.subtitle}
                </p>

                {/* Interactive Application Preview */}
                <div className="mt-5">
                  <ProjectMockupRenderer projectId={project.id} />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack & Actions */}
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:shadow-blue-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Project</span>
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Verified Public GitHub Repositories Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-3xl glass-panel p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Open Source on GitHub
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                Public Repositories by @Venky-github-95
              </h3>
            </div>
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-500/60 hover:text-white sm:self-auto"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Explore All Repos</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PUBLIC_GITHUB_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition-all hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <GitHubIcon className="h-4 w-4 text-slate-400 group-hover:text-sky-400" />
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                  <p className="mt-3 font-display text-sm font-semibold text-white">
                    {repo.label}
                  </p>
                  <p className="mt-1 truncate font-mono text-[11px] text-slate-400">
                    {repo.name}
                  </p>
                </div>
                <span className="mt-3 inline-block font-mono text-[10px] text-emerald-400">
                  {repo.stack}
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
