"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowLeftRight,
  CheckCircle2,
  Database,
  Radio,
  RefreshCw,
  Smartphone,
} from "lucide-react";
import {
  PROFESSIONAL_CONTRIBUTIONS,
  type ProfessionalContribution,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

function ContributionVisualStage({
  item,
}: {
  item: ProfessionalContribution;
}) {
  const [marketMode, setMarketMode] = useState<"Spot" | "Futures">("Spot");
  const [followerCapital, setFollowerCapital] = useState(2500);
  const [wsState, setWsState] = useState<"Connected" | "Reconnecting">("Connected");
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [txLockStatus, setTxLockStatus] = useState<"Idle" | "Committed">("Idle");

  const mirroredSize = (followerCapital * 0.12).toFixed(2);
  const profitShare = (followerCapital * 0.018).toFixed(2);

  switch (item.id) {
    case "trading-platforms":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#091524] p-4 font-mono text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 pb-2.5">
            <span className="text-teal-300">Spot &amp; Futures Module</span>
            <div className="flex gap-1">
              {(["Spot", "Futures"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMarketMode(m)}
                  className={cn(
                    "rounded px-2 py-0.5 text-[10px]",
                    marketMode === m
                      ? "bg-teal-300 font-semibold text-[#091524]"
                      : "bg-[#112238] text-slate-300"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Active Mode</p>
              <p className="mt-1 font-bold text-white">{marketMode} Market</p>
            </div>
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Order Book</p>
              <p className="mt-1 font-bold text-teal-300">
                {marketMode === "Spot" ? "LHU/USDT Depth" : "10x Perp Ladder"}
              </p>
            </div>
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Execution</p>
              <p className="mt-1 font-bold text-sky-300">Limit / Market</p>
            </div>
          </div>
        </div>
      );
    case "copy-trading":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#091524] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="text-teal-300">Interactive Copy-Trade Margin Simulator</span>
            <ArrowLeftRight className="h-4 w-4 text-sky-300" />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-[11px]">
              <span className="text-slate-300">Follower Allocation</span>
              <span className="text-teal-300">${followerCapital.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={500}
              max={10000}
              step={250}
              value={followerCapital}
              aria-label="Follower allocation simulator"
              onChange={(e) => setFollowerCapital(Number(e.target.value))}
              className="w-full accent-teal-300"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg border border-teal-400/30 bg-[#112238] p-2.5">
              <p className="text-[10px] text-teal-300">MIRRORED MARGIN</p>
              <p className="mt-1 font-bold text-white">${mirroredSize} USDT</p>
            </div>
            <div className="rounded-lg border border-amber-400/30 bg-[#112238] p-2.5">
              <p className="text-[10px] text-amber-300">PROFIT-SHARE EST.</p>
              <p className="mt-1 font-bold text-white">${profitShare} Commission</p>
            </div>
          </div>
        </div>
      );
    case "websocket-arch":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#091524] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="flex items-center gap-1.5 text-teal-300">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              Pub/Sub Stream: {wsState}
            </span>
            <button
              type="button"
              onClick={() => {
                setWsState("Reconnecting");
                setTimeout(() => setWsState("Connected"), 900);
              }}
              className="inline-flex items-center gap-1 rounded bg-[#112238] px-2 py-1 text-[10px] text-sky-300 hover:bg-sky-400/20"
            >
              <RefreshCw className="h-3 w-3" />
              Test Reconnect
            </button>
          </div>
          <div className="space-y-1.5 text-[11px] text-slate-200">
            <div className="flex justify-between rounded bg-[#112238] px-3 py-1.5">
              <span>ticker.update</span>
              <span className="text-teal-300">
                {wsState === "Connected" ? "streaming" : "buffering..."}
              </span>
            </div>
            <div className="flex justify-between rounded bg-[#112238] px-3 py-1.5">
              <span>ws.heartbeat</span>
              <span className="text-amber-300">
                {wsState === "Connected" ? "ACK 200" : "exponential backoff"}
              </span>
            </div>
          </div>
        </div>
      );
    case "telegram-mini-apps":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#091524] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="flex items-center gap-1.5 text-teal-300">
              <Smartphone className="h-3.5 w-3.5" />
              Telegram WebApp Drawer Preview
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen((d) => !d)}
              className="rounded bg-teal-300/20 px-2 py-0.5 text-[10px] text-teal-200"
            >
              {drawerOpen ? "Close Drawer" : "Open Drawer"}
            </button>
          </div>
          <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-3 text-[11px]">
            <p className="text-slate-300">
              Telegram initData Auth: <span className="text-teal-300">Verified</span>
            </p>
            {drawerOpen && (
              <div className="mt-2 rounded border border-teal-400/35 bg-[#091524] p-2.5 text-teal-200">
                Quick-Action Bottom Drawer Active · Touch Optimized
              </div>
            )}
          </div>
        </div>
      );
    case "backend-atomic":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#091524] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="flex items-center gap-1.5 text-amber-300">
              <Database className="h-3.5 w-3.5" />
              Laravel Atomic DB Guard
            </span>
            <button
              type="button"
              onClick={() => {
                setTxLockStatus("Committed");
                setTimeout(() => setTxLockStatus("Idle"), 1800);
              }}
              className="rounded bg-teal-300/20 px-2 py-0.5 text-[10px] text-teal-200"
            >
              {txLockStatus === "Committed" ? "✓ Atomic Commit" : "Simulate Tx Lock"}
            </button>
          </div>
          <div className="space-y-1.5 text-[11px] text-slate-200">
            <div className="rounded bg-[#112238] px-3 py-1.5">
              DB::transaction() → Row Lock + Atomic Balance Update
            </div>
            <div className="rounded bg-[#112238] px-3 py-1.5 text-teal-300">
              Status: {txLockStatus === "Committed" ? "Zero Race Conditions (Committed)" : "Queue Workers Ready"}
            </div>
          </div>
        </div>
      );
  }
}

export function ContributionsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const manualLockedRef = useRef<boolean>(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lockScrollSpy = (lockMs = 2000) => {
    manualLockedRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      manualLockedRef.current = false;
    }, lockMs);
  };

  const selectStage = (idx: number, lockMs = 2000) => {
    lockScrollSpy(lockMs);
    setActiveIdx(idx);
  };

  // Native IntersectionObserver scroll storytelling (NO GSAP pin conflicts!)
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const nodes = Array.from(container.querySelectorAll<HTMLElement>("[data-contrib-idx]"));

    const observer = new IntersectionObserver(
      (entries) => {
        if (manualLockedRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-contrib-idx"));
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => {
      observer.disconnect();
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  const current = PROFESSIONAL_CONTRIBUTIONS[activeIdx];

  return (
    <section
      id="contributions"
      className="relative border-t border-slate-700/40 bg-[#0d1f2d] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Category A · Individual Contributions"
          title="Interactive Breakdown of"
          accent="Pixel Web Solutions Work"
          description="Scroll through or select any of my 5 verified work items—interact directly with the live simulators inside the sticky engineering stage."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div ref={listRef} className="min-w-0 space-y-4 lg:col-span-5">
            {PROFESSIONAL_CONTRIBUTIONS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  data-contrib-idx={idx}
                  type="button"
                  onClick={() => selectStage(idx, 2000)}
                  className={cn(
                    "w-full rounded-2xl border p-5 text-left transition-all",
                    active
                      ? "border-teal-300 bg-[#153147] shadow-xl"
                      : "border-slate-500/25 bg-[#0a1824] hover:border-slate-400/50"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-teal-300">
                      [{item.index}]
                    </span>
                    <Activity
                      className={cn(
                        "h-4 w-4",
                        active ? "text-teal-300" : "text-slate-500"
                      )}
                    />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">{item.context}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                    {item.developed}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div
              onPointerDown={() => lockScrollSpy(3000)}
              onFocusCapture={() => lockScrollSpy(3000)}
              className="hud-panel lg:sticky lg:top-24 rounded-3xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-500/25 pb-3.5">
                <span className="font-mono text-xs text-teal-300">
                  WORK ITEM {current.index} · PREVIOUS TENURE
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {PROFESSIONAL_CONTRIBUTIONS.map((stage, idx) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => selectStage(idx, 3000)}
                      aria-label={`Select work item ${stage.index}`}
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors",
                        idx === activeIdx
                          ? "border-teal-300 bg-teal-300 font-semibold text-[#0d1f2d]"
                          : "border-slate-500/35 bg-[#091524] text-slate-300 hover:border-teal-300/60 hover:text-white"
                      )}
                    >
                      {stage.index}
                    </button>
                  ))}
                </div>
              </div>

              <motion.div
                key={current.id}
                initial={{ y: 6 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="mt-3.5 font-display text-2xl font-bold text-white">
                  {current.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-300">
                  {current.context}
                </p>

                <div className="mt-4">
                  <ContributionVisualStage item={current} />
                </div>

                <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-500/25 bg-[#091524] p-3.5">
                    <p className="font-mono text-[11px] uppercase text-sky-300">
                      What I Developed
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {current.developed}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-500/25 bg-[#091524] p-3.5">
                    <p className="font-mono text-[11px] uppercase text-teal-300">
                      My Individual Contribution
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {current.individualContribution}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase text-slate-400">
                    Main Features
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {current.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2 rounded-lg border border-slate-500/25 bg-[#091524] p-2.5 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-300" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-slate-500/25 bg-[#091524] p-3">
                  <p className="font-mono text-[10px] uppercase text-slate-400">
                    Technical Implementation
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {current.technicalImplementation}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {current.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-500/35 bg-[#091524] px-3 py-1 font-mono text-[11px] text-teal-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
