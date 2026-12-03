"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Terminal, Activity, ShieldCheck } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon, TechLogo } from "@/components/ui/TechLogos";
import { withBasePath } from "@/lib/utils";

const FLOATING_TECH = [
  {
    key: "nextjs",
    label: "Next.js",
    sub: "App Router",
    position: "-left-6 top-8 sm:-left-10",
    delay: 0,
  },
  {
    key: "websockets",
    label: "WebSockets",
    sub: "Live Streams",
    position: "-right-4 top-14 sm:-right-10",
    delay: 0.6,
  },
  {
    key: "laravel",
    label: "Laravel",
    sub: "FinTech APIs",
    position: "-left-4 bottom-20 sm:-left-8",
    delay: 1.1,
  },
  {
    key: "react",
    label: "React.js",
    sub: "Interactive UI",
    position: "-right-4 bottom-10 sm:-right-8",
    delay: 0.4,
  },
];

export function HeroSection() {
  const [activeChip, setActiveChip] = useState<string | null>(null);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Animated Developer-Themed Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]" />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-blue-600/20 blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1.05, 0.96, 1.05], opacity: [0.25, 0.42, 0.25] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[130px]"
        />
        <div className="absolute bottom-0 left-1/3 h-[280px] w-[380px] rounded-full bg-emerald-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column — Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability + Identity */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 font-mono text-xs text-slate-300">
              <Terminal className="h-3.5 w-3.5 text-sky-400" />
              {DEVELOPER.experience} · {DEVELOPER.company}
            </span>
          </div>

          <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
              {DEVELOPER.name}
            </p>
            <span className="text-slate-600">/</span>
            <p className="font-mono text-sm font-medium text-sky-400 sm:text-base">
              {DEVELOPER.role}
            </p>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Building Digital Experiences That{" "}
            <span className="text-gradient">Make an Impact.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            {DEVELOPER.heroDescription}
          </p>

          {/* Identity Domain Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "FinTech & Crypto Platforms",
              "Real-Time Trading UIs",
              "REST APIs & WebSockets",
              "Full Stack Architecture",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1 font-mono text-[11px] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-start gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <ResumeButton variant="outline" />

            <div className="flex items-center gap-2.5 pt-0.5">
              <a
                href={DEVELOPER.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={DEVELOPER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Profile Showcase & Floating Interactive Tech Nodes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-[430px]"
        >
          {/* Outer glowing aura */}
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/25 via-violet-600/20 to-emerald-500/20 blur-2xl" />

          <div className="relative rounded-3xl glass-panel p-4 sm:p-5">
            {/* Terminal Top Chrome */}
            <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                venkatesh.dev — profile
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                <Activity className="h-3 w-3" />
                ONLINE
              </span>
            </div>

            {/* Profile Photo Frame */}
            <div className="relative aspect-[4/4.2] overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900">
              <Image
                src={withBasePath(DEVELOPER.profileImage)}
                alt="Venkatesh M — Full Stack Web Developer"
                fill
                sizes="(max-width: 768px) 100vw, 430px"
                priority
                className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040711] via-transparent to-transparent opacity-80" />

              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-slate-700/60 bg-[#050917]/85 px-3.5 py-2.5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {DEVELOPER.name}
                    </p>
                    <p className="text-xs text-slate-300">
                      {DEVELOPER.role} · {DEVELOPER.company}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-blue-500/30 bg-blue-500/15 px-2.5 py-1 font-mono text-[10px] font-medium text-sky-300">
                    <ShieldCheck className="h-3 w-3 text-emerald-400" />
                    FinTech
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom telemetry strip */}
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-2 py-2">
                <p className="font-mono text-xs font-semibold text-sky-400">1.5+ Yrs</p>
                <p className="text-[10px] text-slate-400">Experience</p>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-2 py-2">
                <p className="font-mono text-xs font-semibold text-violet-400">Full Stack</p>
                <p className="text-[10px] text-slate-400">Architecture</p>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 px-2 py-2">
                <p className="font-mono text-xs font-semibold text-emerald-400">Real-Time</p>
                <p className="text-[10px] text-slate-400">WebSockets</p>
              </div>
            </div>
          </div>

          {/* Interactive Floating Tech Nodes (Desktop / Tablet) */}
          {FLOATING_TECH.map((item) => {
            const isSelected = activeChip === item.key;
            return (
              <motion.button
                key={item.key}
                type="button"
                onClick={() =>
                  setActiveChip((prev) => (prev === item.key ? null : item.key))
                }
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 4.2,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.06 }}
                className={`absolute z-20 hidden sm:flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left backdrop-blur-xl transition-colors ${item.position} ${
                  isSelected
                    ? "border-sky-400/70 bg-slate-900/95 shadow-[0_0_25px_rgba(56,189,248,0.3)]"
                    : "border-slate-700/70 bg-[#070d1f]/88 shadow-xl hover:border-blue-500/50"
                }`}
              >
                <TechLogo logoKey={item.key} className="h-5 w-5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-white leading-tight">
                    {item.label}
                  </p>
                  <p className="font-mono text-[10px] text-slate-400 leading-tight">
                    {item.sub}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
