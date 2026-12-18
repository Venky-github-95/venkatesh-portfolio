"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Code2,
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const [accountType, setAccountType] = useState<"personal" | "business">("personal");
  const [pairIdx, setPairIdx] = useState(0);
  const [transferAction, setTransferAction] = useState<"Deposit" | "Withdraw" | "Transfer">("Transfer");
  const [viewMode, setViewMode] = useState<"ui" | "code">("ui");
  const [executionNotice, setExecutionNotice] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  // Lusion-inspired gentle perspective & elevation (opacity always stays 1)
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const frameRotateX = useTransform(scrollYProgress, [0, 1], [4, 0]);
  const frameY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  const activePair = PAIRS[pairIdx];

  const handleSimulateExecution = () => {
    const modeLabel = accountType === "personal" ? "Personal Wallet" : "Merchant Gateway";
    setExecutionNotice(
      `Simulated ${transferAction} · ${activePair.symbol} @ $${activePair.price} · ${modeLabel} · KYC/AML/KYT OK`
    );
  };

  return (
    <section
      ref={sectionRef}
      id="firefox-vip"
      className="relative border-t border-teal-400/20 bg-[#081820] py-24 sm:py-28"
    >
      <div className="bg-dark-crosshair-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            eyebrow="Featured Professional Work (Previous)"
            title="firefox.vip —"
            accent="Exchange & Payment Gateway"
            description={FIREFOX_VIP_HIGHLIGHT.overview}
          />

          <a
            href={FIREFOX_VIP_HIGHLIGHT.referenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-teal-300/45 bg-teal-400/15 px-5 py-2.5 font-mono text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-300 hover:text-[#081820] lg:self-auto"
          >
            <span>Reference: firefox.vip</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Scroll-Elevated Exchange Composition */}
        <div style={{ perspective: "1200px" }} className="mt-12">
          <motion.div
            style={{ scale: frameScale, rotateX: frameRotateX, y: frameY }}
            className="relative overflow-hidden rounded-3xl border border-teal-300/30 bg-[#0c212c] shadow-2xl"
          >
            {/* Header with rounded-full pill controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-teal-300/20 bg-[#0f2b38] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-300 font-mono text-xs font-bold text-[#081820]">
                  FX
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    firefox.vip — Trading &amp; Gateway Showcase
                  </p>
                  <p className="font-mono text-[10px] text-teal-200/80">
                    Illustrative concept representing verified Personal, Business &amp; Spot modules
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode((v) => (v === "ui" ? "code" : "ui"))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/35 bg-[#081820] px-3.5 py-1.5 font-mono text-[11px] text-teal-200 transition-colors hover:border-teal-300"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{viewMode === "ui" ? "Inspect Architecture Code" : "View Trading UI"}</span>
                </button>

                {viewMode === "ui" && (
                  <div className="flex items-center gap-1 rounded-full border border-teal-300/25 bg-[#081820] p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAccountType("personal");
                        setExecutionNotice(null);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs transition-colors",
                        accountType === "personal"
                          ? "bg-teal-300 font-semibold text-[#081820]"
                          : "text-slate-300 hover:text-white"
                      )}
                    >
                      <User className="h-3.5 w-3.5" />
                      Personal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountType("business");
                        setExecutionNotice(null);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs transition-colors",
                        accountType === "business"
                          ? "bg-teal-300 font-semibold text-[#081820]"
                          : "text-slate-300 hover:text-white"
                      )}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      Business
                    </button>
                  </div>
                )}
              </div>
            </div>

            {viewMode === "code" ? (
              <div className="space-y-2 bg-[#07151c] p-6 font-mono text-xs leading-relaxed text-slate-200">
                <p className="text-teal-300">
                  {`// firefox-gateway.ts — Unified Wallet, Spot Order Book & Compliance Architecture`}
                </p>
                <p className="text-sky-200">
                  export async function executeSpotTransfer(account: &apos;personal&apos; | &apos;business&apos;, payload: TransferInput) {"{"}
                </p>
                <p className="pl-4 text-slate-300">
                  await verifyComplianceStatus(payload.userId, [&apos;KYC&apos;, &apos;AML&apos;, &apos;KYT&apos;]);
                </p>
                <p className="pl-4 text-teal-200">
                  const ledgerTx = await laravelApi.post(&apos;/v1/wallets/atomic-transfer&apos;, {"{ account, ...payload }"});
                </p>
                <p className="pl-4 text-amber-200">
                  wsPubSub.publish(&apos;orderbook.sync&apos;, {"{ pair: 'LHU/USDT', ledgerTx }"});
                </p>
                <p className="pl-4 text-slate-300">
                  await telegramNotifier.dispatch(payload.telegramChatId, ledgerTx.summary);
                </p>
                <p className="text-sky-200">{"}"}</p>
              </div>
            ) : (
              <div className="grid divide-y divide-teal-300/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Wallet & Payment Controls */}
                <div className="space-y-4 p-5 lg:col-span-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-teal-200">
                      {accountType === "personal"
                        ? "Personal Wallet Hub"
                        : "Merchant Payment Gateway"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                      <ShieldCheck className="h-3 w-3" />
                      KYC · AML · KYT
                    </span>
                  </div>

                  <div className="rounded-2xl border border-teal-300/20 bg-[#0f2b38]/80 p-4">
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
                        onClick={() => {
                          setTransferAction(act);
                          setExecutionNotice(null);
                        }}
                        className={cn(
                          "rounded-full border py-2 font-mono text-[11px] transition-colors",
                          transferAction === act
                            ? "border-teal-300 bg-teal-300/20 font-semibold text-teal-200"
                            : "border-teal-300/20 bg-[#0f2b38]/50 text-slate-300 hover:text-white"
                        )}
                      >
                        {act}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 rounded-2xl border border-teal-300/20 bg-[#0f2b38]/50 p-3.5 text-xs">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-slate-300">Active Flow</span>
                      <span className="text-teal-300">{transferAction}</span>
                    </div>
                    <p className="text-slate-200">
                      {accountType === "business"
                        ? "Generate merchant payment links, validate KYT compliance, and trigger Telegram notifications."
                        : "Manage deposits, withdrawals, internal wallet transfers, and LHU spot conversions."}
                    </p>
                    <button
                      type="button"
                      onClick={handleSimulateExecution}
                      className="w-full rounded-full bg-teal-300 px-4 py-2 font-mono text-[11px] font-semibold text-[#081820] transition-colors hover:bg-teal-200"
                    >
                      Simulate {transferAction} ({activePair.symbol})
                    </button>
                    {executionNotice ? (
                      <div
                        role="status"
                        className="flex items-start gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/15 p-2.5 font-mono text-[10px] text-emerald-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{executionNotice}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 pt-0.5 font-mono text-[10px] text-amber-300">
                        <Link2 className="h-3.5 w-3.5" />
                        <span>Telegram Secure Sign-In &amp; Notifications</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Spot Chart */}
                <div className="p-5 lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {PAIRS.map((p, idx) => (
                        <button
                          key={p.symbol}
                          type="button"
                          onClick={() => {
                            setPairIdx(idx);
                            setExecutionNotice(null);
                          }}
                          className={cn(
                            "rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                            idx === pairIdx
                              ? "border-teal-300 bg-teal-300/20 font-semibold text-teal-200"
                              : "border-teal-300/20 bg-[#0f2b38]/50 text-slate-300 hover:text-white"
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
                      <span className="ml-2.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 font-mono text-xs text-emerald-200">
                        {activePair.delta}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-teal-300">
                      <Coins className="h-3.5 w-3.5" />
                      WebSocket Feed
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 260 120"
                    className="mt-4 h-40 w-full rounded-2xl border border-teal-300/20 bg-[#07151c]"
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
                      <linearGradient id="fx-teal-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 95 L28 84 L55 88 L85 68 L112 72 L145 50 L175 56 L205 34 L232 40 L260 22 L260 120 L0 120 Z"
                      fill="url(#fx-teal-grad)"
                    />
                    <path
                      d="M0 95 L28 84 L55 88 L85 68 L112 72 L145 50 L175 56 L205 34 L232 40 L260 22"
                      fill="none"
                      stroke="#2DD4BF"
                      strokeWidth="2"
                    />
                  </svg>

                  <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px]">
                    <div className="rounded-xl border border-teal-300/20 bg-[#0f2b38]/60 px-3 py-2 text-slate-200">
                      <ArrowLeftRight className="mb-1 h-3.5 w-3.5 text-sky-300" />
                      Spot &amp; Internal Transfers
                    </div>
                    <div className="rounded-xl border border-teal-300/20 bg-[#0f2b38]/60 px-3 py-2 text-slate-200">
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

                    <div className="my-2 rounded-full border border-teal-300/25 bg-[#0f2b38] py-1.5 text-center font-mono text-xs font-bold text-teal-200">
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

                  <div className="mt-4 rounded-2xl border border-teal-300/20 bg-[#0f2b38]/75 p-3 font-mono text-[10px] text-slate-300">
                    Prev. Tenure: <strong className="text-white">Pixel Web Solutions</strong>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        <div className="sibling-dim-group mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FIREFOX_VIP_HIGHLIGHT.modules.map((mod, idx) => (
            <div
              key={mod}
              className="sibling-dim-item rounded-2xl border border-teal-300/20 bg-[#0f2b38]/70 p-4 hover:border-teal-300/50"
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
