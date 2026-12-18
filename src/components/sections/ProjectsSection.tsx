"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, FolderGit2, MoveHorizontal } from "lucide-react";
import {
  DEVELOPER,
  OTHER_PERSONAL_PROJECTS,
  PERSONAL_PROJECTS,
  type PersonalProject,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectMockupRenderer } from "@/components/projects/ProjectMockupRenderer";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { GitHubIcon } from "@/components/ui/TechLogos";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<PersonalProject | null>(null);

  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mm: { revert: () => void; add: (q: string, fn: () => void) => void } | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const wrapper = pinWrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - wrapper.clientWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 12%",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        });
      });
    })();

    return () => mm?.revert();
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-slate-300/60 bg-[#f5f4ef] py-24 text-[#101b2d] sm:py-28"
    >
      <div className="bg-atelier-light-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Category B · Personal / Independent Projects"
            title="Independent Software"
            accent="Products & Builds"
            description="Personal projects developed independently—completely separate from my Pixel Web Solutions company work, spanning image processing, generative AI, cybersecurity, and healthcare."
            tone="light"
          />

          <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-medium text-[#101b2d]">
            <MoveHorizontal className="h-4 w-4 text-[#0d9488]" />
            Scroll to glide horizontally
          </span>
        </div>
      </div>

      {/* Horizontal Pinned Gallery on Desktop (lg+), clean vertical stack on Mobile/Tablet */}
      <div
        ref={pinWrapperRef}
        className="relative z-10 mt-10 overflow-hidden px-4 sm:px-6 lg:px-8"
      >
        <div
          ref={trackRef}
          className="mx-auto flex max-w-7xl flex-col gap-8 lg:max-w-none lg:flex-row lg:items-stretch lg:gap-8 lg:pr-[12vw]"
        >
          {PERSONAL_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="atelier-light-panel w-full shrink-0 overflow-hidden rounded-2xl p-6 sm:p-8 lg:w-[82vw] lg:max-w-[960px]"
            >
              <div className="grid h-full items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="rounded bg-[#16253a] px-2.5 py-0.5 font-semibold text-teal-300">
                      {project.index}
                    </span>
                    <span className="font-semibold text-[#0d9488]">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#101b2d] sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    {project.purpose}
                  </p>

                  <div className="rounded-xl border border-slate-200 bg-[#f5f4ef] p-4 text-xs leading-relaxed text-slate-700">
                    <p>
                      <strong className="font-mono text-[#101b2d]">
                        Problem:{" "}
                      </strong>
                      {project.problem}
                    </p>
                    <p className="mt-1.5">
                      <strong className="font-mono text-[#0d9488]">
                        Solution:{" "}
                      </strong>
                      {project.solution}
                    </p>
                  </div>

                  <ul className="space-y-1.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0d9488]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-[#101b2d]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#16253a] px-4 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#101b2d]"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-teal-300" />
                      <span>Technical Breakdown</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-[#101b2d] transition-colors hover:border-[#0d9488] hover:text-[#0d9488]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Contrast Dark Workspace Frame */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-[#101b2d] p-3 shadow-xl">
                    <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] text-slate-300">
                      <span className="text-teal-300">
                        Interactive Concept Preview
                      </span>
                      <span>{project.repoName}</span>
                    </div>
                    <ProjectMockupRenderer projectId={project.id} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Additional Personal Repositories Strip */}
      <div className="relative z-10 mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#0d9488]">
              Additional Personal Builds
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#101b2d]">
              More Independent Repositories
            </h3>
          </div>
          <a
            href={DEVELOPER.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-semibold text-[#101b2d] hover:border-[#0d9488] hover:text-[#0d9488]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>All Repos on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {OTHER_PERSONAL_PROJECTS.map((item) => (
            <div
              key={item.id}
              className="atelier-light-panel flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16253a] text-teal-300">
                    <FolderGit2 className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[10px] uppercase text-slate-500">
                    {item.category}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-[#101b2d]">
                  {item.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {item.githubUrl && (
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0d9488] hover:underline"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>View Source</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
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
