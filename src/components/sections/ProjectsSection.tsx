"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import {
  FEATURED_PROJECTS,
  type FeaturedProjectDetail,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { GitHubIcon } from "@/components/ui/TechLogos";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProjectDetail | null>(null);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.08] bg-[#0c0d10] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Featured Projects"
          title="Editorial Engineering"
          accent="Case Studies"
          description="Verified projects from GitHub presented in alternating editorial bands—covering the problem solved, my contributions, technical stack, and interactive concept previews."
        />

        {/* Alternating Split-Screen Editorial Bands */}
        <div className="mt-14 space-y-12">
          {FEATURED_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1;
            const allTech = [
              ...project.frontendStack,
              ...project.backendStack,
              ...project.apisAndStorage,
            ].slice(0, 6);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="editorial-panel overflow-hidden rounded-2xl p-5 sm:p-8"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  {/* Editorial Copy Column */}
                  <div
                    className={`space-y-4 lg:col-span-6 ${
                      reverse ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="text-[#c8f560]">[{project.index}]</span>
                      <span className="text-zinc-500">·</span>
                      <span className="text-zinc-300">{project.category}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#f3efe6] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {project.overview}
                    </p>

                    <div className="rounded-xl border border-white/[0.07] bg-[#0c0d10] p-4 text-xs leading-relaxed text-zinc-300">
                      <p>
                        <strong className="font-mono text-amber-300">
                          Problem:{" "}
                        </strong>
                        {project.problem}
                      </p>
                      <p className="mt-2">
                        <strong className="font-mono text-[#c8f560]">
                          Contribution:{" "}
                        </strong>
                        {project.contributions[0]}
                      </p>
                    </div>

                    <ul className="space-y-1.5">
                      {project.features.slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-zinc-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c8f560]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {allTech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-[#0c0d10] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#c8f560] px-4 py-2.5 text-xs font-semibold text-[#0c0d10] transition-transform hover:-translate-y-0.5"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Read 7-Part Case Study</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0c0d10] px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-[#c8f560]/60 hover:text-[#c8f560]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Interactive Concept Preview Column */}
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-3">
                      <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] text-zinc-500">
                        <span>{project.conceptStatus}</span>
                        <span>{project.repoName}</span>
                      </div>
                      <ProjectMockupRenderer projectId={project.id} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
