"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Eye, Layers, Sparkles, Terminal } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";
import { InteractiveTerminal } from "@/components/sections/InteractiveTerminal";
import { cn, withBasePath } from "@/lib/utils";

const XRAY_NODES = [
  { label: "Real-Time WebSockets", pos: "top-4 left-4" },
  { label: "Spot · Futures · P2P", pos: "top-4 right-4" },
  { label: "Telegram Mini Apps", pos: "bottom-16 left-4" },
  { label: "Laravel Atomic Tx", pos: "bottom-16 right-4" },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [xrayActive, setXrayActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 5, ry: px * 5 });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0c1210]/85 pt-24 pb-16 lg:pt-28"
    >
      <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column — Controlled Scale + Interactive Terminal */}
        <motion.div style={{ y: copyY }} className="min-w-0 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#3ee07f]/40 bg-[#3ee07f]/10 px-3 py-1 text-[#3ee07f]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#3ee07f]" />
              <span>~1.5 Years Experience · Open to Roles</span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#e89b3c]/35 bg-[#e89b3c]/10 px-3 py-1 text-[#e89b3c]">
              <Terminal className="h-3 w-3 shrink-0" />
              <span>Previously at Pixel Web Solutions (Jun 2025 – Nov 2026)</span>
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a3b0a8]">
            {DEVELOPER.role} · {DEVELOPER.location}
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f3f1ea] sm:text-5xl lg:text-[3.2rem] lg:leading-[1.08]">
            {DEVELOPER.name}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#c6d1cb] sm:text-base">
            {DEVELOPER.professionalSummary}
          </p>

          {/* Direct Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#crypto-tma"
              className="group inline-flex items-center gap-2 rounded-full bg-[#3ee07f] px-5 py-3 text-sm font-semibold text-[#0c1210] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#5ce895]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/10 px-5 py-3 text-sm font-semibold text-[#e89b3c] transition-colors hover:bg-[#e89b3c]/20"
            >
              <Layers className="h-4 w-4" />
              <span>Personal Apps</span>
            </a>

            <ResumeButton variant="outline" />

            <div className="flex items-center gap-2">
              <a
                href={DEVELOPER.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#a3b0a8]/30 bg-[#131c18] text-[#f3f1ea] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={DEVELOPER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#a3b0a8]/30 bg-[#131c18] text-[#f3f1ea] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-7 max-w-xl">
            <InteractiveTerminal />
          </div>
        </motion.div>

        {/* Right Column — Interactive Portrait Inspector */}
        <motion.div
          style={{ y: portraitY }}
          className="mx-auto w-full min-w-0 max-w-[400px] lg:col-span-5"
        >
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => {
              setTilt({ rx: 0, ry: 0 });
              setXrayActive(false);
            }}
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="obsidian-card relative overflow-hidden rounded-3xl p-4 transition-transform duration-200 ease-out"
          >
            <div className="mb-3 flex items-center justify-between gap-2 px-1 font-mono text-[11px]">
              <span className="text-[#3ee07f]">PORTRAIT // {DEVELOPER.initials}</span>
              <button
                type="button"
                onClick={() => setXrayActive((prev) => !prev)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] transition-colors",
                  xrayActive
                    ? "border-[#3ee07f] bg-[#3ee07f] font-semibold text-[#0c1210]"
                    : "border-[#a3b0a8]/30 bg-[#0c1210] text-[#e89b3c] hover:border-[#3ee07f]"
                )}
              >
                {xrayActive ? <Sparkles className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                <span>{xrayActive ? "Specs Active" : "Inspect Overlay"}</span>
              </button>
            </div>

            <motion.div
              initial={{ clipPath: "inset(8% 0% 8% 0% round 1rem)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 1rem)" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setXrayActive((prev) => !prev)}
              className="group relative aspect-[4/4.2] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#3ee07f]/25 bg-[#090e0c]"
            >
              <Image
                src={withBasePath(DEVELOPER.profileImage)}
                alt="Venkatesh M — Full Stack Web Developer"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                priority
                className={cn(
                  "object-cover object-top transition-all duration-500",
                  xrayActive ? "scale-[1.03] brightness-75 saturate-75" : "scale-100"
                )}
              />

              {/* Subtle X-Ray telemetry tags revealed on click/toggle */}
              {xrayActive && (
                <div className="absolute inset-0 bg-[#0c1210]/40 backdrop-blur-[1px]">
                  <div className="bg-obsidian-grid absolute inset-0 opacity-90" />
                  {XRAY_NODES.map((node) => (
                    <span
                      key={node.label}
                      className={cn(
                        "absolute rounded-full border border-[#3ee07f]/60 bg-[#0c1210]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#3ee07f] shadow-lg",
                        node.pos
                      )}
                    >
                      {node.label}
                    </span>
                  ))}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#e89b3c]/50 bg-[#0c1210]/95 px-3 py-2 font-mono text-[10px] text-[#f3f1ea]">
                    Focus: Real-Time Web · Crypto Demos · Telegram Mini Apps
                  </div>
                </div>
              )}
            </motion.div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5 font-mono text-[11px]">
              <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#0c1210] px-3 py-2">
                <p className="text-[10px] uppercase text-[#8a9991]">Prev. Tenure</p>
                <p className="mt-0.5 font-semibold text-[#f3f1ea]">Pixel Web Solutions</p>
              </div>
              <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#0c1210] px-3 py-2">
                <p className="text-[10px] uppercase text-[#8a9991]">Recognition</p>
                <p className="mt-0.5 font-semibold text-[#e89b3c]">OKR Winner Q4 &apos;25</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
