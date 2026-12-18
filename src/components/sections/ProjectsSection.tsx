"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Eye } from "lucide-react";
import { FEATURED_PROJECTS, type FeaturedProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { GitHubIcon } from "@/components/ui/TechLogos";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Featured Projects"
          title="Verified Full-Stack"
          highlight="Engineering Projects"
          description="Core software applications from my GitHub portfolio—each detailing the problem solved, my implementation contribution, key capabilities, and interactive UI preview."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="workspace-card workspace-card-interactive group flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.demoNote}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-cyan-300">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-indigo-300">
                  {project.tagline}
                </p>

                {/* Interactive Browser Window Preview */}
                <div className="mt-4">
                  <ProjectMockupRenderer projectId={project.id} />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Problem & Contribution */}
                <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#06070b]/80 p-3.5 text-xs leading-relaxed text-slate-300">
                  <p>
                    <strong className="font-mono text-cyan-300">Problem:</strong>{" "}
                    {project.problemSolved}
                  </p>
                  <p className="mt-1.5">
                    <strong className="font-mono text-indigo-300">
                      Contribution:
                    </strong>{" "}
                    {project.contribution}
                  </p>
                </div>

                {/* Key Features */}
                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#06070b] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:-translate-y-0.5 hover:shadow-md hover:shadow-cyan-400/25"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Detailed View</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
