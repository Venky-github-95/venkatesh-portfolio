"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowLeftRight,
  CheckCircle2,
  Database,
  Radio,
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
  switch (item.id) {
    case "trading-platforms":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#0b1726] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="text-teal-300">Spot &amp; Futures Trading Module</span>
            <span className="rounded bg-teal-400/15 px-2 py-0.5 text-[10px] text-teal-200">
              firefox.vip / Exchange
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Market</p>
              <p className="mt-1 font-bold text-white">Spot + Futures</p>
            </div>
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Order Book</p>
              <p className="mt-1 font-bold text-teal-300">Live Bid / Ask</p>
            </div>
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Charts</p>
              <p className="mt-1 font-bold text-sky-300">Interactive UI</p>
            </div>
          </div>
        </div>
      );
    case "copy-trading":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#0b1726] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="text-teal-300">Copy Trading Replication Flow</span>
            <ArrowLeftRight className="h-4 w-4 text-sky-300" />
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-lg border border-sky-400/30 bg-[#112238] p-3">
              <p className="text-[10px] text-sky-300">LEAD TRADER</p>
              <p className="mt-1 text-white">Executes Position</p>
            </div>
            <span className="text-center text-teal-300">→</span>
            <div className="flex-1 rounded-lg border border-teal-400/30 bg-[#112238] p-3">
              <p className="text-[10px] text-teal-300">REPLICATION ENGINE</p>
              <p className="mt-1 text-white">Margin &amp; Ratio Calc</p>
            </div>
            <span className="text-center text-teal-300">→</span>
            <div className="flex-1 rounded-lg border border-amber-400/30 bg-[#112238] p-3">
              <p className="text-[10px] text-amber-300">SETTLEMENT</p>
              <p className="mt-1 text-white">Profit-Share Split</p>
            </div>
          </div>
        </div>
      );
    case "websocket-arch":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#0b1726] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="flex items-center gap-1.5 text-teal-300">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              Pub/Sub WebSocket Stream
            </span>
            <span className="text-sky-300">Heartbeat Active</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-slate-200">
            <div className="flex justify-between rounded bg-[#112238] px-3 py-1.5">
              <span>ticker.update</span>
              <span className="text-teal-300">low-latency sync</span>
            </div>
            <div className="flex justify-between rounded bg-[#112238] px-3 py-1.5">
              <span>orderbook.match</span>
              <span className="text-sky-300">Pub/Sub event</span>
            </div>
            <div className="flex justify-between rounded bg-[#112238] px-3 py-1.5">
              <span>ws.heartbeat / reconnect</span>
              <span className="text-amber-300">auto-recovery</span>
            </div>
          </div>
        </div>
      );
    case "telegram-mini-apps":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#0b1726] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="flex items-center gap-1.5 text-teal-300">
              <Smartphone className="h-3.5 w-3.5" />
              Telegram Mini App (TMA)
            </span>
            <span className="text-sky-300">Mobile-First WebView</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Navigation</p>
              <p className="mt-1 text-white">Optimized Drawers</p>
            </div>
            <div className="rounded-lg border border-slate-700/60 bg-[#112238] p-2.5">
              <p className="text-slate-400">Security</p>
              <p className="mt-1 text-teal-300">Session Auth</p>
            </div>
          </div>
        </div>
      );
    case "backend-atomic":
      return (
        <div className="space-y-3 rounded-xl border border-slate-500/30 bg-[#0b1726] p-4 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-2.5">
            <span className="flex items-center gap-1.5 text-amber-300">
              <Database className="h-3.5 w-3.5" />
              Laravel APIs &amp; Atomic Transactions
            </span>
            <span className="text-teal-300">Race-Condition Safe</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-slate-200">
            <div className="rounded bg-[#112238] px-3 py-1.5">
              DB::transaction() → Atomic wallet &amp; ledger mutations
            </div>
            <div className="rounded bg-[#112238] px-3 py-1.5">
              Queue Workers → Async settlement &amp; multi-DB routing
            </div>
          </div>
        </div>
      );
  }
}

export function ContributionsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mm: { revert: () => void; add: (q: string, fn: () => void) => void } | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      if (!sectionRef.current) return;

      mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".contrib-trigger-item");
        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 52%",
            end: "bottom 48%",
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });
        });
      });
    })();

    return () => mm?.revert();
  }, []);

  const current = PROFESSIONAL_CONTRIBUTIONS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="contributions"
      className="relative border-t border-slate-700/40 bg-[#122338] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Category A · Individual Contributions"
          title="Scroll-Driven Breakdown of"
          accent="Pixel Web Solutions Work"
          description="As you scroll through (or click) each of the 5 verified work items, the right-hand architecture stage updates live to reflect that system."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Scroll-Synced Step List */}
          <div className="space-y-4 lg:col-span-5">
            {PROFESSIONAL_CONTRIBUTIONS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "contrib-trigger-item w-full rounded-2xl border p-5 text-left transition-all",
                    active
                      ? "border-teal-300 bg-[#18304d] shadow-xl"
                      : "border-slate-500/25 bg-[#101d30] hover:border-slate-400/50"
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

          {/* Sticky Interactive Architecture Stage */}
          <div className="lg:col-span-7">
            <motion.div
              key={current.id}
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.25 }}
              className="atelier-dark-panel lg:sticky lg:top-24 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-500/25 pb-4">
                <span className="font-mono text-xs text-teal-300">
                  CONTRIBUTION {current.index} · PIXEL WEB SOLUTIONS (PREVIOUS)
                </span>
                <span className="rounded-md border border-teal-300/35 bg-teal-400/10 px-2.5 py-0.5 font-mono text-[11px] text-teal-200">
                  Verified Resume Work
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {current.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-300">
                {current.context}
              </p>

              <div className="mt-5">
                <ContributionVisualStage item={current} />
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-500/25 bg-[#0e1b2d] p-4">
                  <p className="font-mono text-[11px] uppercase text-sky-300">
                    What I Developed
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {current.developed}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-500/25 bg-[#0e1b2d] p-4">
                  <p className="font-mono text-[11px] uppercase text-teal-300">
                    My Individual Contribution
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {current.individualContribution}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase text-slate-400">
                  Main Features
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {current.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-start gap-2 rounded-lg border border-slate-500/25 bg-[#0e1b2d] p-2.5 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-300" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-500/25 bg-[#0e1b2d] p-3.5">
                <p className="font-mono text-[10px] uppercase text-slate-400">
                  Technical Implementation
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  {current.technicalImplementation}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {current.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-500/35 bg-[#0e1b2d] px-2.5 py-1 font-mono text-[11px] text-teal-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
