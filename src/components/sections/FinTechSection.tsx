"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, ShieldCheck } from "lucide-react";
import { FINTECH_SPECIALIZATIONS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CryptoTradingMockup } from "@/components/projects/CryptoTradingMockup";
import { cn } from "@/lib/utils";

export function FinTechSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="fintech"
      className="relative border-t border-white/[0.06] bg-[#080a11] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="FinTech Specialization"
            title="Cryptocurrency &"
            highlight="Trading Systems Engineering"
            description="Production engineering experience across exchange platforms, real-time trading terminals, copy-trading workflows, and operational dashboards."
          />

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2 font-mono text-xs text-emerald-300 lg:self-auto">
            <ShieldCheck className="h-4 w-4" />
            <span>Production Experience · Pixel Web Solutions</span>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Specialization Selector */}
          <div className="space-y-2.5 lg:col-span-5">
            {FINTECH_SPECIALIZATIONS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "w-full rounded-xl border p-4 text-left transition-all",
                    active
                      ? "workspace-card border-cyan-400/40"
                      : "border-white/[0.06] bg-[#06070b]/70 hover:border-white/15"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                      <BarChart3
                        className={cn(
                          "h-4 w-4",
                          active ? "text-cyan-400" : "text-slate-500"
                        )}
                      />
                      {item.label}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform",
                        active
                          ? "translate-x-0.5 text-cyan-400"
                          : "text-slate-600"
                      )}
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Trading Desk Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="workspace-card rounded-2xl p-4 sm:p-5 lg:col-span-7"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  Interactive Trading UI Simulation
                </p>
                <p className="text-xs text-slate-400">
                  Demonstrating Spot/Futures switching, order books &amp; WebSocket feeds
                </p>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300">
                {FINTECH_SPECIALIZATIONS[activeIdx].label}
              </span>
            </div>

            <CryptoTradingMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
