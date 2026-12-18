"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Terminal } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";
import { withBasePath } from "@/lib/utils";

const CODE_TABS = {
  "exchange-ws.ts": [
    { num: "01", text: "const ws = new WebSocket('wss://exchange/stream');", tone: "text-cyan-300" },
    { num: "02", text: "ws.onmessage = ({ data }) => {", tone: "text-slate-300" },
    { num: "03", text: "  const { pair, bid, ask } = JSON.parse(data);", tone: "text-indigo-300" },
    { num: "04", text: "  syncOrderBook(pair, { bid, ask });", tone: "text-emerald-300" },
    { num: "05", text: "};", tone: "text-slate-300" },
  ],
  "developer.json": [
    { num: "01", text: '{ "name": "Venkatesh M",', tone: "text-slate-300" },
    { num: "02", text: '  "role": "Full-Stack Web Developer",', tone: "text-cyan-300" },
    { num: "03", text: '  "domain": ["FinTech", "Crypto Exchanges"],', tone: "text-emerald-300" },
    { num: "04", text: '  "stack": ["React", "Next.js", "Laravel", "Node"] }', tone: "text-indigo-300" },
  ],
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<keyof typeof CODE_TABS>("exchange-ws.ts");

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle Engineering Workspace Grid & Atmospheric Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-workspace-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,#000_50%,transparent_100%)]" />
        <div className="absolute -top-28 left-1/4 h-[380px] w-[380px] rounded-full bg-cyan-500/12 blur-[130px]" />
        <div className="absolute top-1/3 right-1/6 h-[340px] w-[340px] rounded-full bg-indigo-500/14 blur-[130px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column — Developer Identity & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability & Current Domain Badge */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300">
              <Terminal className="h-3 w-3 text-cyan-400" />
              {DEVELOPER.company} · FinTech &amp; Crypto
            </span>
          </div>

          <p className="font-mono text-sm font-medium tracking-wide text-cyan-400">
            {DEVELOPER.role}
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            {DEVELOPER.name}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {DEVELOPER.heroIntro}
          </p>

          {/* Core Technology Highlights */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "React.js & Next.js",
              "Node.js & Express",
              "PHP & Laravel",
              "WebSockets & REST APIs",
              "MongoDB & MySQL",
            ].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-start gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <ResumeButton variant="outline" />

            <div className="flex items-center gap-2">
              <a
                href={DEVELOPER.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on GitHub"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={DEVELOPER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Actual Profile Frame + Interactive Code Workspace */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[440px] lg:col-span-5"
        >
          <div className="workspace-card overflow-hidden rounded-2xl p-4 sm:p-5">
            {/* Profile Frame with Subtle Animated Precision Ring */}
            <div className="relative mx-auto overflow-hidden rounded-xl border border-white/10 bg-[#070910]">
              {/* Animated Corner Scan Brackets */}
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-2.5 top-2.5 z-10 h-4 w-4 border-l-2 border-t-2 border-cyan-400/80"
              />
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 3.5, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-4 w-4 border-r-2 border-t-2 border-indigo-400/80"
              />
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 3.5, delay: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-4 w-4 border-b-2 border-l-2 border-emerald-400/80"
              />
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 3.5, delay: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-4 w-4 border-b-2 border-r-2 border-cyan-400/80"
              />

              <div className="relative aspect-[4/3.6] w-full">
                <Image
                  src={withBasePath(DEVELOPER.profileImage)}
                  alt="Venkatesh M — Full-Stack Web Developer"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Interactive Code Editor Module */}
            <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#05060a]">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-3 py-2">
                <div className="flex items-center gap-1">
                  {(Object.keys(CODE_TABS) as Array<keyof typeof CODE_TABS>).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                          activeTab === tab
                            ? "bg-cyan-400/15 text-cyan-300 border border-cyan-400/30"
                            : "text-slate-400 hover:text-slate-200 border border-transparent"
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
                <Code2 className="h-3.5 w-3.5 text-slate-500" />
              </div>

              <div className="space-y-1 p-3 font-mono text-[11px] leading-relaxed">
                {CODE_TABS[activeTab].map((line, i) => (
                  <motion.div
                    key={`${activeTab}-${line.num}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.04 }}
                    className="flex gap-3"
                  >
                    <span className="select-none text-slate-600">{line.num}</span>
                    <span className={`${line.tone} truncate`}>{line.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
