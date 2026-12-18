"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Code2, Layers, Terminal } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";
import { InteractiveTerminal } from "@/components/sections/InteractiveTerminal";
import { withBasePath } from "@/lib/utils";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [workspaceMode, setWorkspaceMode] = useState<"terminal" | "code">("terminal");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Safe transform-only scroll choreography (opacity remains 1)
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-[#16253a] via-[#182c46] to-[#1d3552] pt-24 pb-20 lg:pt-28"
    >
      <div className="bg-atelier-dark-grid pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-[400px] w-[400px] rounded-full bg-teal-400/14 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/5 h-[360px] w-[360px] rounded-full bg-sky-400/12 blur-[130px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/45 bg-teal-400/15 px-3.5 py-1 text-teal-200">
              <span className="h-2 w-2 rounded-full bg-teal-300" />
              ~1.5 Years Experience · Open to Opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/35 bg-[#101b2d] px-3 py-1 text-slate-200">
              <Terminal className="h-3.5 w-3.5 text-teal-300" />
              Previously at {DEVELOPER.company} (Jun 2025 – Nov 2026)
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-300 sm:text-sm">
            {DEVELOPER.role}
          </p>

          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-[#f5f4ef] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.03]">
            {DEVELOPER.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {DEVELOPER.professionalSummary}
          </p>

          {/* Actions Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contributions"
              className="group inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3.5 text-sm font-semibold text-[#101b2d] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            >
              <span>Professional Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-300/45 bg-sky-400/10 px-5 py-3.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
            >
              <Layers className="h-4 w-4" />
              <span>Personal Projects</span>
            </a>

            <ResumeButton variant="outline" />

            <div className="flex items-center gap-2">
              <a
                href={DEVELOPER.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-400/35 bg-[#101b2d] text-slate-100 transition-colors hover:border-teal-300 hover:text-teal-300"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={DEVELOPER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-400/35 bg-[#101b2d] text-slate-100 transition-colors hover:border-teal-300 hover:text-teal-300"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Interactive Workspace Toggle: Terminal <-> Code Preview */}
          <div className="mt-8 max-w-2xl">
            <div className="mb-2 flex items-center gap-2 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setWorkspaceMode("terminal")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${
                  workspaceMode === "terminal"
                    ? "bg-teal-300 font-semibold text-[#101b2d]"
                    : "border border-slate-500/40 bg-[#101b2d] text-slate-300 hover:text-white"
                }`}
              >
                <Terminal className="h-3 w-3" />
                <span>Interactive Terminal</span>
              </button>
              <button
                type="button"
                onClick={() => setWorkspaceMode("code")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${
                  workspaceMode === "code"
                    ? "bg-teal-300 font-semibold text-[#101b2d]"
                    : "border border-slate-500/40 bg-[#101b2d] text-slate-300 hover:text-white"
                }`}
              >
                <Code2 className="h-3 w-3" />
                <span>copy-trading.php</span>
              </button>
            </div>

            {workspaceMode === "terminal" ? (
              <InteractiveTerminal />
            ) : (
              <div className="atelier-dark-panel overflow-hidden rounded-xl p-4 font-mono text-[11px] leading-relaxed text-slate-200">
                <p className="text-slate-400">
                  {`// Pixel Web Solutions (Previous) — Atomic Replication Pattern`}
                </p>
                <p className="mt-1 text-teal-300">
                  DB::transaction(function () use ($leadOrder, $followers) {"{"}
                </p>
                <p className="pl-4 text-sky-200">
                  foreach ($followers as $follower) {"{"}
                </p>
                <p className="pl-8 text-slate-100">
                  $size = $this-&gt;calculateFollowerMargin($leadOrder, $follower);
                </p>
                <p className="pl-8 text-amber-200">
                  $this-&gt;replicateAndSettle($follower, $size);
                </p>
                <p className="pl-4 text-sky-200">{"}"}</p>
                <p className="text-teal-300">{"}"});</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Column — Real Profile Photo with Scroll Depth & Aperture */}
        <motion.div
          style={{ y: photoY, scale: photoScale }}
          className="mx-auto w-full max-w-[420px] lg:col-span-5"
        >
          <div
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="atelier-dark-panel relative overflow-hidden rounded-2xl p-3.5 transition-transform duration-200 ease-out"
          >
            <div className="mb-3 flex items-center justify-between px-1 font-mono text-[11px] text-slate-300">
              <span className="text-teal-300">VENKATESH M</span>
              <span className="text-sky-300">MADURAI, INDIA</span>
            </div>

            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-slate-400/25 bg-[#101b2d]">
              <Image
                src={withBasePath(DEVELOPER.profileImage)}
                alt="Venkatesh M — Full Stack Web Developer"
                fill
                sizes="(max-width: 768px) 100vw, 420px"
                priority
                className="object-cover object-top"
              />
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5 font-mono text-[11px]">
              <div className="rounded-xl border border-slate-400/20 bg-[#101b2d] px-3 py-2.5">
                <p className="text-[10px] uppercase text-slate-400">
                  Prev. Employer
                </p>
                <p className="mt-0.5 font-semibold text-white">
                  Pixel Web Solutions
                </p>
              </div>
              <div className="rounded-xl border border-slate-400/20 bg-[#101b2d] px-3 py-2.5">
                <p className="text-[10px] uppercase text-slate-400">
                  Achievement
                </p>
                <p className="mt-0.5 font-semibold text-teal-300">
                  OKR Winner Q4 &apos;25
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
