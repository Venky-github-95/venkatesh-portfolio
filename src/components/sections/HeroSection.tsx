"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";
import { HeroCanvas } from "@/components/sections/HeroCanvas";
import { InteractiveTerminal } from "@/components/sections/InteractiveTerminal";
import { withBasePath } from "@/lib/utils";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    (async () => {
      const gsapModule = await import("gsap");
      const gsap = gsapModule.default;
      if (!sectionRef.current) return;

      ctx = gsap.context(() => {
        gsap.from(".hero-stagger", {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.75,
        });
      }, sectionRef);
    })();

    return () => ctx?.revert();
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 lg:pt-28"
    >
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75" />
      <HeroCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-5 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c8f560]/35 bg-[#c8f560]/10 px-3 py-1 text-[#c8f560]">
              <span className="h-2 w-2 rounded-full bg-[#c8f560] animate-pulse" />
              Available for Full-Stack Roles
            </span>
            <span className="text-zinc-400">
              {DEVELOPER.company} · FinTech &amp; Crypto
            </span>
          </div>

          <p className="hero-stagger font-mono text-xs uppercase tracking-[0.22em] text-zinc-400 sm:text-sm">
            {DEVELOPER.role}
          </p>

          <h1 className="hero-stagger mt-2 font-display text-5xl font-bold tracking-[-0.03em] text-[#f3efe6] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.02]">
            {DEVELOPER.name}
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {DEVELOPER.heroSummary}
          </p>

          {/* Actions Row */}
          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#firefox-vip"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#c8f560] px-6 py-3.5 text-sm font-semibold text-[#0c0d10] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8f560]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <ResumeButton variant="outline" />

            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Venkatesh M on GitHub"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#13151b] text-zinc-300 transition-colors hover:border-[#c8f560]/60 hover:text-[#c8f560]"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>

            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Venkatesh M on LinkedIn"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#13151b] text-zinc-300 transition-colors hover:border-[#c8f560]/60 hover:text-[#c8f560]"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
          </div>

          {/* Interactive Developer Terminal */}
          <div className="hero-stagger mt-8 max-w-xl">
            <InteractiveTerminal />
          </div>
        </div>

        {/* Right Portrait Frame with Subtle 3D Depth */}
        <div className="hero-stagger mx-auto w-full max-w-[410px] lg:col-span-5">
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="editorial-panel relative overflow-hidden rounded-2xl p-3 transition-transform duration-200 ease-out"
          >
            <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-zinc-400">
              <span>PORTRAIT // VENKATESH_M</span>
              <span className="text-[#c8f560]">MADURAI, IN</span>
            </div>

            <div className="relative aspect-[4/4.2] overflow-hidden rounded-xl border border-white/10 bg-[#0c0d10]">
              <Image
                src={withBasePath(DEVELOPER.profileImage)}
                alt="Venkatesh M — Full-Stack Web Developer"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                priority
                className="object-cover object-top"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="rounded-lg border border-white/[0.08] bg-[#0c0d10] px-3 py-2">
                <p className="text-zinc-500">PRIMARY STACK</p>
                <p className="mt-0.5 text-[#f3efe6]">MERN · Next · Laravel</p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-[#0c0d10] px-3 py-2">
                <p className="text-zinc-500">FINTECH PLATFORM</p>
                <p className="mt-0.5 text-[#c8f560]">firefox.vip</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
