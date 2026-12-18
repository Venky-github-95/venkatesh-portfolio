"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Building2,
  Coins,
  Link2,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { FIREFOX_VIP_HIGHLIGHT } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const PAIRS = [
  { symbol: "LHU / USDT", price: "1.4820", delta: "+6.14%", tag: "Ecosystem Token" },
  { symbol: "BTC / USDT", price: "94,280.50", delta: "+3.42%", tag: "Spot Market" },
  { symbol: "ETH / USDT", price: "3,418.90", delta: "+2.18%", tag: "Spot Market" },
];

const ASKS = [
  { p: "1.4865", q: "2,410", w: 72 },
  { p: "1.4840", q: "1,680", w: 54 },
  { p: "1.4825", q: "940", w: 34 },
];

const BIDS = [
  { p: "1.4815", q: "1,120", w: 42 },
  { p: "1.4795", q: "2,190", w: 68 },
  { p: "1.4770", q: "3,040", w: 88 },
];

export function FirefoxVipShowcase() {
  const [accountType, setAccountType] = useState<"personal" | "business">("personal");
  const [pairIdx, setPairIdx] = useState(0);
  const [transferAction, setTransferAction] = useState<"Deposit" | "Withdraw" | "Transfer">("Transfer");

  const activePair = PAIRS[pairIdx];

  return (
    <section
      id="firefox-vip"
      className="relative border-t border-teal-500/20 bg-gradient-to-b from-[#0b222d] via-[#0c2633] to-[#0a1d28] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            eyebrow="Featured Professional Work"
            title="firefox.vip —"
            accent="Exchange & Payment Gateway"
            description={FIREFOX_VIP_HIGHLIGHT.overview}
          />

          <a
            href={FIREFOX_VIP_HIGHLIGHT.referenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-teal-300/40 bg-teal-400/15 px-4 py-2.5 font-mono text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-300 hover:text-[#0a192f] lg:self-auto"
          >
            <span>Reference: firefox.vip</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Illustrative Financial & Trading Interface Composition */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mt-12 overflow-hidden rounded-2xl border border-teal-400/25 bg-[#081923] shadow-2xl"
        >
          {/* Terminal Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-teal-400/20 bg-[#0d2836] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-300 font-mono text-xs font-bold text-[#081923]">
                FX
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  firefox.vip — Trading &amp; Payment Gateway Concept
                </p>
                <p className="font-mono text-[10px] text-teal-200/80">
                  Illustrative UI of verified Personal, Business &amp; Spot flows
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-teal-400/25 bg-[#081923] p-1">
              <button
                type="button"
                onClick={() => setAccountType("personal")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-xs transition-colors",
                  accountType === "personal"
                    ? "bg-teal-300 font-semibold text-[#081923]"
                    : "text-slate-300 hover:text-white"
                )}
              >
                <User className="h-3.5 w-3.5" />
                Personal
              </button>
              <button
                type="button"
                onClick={() => setAccountType("business")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-xs transition-colors",
                  accountType === "business"
                    ? "bg-teal-300 font-semibold text-[#081923]"
                    : "text-slate-300 hover:text-white"
                )}
              >
                <Building2 className="h-3.5 w-3.5" />
                Business
              </button>
            </div>
          </div>

          <div className="grid divide-y divide-teal-400/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Wallet & Payment Controls */}
            <div className="space-y-4 p-5 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-teal-200">
                  {accountType === "personal"
                    ? "Personal Wallet Hub"
                    : "Merchant Payment Gateway"}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-emerald-400/35 bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
                  <ShieldCheck className="h-3 w-3" />
                  KYC · AML · KYT
                </span>
              </div>

              <div className="rounded-xl border border-teal-400/20 bg-[#0d2836]/75 p-4">
                <p className="font-mono text-[10px] uppercase text-slate-300">
                  {accountType === "personal"
                    ? "Unified Balance"
                    : "Merchant Settlement"}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  {accountType === "personal" ? "$18,940.25" : "$84,120.00"}
                </p>
                <p className="mt-1 font-mono text-[11px] text-teal-300">
                  {accountType === "personal"
                    ? "Spot + Trade Wallet + LHU Holdings"
                    : "API Key Active · Auto-Settlement Ready"}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {(["Deposit", "Withdraw", "Transfer"] as const).map((act) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => setTransferAction(act)}
                    className={cn(
                      "rounded-lg border py-2 font-mono text-[11px] transition-colors",
                      transferAction === act
                        ? "border-sky-400 bg-sky-400/15 text-sky-200"
                        : "border-teal-400/20 bg-[#0d2836]/50 text-slate-300 hover:text-white"
                    )}
                  >
                    {act}
                  </button>
                ))}
              </div>

              <div className="space-y-2 rounded-xl border border-teal-400/20 bg-[#0d2836]/50 p-3.5 text-xs">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-300">Active Flow</span>
                  <span className="text-sky-300">{transferAction}</span>
                </div>
                <p className="text-slate-200">
                  {accountType === "business"
                    ? "Generate merchant payment links, validate KYT compliance, and trigger Telegram notifications."
                    : "Manage deposits, withdrawals, internal wallet transfers, and LHU spot conversions."}
                </p>
                <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-amber-300">
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Telegram Secure Sign-In &amp; Notifications</span>
                </div>
              </div>
            </div>

            {/* Spot Chart */}
            <div className="p-5 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  {PAIRS.map((p, idx) => (
                    <button
                      key={p.symbol}
                      type="button"
                      onClick={() => setPairIdx(idx)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors",
                        idx === pairIdx
                          ? "border-sky-400 bg-sky-400/15 text-sky-200"
                          : "border-teal-400/20 bg-[#0d2836]/50 text-slate-300 hover:text-white"
                      )}
                    >
                      {p.symbol}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-teal-200">
                  {activePair.tag}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-2xl font-bold text-white">
                    ${activePair.price}
                  </span>
                  <span className="ml-2.5 rounded bg-emerald-400/20 px-2 py-0.5 font-mono text-xs text-emerald-200">
                    {activePair.delta}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300">
                  <Coins className="h-3.5 w-3.5" />
                  WebSocket Feed
                </span>
              </div>

              <svg
                viewBox="0 0 260 120"
                className="mt-4 h-40 w-full rounded-xl border border-teal-400/20 bg-[#07151e]"
                aria-label="Spot market chart illustration"
              >
                {[25, 50, 75, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="260"
                    y2={y}
                    stroke="rgba(148,163,184,0.12)"
                    strokeDasharray="3 3"
                  />
                ))}
                <defs>
                  <linearGradient id="fx-teal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 95 L28 84 L55 88 L85 68 L112 72 L145 50 L175 56 L205 34 L232 40 L260 22 L260 120 L0 120 Z"
                  fill="url(#fx-teal)"
                />
                <path
                  d="M0 95 L28 84 L55 88 L85 68 L112 72 L145 50 L175 56 L205 34 L232 40 L260 22"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                />
              </svg>

              <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px]">
                <div className="rounded-lg border border-teal-400/20 bg-[#0d2836]/60 px-3 py-2 text-slate-200">
                  <ArrowLeftRight className="mb-1 h-3.5 w-3.5 text-sky-300" />
                  Spot &amp; Internal Transfers
                </div>
                <div className="rounded-lg border border-teal-400/20 bg-[#0d2836]/60 px-3 py-2 text-slate-200">
                  <Send className="mb-1 h-3.5 w-3.5 text-teal-300" />
                  Telegram Auth &amp; Alerts
                </div>
              </div>
            </div>

            {/* Order Book Depth */}
            <div className="flex flex-col justify-between p-5 lg:col-span-3">
              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase text-slate-400">
                  <span>Order Book</span>
                  <span>Qty</span>
                </div>

                <div className="space-y-1">
                  {ASKS.map((a) => (
                    <div
                      key={a.p}
                      className="relative flex justify-between overflow-hidden rounded px-2 py-1 font-mono text-[11px]"
                    >
                      <div
                        className="absolute inset-y-0 right-0 bg-rose-500/20"
                        style={{ width: `${a.w}%` }}
                      />
                      <span className="relative text-rose-300">{a.p}</span>
                      <span className="relative text-slate-200">{a.q}</span>
                    </div>
                  ))}
                </div>

                <div className="my-2 rounded-lg border border-teal-400/25 bg-[#0d2836] py-1.5 text-center font-mono text-xs font-bold text-teal-200">
                  {activePair.price}
                </div>

                <div className="space-y-1">
                  {BIDS.map((b) => (
                    <div
                      key={b.p}
                      className="relative flex justify-between overflow-hidden rounded px-2 py-1 font-mono text-[11px]"
                    >
                      <div
                        className="absolute inset-y-0 right-0 bg-emerald-500/20"
                        style={{ width: `${b.w}%` }}
                      />
                      <span className="relative text-emerald-300">{b.p}</span>
                      <span className="relative text-slate-200">{b.q}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-teal-400/20 bg-[#0d2836]/75 p-3 font-mono text-[10px] text-slate-300">
                Built at <strong className="text-white">Pixel Web Solutions</strong>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FIREFOX_VIP_HIGHLIGHT.modules.map((mod, idx) => (
            <div
              key={mod}
              className="rounded-xl border border-teal-400/20 bg-[#0d2836]/75 p-4"
            >
              <span className="font-mono text-xs text-teal-300">
                0{idx + 1}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                {mod}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
