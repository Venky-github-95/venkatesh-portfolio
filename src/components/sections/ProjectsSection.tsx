"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FolderGit2,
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
  { id: "pentest-tools", label: "Cybersecurity" },
  { id: "telemedicine", label: "Healthcare" },
  { id: "chatbot-ai", label: "AI Chatbot" },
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

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-stone-300 bg-[#f3f1ea] py-20 text-[#101714] sm:py-24"
    >
      <div className="bg-stone-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            eyebrow="Category B — Personal & Independent Projects"
            title="Independent"
            accent="Software Products"
            description="Domain-tailored interactive previews of personal full-stack builds verified on GitHub & Naukri—kept strictly separate from company work."
            tone="light"
          />

          <div
            role="tablist"
            aria-label="Filter personal projects"
            className="flex flex-wrap gap-1.5"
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
                    "rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors",
                    active
                      ? "border-[#101714] bg-[#101714] text-[#3ee07f]"
                      : "border-stone-300 bg-white text-[#47544d] hover:border-[#15803d] hover:text-[#15803d]"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {visibleProjects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const imageFirst = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35 }}
                className="stone-card overflow-hidden rounded-3xl p-5 sm:p-7"
              >
                <div className="grid items-start gap-7 lg:grid-cols-12">
                  <div
                    className={cn(
                      "min-w-0 space-y-3.5 lg:col-span-6",
                      imageFirst && "lg:order-2"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#101714] px-2.5 py-0.5 font-semibold text-[#3ee07f]">
                          {project.index}
                        </span>
                        <span className="font-semibold text-[#15803d]">
                          {project.repoName}
                        </span>
                      </div>
                      <span className="rounded-full bg-[#eae6da] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#b45309]">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#101714] sm:text-2xl">
                      {project.name}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#47544d]">
                      {project.purpose}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-stone-200 bg-[#f3f1ea] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#101714]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {isExpanded && (
                      <div className="space-y-2 rounded-2xl border border-stone-200 bg-[#f3f1ea] p-4 text-xs leading-relaxed text-[#47544d]">
                        <p>
                          <strong className="font-mono text-[10px] uppercase text-[#101714]">
                            Problem:{" "}
                          </strong>
                          {project.problem}
                        </p>
                        <p>
                          <strong className="font-mono text-[10px] uppercase text-[#15803d]">
                            Solution:{" "}
                          </strong>
                          {project.solution}
                        </p>
                        <p>
                          <strong className="font-mono text-[10px] uppercase text-[#b45309]">
                            Implementation:{" "}
                          </strong>
                          {project.implementation}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#101714] px-4 py-2 font-mono text-xs font-semibold text-[#3ee07f] transition-colors hover:bg-[#15803d] hover:text-white"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Inspect Full Breakdown</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((prev) =>
                            prev === project.id ? null : project.id
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#101714] hover:border-[#15803d]"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" />
                            <span>Hide Specs</span>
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
                          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#101714] hover:border-[#15803d] hover:text-[#15803d]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div
                    className={cn(
                      "min-w-0 rounded-2xl border border-stone-200 bg-[#0c1210] p-3 lg:col-span-6",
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

        {/* Archive Personal Builds */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101714] text-[#3ee07f]">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <h3 className="font-display text-lg font-bold text-[#101714]">
              Additional Personal Repositories
            </h3>
          </div>

          <div className="sibling-dim-group grid gap-4 md:grid-cols-3">
            {OTHER_PERSONAL_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="sibling-dim-item stone-card flex flex-col justify-between rounded-2xl p-5 hover:border-[#15803d]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eae6da] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#15803d]">
                      {item.category}
                    </span>
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.name} on GitHub`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-300 bg-white text-[#101714] hover:bg-[#101714] hover:text-[#3ee07f]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-[#101714]">
                    {item.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#47544d]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-stone-100 pt-3">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#f3f1ea] px-2.5 py-0.5 font-mono text-[10px] text-[#101714]"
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
