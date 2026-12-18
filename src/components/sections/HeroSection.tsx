"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Code2, Layers, Play, Terminal } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";
import { InteractiveTerminal } from "@/components/sections/InteractiveTerminal";
import { withBasePath } from "@/lib/utils";

const CODE_TO_UI_MODES = {
  "spot-orderbook": {
    file: "orderbook.tsx",
    code: [
      "const stream = useWebSocket('wss://fx/orderbook');",
      "const [spread, bids, asks] = normalizeDepth(stream);",
      "return <SpotLadder pair='BTC/USDT' spread={spread} />;",
    ],
    previewTitle: "Live Spot Order Book",
    badge: "WebSocket Active",
    rows: [
      { k: "ASK 94,291.5", v: "0.315 BTC", tone: "text-rose-300" },
      { k: "BID 94,276.5", v: "0.512 BTC", tone: "text-emerald-300" },
    ],
  },
  "copy-engine": {
    file: "copy-replicate.php",
    code: [
      "DB::transaction(function () use ($leadOrder, $followers) {",
      "  foreach ($followers as $f) $this->mirrorTrade($leadOrder, $f);",
      "});",
    ],
    previewTitle: "Copy Trade Settlement",
    badge: "Atomic DB Tx",
    rows: [
      { k: "Lead → Follower", v: "Margin Synced", tone: "text-teal-300" },
      { k: "Commission", v: "Settled Atomically", tone: "text-sky-300" },
    ],
  },
  "telegram-tma": {
    file: "tma-drawer.tsx",
    code: [
      "const init = Telegram.WebApp.initData;",
      "await verifySession(init); openTradeDrawer('LHU/USDT');",
    ],
    previewTitle: "Telegram Mini App UI",
    badge: "Mobile WebView",
    rows: [
      { k: "Auth", v: "initData Verified", tone: "text-teal-300" },
      { k: "Viewport", v: "Touch Drawer Ready", tone: "text-amber-300" },
    ],
  },
};

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 35 });
  const [workspaceTab, setWorkspaceTab] = useState<"terminal" | "code-to-ui">("code-to-ui");
  const [moduleKey, setModuleKey] = useState<keyof typeof CODE_TO_UI_MODES>("spot-orderbook");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Safe transform-only scroll choreography (opacity always 1)
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const handleHeroMouse = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  const activeModule = CODE_TO_UI_MODES[moduleKey];

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleHeroMouse}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0f1b2d] pt-24 pb-20 lg:pt-28"
    >
      {/* Brittany Chiang-inspired cursor spotlight + Lusion architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(56, 189, 248, 0.12), transparent 65%)`,
        }}
      />
      <div className="bg-dark-crosshair-grid pointer-events-none absolute inset-0 opacity-85" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div style={{ y: copyY }} className="min-w-0 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-teal-300/45 bg-teal-400/15 px-3.5 py-1 text-teal-200">
              <span className="h-2 w-2 shrink-0 rounded-full bg-teal-300" />
              <span>~1.5 Years Experience · Open to Roles</span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-400/35 bg-[#16253a] px-3 py-1 text-slate-200">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              <span>Previously at Pixel Web Solutions (Jun 2025 – Nov 2026)</span>
            </span>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-300 sm:text-sm">
            {DEVELOPER.role}
          </p>

          <h1 className="mt-2 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.35rem] lg:leading-[1.03]">
            {DEVELOPER.name}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {DEVELOPER.professionalSummary}
          </p>

          {/* Actions Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#contributions"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3.5 text-sm font-semibold text-[#0f1b2d] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
            >
              <span>Professional Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-sky-300/45 bg-sky-400/10 px-5 py-3.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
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
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-400/35 bg-[#16253a] text-slate-100 transition-colors hover:border-teal-300 hover:text-teal-300"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={DEVELOPER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Venkatesh M on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-400/35 bg-[#16253a] text-slate-100 transition-colors hover:border-teal-300 hover:text-teal-300"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Interactive Code-to-Application Workspace */}
          <div className="mt-8 max-w-2xl">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setWorkspaceTab("code-to-ui")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                    workspaceTab === "code-to-ui"
                      ? "bg-teal-300 font-semibold text-[#0f1b2d]"
                      : "border border-slate-500/40 bg-[#16253a] text-slate-300 hover:text-white"
                  }`}
                >
                  <Code2 className="h-3 w-3" />
                  <span>Code → Live Output</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWorkspaceTab("terminal")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors ${
                    workspaceTab === "terminal"
                      ? "bg-teal-300 font-semibold text-[#0f1b2d]"
                      : "border border-slate-500/40 bg-[#16253a] text-slate-300 hover:text-white"
                  }`}
                >
                  <Terminal className="h-3 w-3" />
                  <span>CLI Terminal</span>
                </button>
              </div>
              <span className="text-slate-400">Interactive Workspace</span>
            </div>

            {workspaceTab === "terminal" ? (
              <InteractiveTerminal />
            ) : (
              <div className="hud-panel overflow-hidden rounded-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-500/25 bg-[#0b1524] px-3.5 py-2 font-mono text-[10px]">
                  <div className="flex flex-wrap gap-1">
                    {(Object.keys(CODE_TO_UI_MODES) as Array<keyof typeof CODE_TO_UI_MODES>).map(
                      (k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setModuleKey(k)}
                          className={`rounded px-2 py-1 transition-colors ${
                            moduleKey === k
                              ? "bg-teal-300/20 text-teal-200 border border-teal-300/40"
                              : "text-slate-400 hover:text-white border border-transparent"
                          }`}
                        >
                          {CODE_TO_UI_MODES[k].file}
                        </button>
                      )
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-teal-300">
                    <Play className="h-2.5 w-2.5" />
                    Compiled UI
                  </span>
                </div>

                <div className="grid divide-y divide-slate-600/30 sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                  <div className="min-w-0 space-y-1 bg-[#0b1524]/70 p-3.5 font-mono text-[11px] leading-relaxed text-slate-200 sm:col-span-7">
                    {activeModule.code.map((line, i) => (
                      <p key={line} className="break-all sm:truncate">
                        <span className="mr-2.5 text-slate-500">0{i + 1}</span>
                        <span className={i === 0 ? "text-sky-300" : "text-teal-200"}>
                          {line}
                        </span>
                      </p>
                    ))}
                  </div>

                  <div className="min-w-0 p-3.5 font-mono text-[11px] sm:col-span-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">
                        {activeModule.previewTitle}
                      </span>
                      <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-[9px] text-teal-300">
                        {activeModule.badge}
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-1.5">
                      {activeModule.rows.map((r) => (
                        <div
                          key={r.k}
                          className="flex justify-between rounded bg-[#0b1524] px-2.5 py-1 text-[10px]"
                        >
                          <span className="text-slate-400">{r.k}</span>
                          <span className={r.tone}>{r.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Column — Portrait with Lusion '+' Crosshairs & 3D Tilt */}
        <motion.div
          style={{ y: photoY, scale: photoScale }}
          className="mx-auto w-full min-w-0 max-w-[420px] lg:col-span-5"
        >
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="hud-panel relative overflow-hidden rounded-3xl p-4 transition-transform duration-200 ease-out"
          >
            {/* Architectural Crosshair Corners */}
            <span className="pointer-events-none absolute left-2 top-2 font-mono text-xs text-teal-300/70">+</span>
            <span className="pointer-events-none absolute right-2 top-2 font-mono text-xs text-teal-300/70">+</span>

            <div className="mb-3 flex items-center justify-between px-3 font-mono text-[11px] text-slate-300">
              <span className="text-teal-300">VENKATESH M</span>
              <span className="text-sky-300">MADURAI, IN</span>
            </div>

            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-slate-400/25 bg-[#0b1524]">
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
              <div className="rounded-xl border border-slate-400/20 bg-[#0b1524] px-3 py-2.5">
                <p className="text-[10px] uppercase text-slate-400">
                  Prev. Employer
                </p>
                <p className="mt-0.5 font-semibold text-white">
                  Pixel Web Solutions
                </p>
              </div>
              <div className="rounded-xl border border-slate-400/20 bg-[#0b1524] px-3 py-2.5">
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
