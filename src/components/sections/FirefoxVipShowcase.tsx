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
import { FIREFOX_VIP_DATA } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const PAIRS = [
  { symbol: "LHU / USDT", price: "1.4820", delta: "+6.14%", up: true, vol: "Ecosystem Token" },
  { symbol: "BTC / USDT", price: "94,280.50", delta: "+3.42%", up: true, vol: "Spot Market" },
  { symbol: "ETH / USDT", price: "3,418.90", delta: "+2.18%", up: true, vol: "Spot Market" },
];

const ORDER_BOOK_ASKS = [
  { p: "1.4865", q: "2,410", w: 72 },
  { p: "1.4840", q: "1,680", w: 54 },
  { p: "1.4825", q: "940", w: 34 },
];

const ORDER_BOOK_BIDS = [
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
      className="relative border-t border-white/[0.08] bg-[#0c0d10] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Special Platform Showcase"
            title="firefox.vip —"
            accent="Crypto Gateway & Exchange"
            description={FIREFOX_VIP_DATA.summary}
          />

          <a
            href={FIREFOX_VIP_DATA.referenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#c8f560]/40 bg-[#c8f560]/10 px-4 py-2.5 font-mono text-xs font-semibold text-[#c8f560] transition-colors hover:bg-[#c8f560] hover:text-[#0c0d10] lg:self-auto"
          >
            <span>Reference: firefox.vip</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Bespoke FinTech & Exchange Composition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="editorial-panel mt-12 overflow-hidden rounded-2xl"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] bg-[#171a22] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c8f560] font-mono text-xs font-bold text-[#0c0d10]">
                FX
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#f3efe6]">
                  firefox.vip Architecture Concept
                </p>
                <p className="font-mono text-[10px] text-zinc-400">
                  Illustrative UI of verified Personal, Business &amp; Spot modules
                </p>
              </div>
            </div>

            {/* Personal vs Business Toggle */}
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0c0d10] p-1">
              <button
                type="button"
                onClick={() => setAccountType("personal")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-xs transition-colors",
                  accountType === "personal"
                    ? "bg-[#c8f560] font-semibold text-[#0c0d10]"
                    : "text-zinc-400 hover:text-white"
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
                    ? "bg-[#c8f560] font-semibold text-[#0c0d10]"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                <Building2 className="h-3.5 w-3.5" />
                Business
              </button>
            </div>
          </div>

          {/* 3-Column FinTech Workspace */}
          <div className="grid divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: Unified Wallet / Payment Gateway Controls */}
            <div className="space-y-4 p-5 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {accountType === "personal"
                    ? "Personal Wallet Hub"
                    : "Merchant Payment Gateway"}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  <ShieldCheck className="h-3 w-3" />
                  KYC · AML · KYT
                </span>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#0c0d10] p-4">
                <p className="font-mono text-[10px] uppercase text-zinc-500">
                  {accountType === "personal"
                    ? "Unified Account Balance"
                    : "Merchant Settlement Pool"}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#f3efe6]">
                  {accountType === "personal" ? "$18,940.25" : "$84,120.00"}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#c8f560]">
                  {accountType === "personal"
                    ? "Spot + Trade Wallet + LHU Holdings"
                    : "API Key Active · Auto-Settlement Ready"}
                </p>
              </div>

              {/* Action Switcher */}
              <div className="grid grid-cols-3 gap-1.5">
                {(["Deposit", "Withdraw", "Transfer"] as const).map((act) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => setTransferAction(act)}
                    className={cn(
                      "rounded-lg border py-2 font-mono text-[11px] transition-colors",
                      transferAction === act
                        ? "border-[#c8f560]/60 bg-[#c8f560]/12 text-[#c8f560]"
                        : "border-white/10 bg-[#0c0d10] text-zinc-400 hover:text-white"
                    )}
                  >
                    {act}
                  </button>
                ))}
              </div>

              <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#0c0d10] p-3.5 text-xs">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-zinc-400">Active Flow</span>
                  <span className="text-[#f3efe6]">{transferAction}</span>
                </div>
                <p className="text-zinc-400">
                  {accountType === "business"
                    ? "Generate merchant payment links, verify KYT transaction status, and trigger Telegram webhook alerts."
                    : "Execute instant internal wallet-to-wallet transfers, deposits, withdrawals, and LHU conversions."}
                </p>
                <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-amber-300">
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Telegram Secure Sign-In &amp; Live Alerts</span>
                </div>
              </div>
            </div>

            {/* Center: Spot Trading Chart + Market Telemetry */}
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
                          ? "border-[#c8f560] bg-[#c8f560]/15 text-[#c8f560]"
                          : "border-white/10 bg-[#0c0d10] text-zinc-400 hover:text-white"
                      )}
                    >
                      {p.symbol}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[10px] text-zinc-400">
                  {activePair.vol}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <span className="font-display text-2xl font-bold text-[#f3efe6]">
                    ${activePair.price}
                  </span>
                  <span className="ml-2.5 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-xs text-emerald-300">
                    {activePair.delta}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#c8f560]">
                  <Coins className="h-3.5 w-3.5" />
                  WS Stream
                </span>
              </div>

              {/* Clean SVG Chart Composition */}
              <svg
                viewBox="0 0 260 120"
                className="mt-4 h-40 w-full rounded-xl border border-white/[0.08] bg-[#0c0d10]"
                aria-label="Spot market chart illustration"
              >
                {[25, 50, 75, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="260"
                    y2={y}
                    stroke="rgba(243,239,230,0.06)"
                    strokeDasharray="3 3"
                  />
                ))}
                <defs>
                  <linearGradient id="fx-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C8F560" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#C8F560" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 95 L28 84 L55 88 L85 68 L112 72 L145 50 L175 56 L205 34 L232 40 L260 22 L260 120 L0 120 Z"
                  fill="url(#fx-area)"
                />
                <path
                  d="M0 95 L28 84 L55 88 L85 68 L112 72 L145 50 L175 56 L205 34 L232 40 L260 22"
                  fill="none"
                  stroke="#C8F560"
                  strokeWidth="2"
                />
              </svg>

              {/* Verified Modules Strip */}
              <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px]">
                <div className="rounded-lg border border-white/[0.07] bg-[#0c0d10] px-3 py-2 text-zinc-300">
                  <ArrowLeftRight className="mb-1 h-3.5 w-3.5 text-[#c8f560]" />
                  Spot &amp; Internal Transfers
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-[#0c0d10] px-3 py-2 text-zinc-300">
                  <Send className="mb-1 h-3.5 w-3.5 text-amber-400" />
                  Telegram Auth &amp; Alerts
                </div>
              </div>
            </div>

            {/* Right: Order Book Depth */}
            <div className="flex flex-col justify-between p-5 lg:col-span-3">
              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase text-zinc-500">
                  <span>Order Book</span>
                  <span>Qty</span>
                </div>

                <div className="space-y-1">
                  {ORDER_BOOK_ASKS.map((a) => (
                    <div
                      key={a.p}
                      className="relative flex justify-between overflow-hidden rounded px-2 py-1 font-mono text-[11px]"
                    >
                      <div
                        className="absolute inset-y-0 right-0 bg-rose-500/15"
                        style={{ width: `${a.w}%` }}
                      />
                      <span className="relative text-rose-400">{a.p}</span>
                      <span className="relative text-zinc-300">{a.q}</span>
                    </div>
                  ))}
                </div>

                <div className="my-2 rounded-lg border border-white/10 bg-[#0c0d10] py-1.5 text-center font-mono text-xs font-bold text-[#c8f560]">
                  {activePair.price}
                </div>

                <div className="space-y-1">
                  {ORDER_BOOK_BIDS.map((b) => (
                    <div
                      key={b.p}
                      className="relative flex justify-between overflow-hidden rounded px-2 py-1 font-mono text-[11px]"
                    >
                      <div
                        className="absolute inset-y-0 right-0 bg-emerald-500/15"
                        style={{ width: `${b.w}%` }}
                      />
                      <span className="relative text-emerald-400">{b.p}</span>
                      <span className="relative text-zinc-300">{b.q}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#0c0d10] p-3 font-mono text-[10px] text-zinc-400">
                Built at <strong className="text-[#f3efe6]">Pixel Web Solutions</strong>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4 Verified Modules Breakdown */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FIREFOX_VIP_DATA.verifiedModules.map((mod, idx) => (
            <div
              key={mod.id}
              className="editorial-panel editorial-panel-hover rounded-xl p-5"
            >
              <span className="font-mono text-[11px] text-[#c8f560]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-[#f3efe6]">
                {mod.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {mod.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
