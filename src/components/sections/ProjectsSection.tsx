"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Layers3,
  Maximize2,
} from "lucide-react";
import {
  OTHER_PERSONAL_PROJECTS,
  PERSONAL_PROJECTS,
  PersonalProject,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon } from "@/components/ui/TechLogos";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS = [
  { id: "all", label: "All Projects" },
  { id: "image-healer", label: "Image Utility" },
  { id: "chatbot-ai", label: "AI Chatbot" },
  { id: "pentest-tools", label: "Cybersecurity" },
  { id: "telemedicine", label: "Healthcare" },
] as const;

type FilterId = (typeof FILTER_OPTIONS)[number]["id"];

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>("all");
  const [expandedId, setExpandedId] = useState<string | null>("image-healer");
  const [selectedProject, setSelectedProject] = useState<PersonalProject | null>(null);

  const visibleProjects =
    selectedFilter === "all"
      ? PERSONAL_PROJECTS
      : PERSONAL_PROJECTS.filter((p) => p.id === selectedFilter);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="relative border-t border-slate-300/60 bg-[#f0f2fa] py-24 text-[#14151a] sm:py-28"
    >
      <div className="bg-light-crosshair-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Category B — Personal & Independent Projects"
            title="Independent"
            accent="Software Builds"
            description="Separately built personal software products verified across Naukri and GitHub — cleanly separated from Pixel Web Solutions employment work."
            tone="light"
          />

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#1a2ffb]/25 bg-white px-4 py-2 font-mono text-[11px] font-semibold text-[#1a2ffb] shadow-sm lg:self-auto">
            <Layers3 className="h-3.5 w-3.5" />
            <span>Native Vertical Scroll · Interactive Previews</span>
          </div>
        </div>

        {/* recent.design / Awwwards-style category filter pills */}
        <div
          role="tablist"
          aria-label="Filter personal projects"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = selectedFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(opt.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all",
                  active
                    ? "border-[#14151a] bg-[#14151a] text-white shadow-sm"
                    : "border-slate-300 bg-white text-slate-700 hover:border-[#1a2ffb] hover:text-[#1a2ffb]"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Native vertical showcase cards (zero GSAP pin, zero accidental navigation) */}
        <div className="mt-8 space-y-8">
          {visibleProjects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const imageFirst = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ y: 18 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4 }}
                className="editorial-light-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                {/* Architectural + markers */}
                <span className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] text-slate-300">
                  +
                </span>
                <span className="pointer-events-none absolute top-3 right-3 font-mono text-[10px] text-slate-300">
                  +
                </span>

                <div className="grid items-start gap-8 lg:grid-cols-12">
                  {/* Text Column */}
                  <div
                    className={cn(
                      "space-y-4 lg:col-span-6",
                      imageFirst && "lg:order-2"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="rounded-full bg-[#14151a] px-2.5 py-0.5 font-semibold text-teal-300">
                          {project.index}
                        </span>
                        <span className="font-semibold text-[#1a2ffb]">
                          {project.repoName}
                        </span>
                      </div>

                      <span className="rounded-full border border-slate-200 bg-[#f0f2fa] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                        Independent Build
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#14151a] sm:text-3xl">
                      {project.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                      {project.purpose}
                    </p>

                    <div className="rounded-2xl border border-slate-200 bg-[#f8f9fc] p-4">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1a2ffb]">
                        My Role &amp; Engineering Focus
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {project.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Inline expandable Problem/Solution & Implementation */}
                    {isExpanded && (
                      <div className="space-y-3 rounded-2xl border border-[#1a2ffb]/20 bg-[#f0f2fa]/80 p-4 text-xs leading-relaxed text-slate-700">
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#14151a]">
                            Problem:{" "}
                          </span>
                          {project.problem}
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#0d9488]">
                            Solution:{" "}
                          </span>
                          {project.solution}
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#1a2ffb]">
                            Implementation:{" "}
                          </span>
                          {project.implementation}
                        </div>
                      </div>
                    )}

                    {/* Action Controls — intentional button clicks only */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#14151a] px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#1a2ffb]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Inspect Full Breakdown</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-[#14151a] hover:text-[#14151a]"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" />
                            <span>Hide Architecture</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" />
                            <span>Problem &amp; Specs</span>
                          </>
                        )}
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-[#1a2ffb] hover:text-[#1a2ffb]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Interactive UI Preview Column */}
                  <div
                    className={cn(
                      "rounded-2xl border border-slate-200 bg-[#0f1b2d] p-3.5 shadow-lg lg:col-span-6",
                      imageFirst && "lg:order-1"
                    )}
                  >
                    <ProjectMockupRenderer projectId={project.id} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Other Verified Personal Projects Index (Brittany Chiang sibling-dim + recent.design launch badges) */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#14151a] text-teal-300">
                <FolderGit2 className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#14151a]">
                  Additional Verified Personal Builds
                </h3>
                <p className="font-mono text-xs text-slate-600">
                  Security, SEO, and web UI repositories listed across Naukri &amp; GitHub
                </p>
              </div>
            </div>
          </div>

          <div className="sibling-dim-group grid gap-4 md:grid-cols-3">
            {OTHER_PERSONAL_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="sibling-dim-item editorial-light-card flex flex-col justify-between rounded-2xl p-5 hover:border-[#1a2ffb]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#f0f2fa] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1a2ffb]">
                      {item.category}
                    </span>

                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.name} on GitHub`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white text-[#14151a] transition-colors hover:border-[#14151a] hover:bg-[#14151a] hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <h4 className="mt-4 font-display text-lg font-bold text-[#14151a]">
                    {item.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#f0f2fa] px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
