"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  CandlestickChart,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  Laptop,
  Lock,
  MessageCircle,
  MoreVertical,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from "lucide-react";
import { CRYPTO_DEMO_CONCEPT } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type DeskView = "spot" | "futures" | "p2p" | "portfolio";
type DeviceMode = "desktop" | "mobile" | "telegram";

const PAIR_BOOK_DATA: Record<
  string,
  {
    asks: { p: string; q: string; w: number }[];
    bids: { p: string; q: string; w: number }[];
    p2pRateA: string;
    p2pRateB: string;
  }
> = {
  "BTC / USDT": {
    asks: [
      { p: "94,312.00", q: "0.420", w: 72 },
      { p: "94,296.50", q: "0.310", w: 54 },
      { p: "94,284.00", q: "0.185", w: 34 },
    ],
    bids: [
      { p: "94,276.00", q: "0.265", w: 46 },
      { p: "94,262.50", q: "0.510", w: 70 },
      { p: "94,248.00", q: "0.840", w: 88 },
    ],
    p2pRateA: "94,300 USDT",
    p2pRateB: "94,340 USDT",
  },
  "ETH / USDT": {
    asks: [
      { p: "3,424.50", q: "4.120", w: 74 },
      { p: "3,421.80", q: "2.850", w: 52 },
      { p: "3,419.60", q: "1.440", w: 32 },
    ],
    bids: [
      { p: "3,418.10", q: "1.950", w: 44 },
      { p: "3,415.40", q: "3.600", w: 68 },
      { p: "3,412.20", q: "5.240", w: 86 },
    ],
    p2pRateA: "3,420 USDT",
    p2pRateB: "3,426 USDT",
  },
  "SOL / USDT": {
    asks: [
      { p: "215.10", q: "48.0", w: 70 },
      { p: "214.80", q: "31.5", w: 50 },
      { p: "214.55", q: "18.2", w: 30 },
    ],
    bids: [
      { p: "214.25", q: "24.0", w: 42 },
      { p: "214.00", q: "44.5", w: 66 },
      { p: "213.80", q: "72.0", w: 85 },
    ],
    p2pRateA: "214.50 USDT",
    p2pRateB: "214.90 USDT",
  },
};

const RECENT_TX = [
  { time: "14:22:08", type: "Spot Buy", pair: "BTC / USDT", amount: "0.024 BTC", status: "Settled" },
  { time: "14:19:41", type: "P2P Escrow", pair: "ETH / USDT", amount: "1.20 ETH", status: "Verified" },
  { time: "14:11:15", type: "Copy Mirror", pair: "SOL / USDT", amount: "12.5 SOL", status: "Synced" },
];

export function CryptoAndTmaShowcase() {
  const [pairIdx, setPairIdx] = useState(0);
  const [deskView, setDeskView] = useState<DeskView>("spot");
  const [deviceMode, setDeviceMode] = useState<DeviceMode>("telegram");
  const [appTab, setAppTab] = useState<"markets" | "trade" | "p2p" | "wallet">("trade");
  const [archModalOpen, setArchModalOpen] = useState(false);

  useEffect(() => {
    if (!archModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setArchModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [archModalOpen]);

  const activePair = CRYPTO_DEMO_CONCEPT.pairs[pairIdx];
  const activeBook =
    PAIR_BOOK_DATA[activePair.symbol] ?? PAIR_BOOK_DATA["BTC / USDT"];
  const p2pOffers = [
    {
      merchant: "Verified Escrow Desk",
      rate: activeBook.p2pRateA,
      limit: "$250 – $5,000",
      method: "Bank / UPI Escrow",
    },
    {
      merchant: "Instant P2P Desk",
      rate: activeBook.p2pRateB,
      limit: "$500 – $15,000",
      method: "Instant Settlement",
    },
  ];

  return (
    <section
      id="crypto-tma"
      className="relative z-10 border-t border-[#a3b0a8]/15 bg-[#0c1210]/95 py-20 sm:py-24"
    >
      <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* PART A: CRYPTO TRADING PLATFORM SHOWCASE */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Cryptocurrency Exchange Engineering Concept"
            title="Crypto Trading Platform —"
            accent="Multi-Market Desk"
            description={CRYPTO_DEMO_CONCEPT.disclaimer}
          />

          <button
            type="button"
            onClick={() => setArchModalOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#3ee07f] px-5 py-2.5 font-mono text-xs font-semibold text-[#0c1210] transition-transform hover:-translate-y-0.5 hover:bg-[#5ce895] lg:self-auto"
          >
            <Code2 className="h-4 w-4" />
            <span>Inspect Technical Architecture</span>
          </button>
        </div>

        {/* Demo Market Ticker Cards */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {CRYPTO_DEMO_CONCEPT.pairs.map((pair, idx) => {
            const active = idx === pairIdx;
            return (
              <button
                key={pair.symbol}
                type="button"
                onClick={() => setPairIdx(idx)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all",
                  active
                    ? "border-[#3ee07f] bg-[#131c18]"
                    : "border-[#a3b0a8]/15 bg-[#111815] hover:border-[#a3b0a8]/40"
                )}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-[#f3f1ea]">{pair.symbol}</span>
                  <span className="rounded-full bg-[#3ee07f]/15 px-2 py-0.5 text-[10px] text-[#3ee07f]">
                    {pair.delta}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-xl font-bold text-[#f3f1ea]">
                  ${pair.price}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[#8a9991]">
                  24h High ${pair.high} · Vol {pair.vol} (Demo)
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Trading Dashboard Preview */}
        <div className="obsidian-card mt-5 overflow-hidden rounded-3xl">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#a3b0a8]/15 bg-[#090e0c] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3ee07f] text-[#0c1210]">
                <CandlestickChart className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#f3f1ea]">
                  Crypto Trading Platform — Terminal Preview
                </p>
                <p className="font-mono text-[10px] text-[#e89b3c]">
                  Illustrative Demo Data · BTC / ETH / SOL
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "spot" as const, label: "Spot" },
                { id: "futures" as const, label: "Futures" },
                { id: "p2p" as const, label: "P2P Market" },
                { id: "portfolio" as const, label: "Portfolio & Tx" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDeskView(tab.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1 font-mono text-[11px] transition-colors",
                    deskView === tab.id
                      ? "border-[#3ee07f] bg-[#3ee07f] font-semibold text-[#0c1210]"
                      : "border-[#a3b0a8]/20 bg-[#131c18] text-[#c6d1cb] hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid divide-y divide-[#a3b0a8]/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Candlestick Chart + View Specific Content */}
            <div className="min-w-0 p-5 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase text-[#8a9991]">
                    Active Market ({deskView})
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#f3f1ea]">
                    {activePair.symbol} — ${activePair.price}
                  </h3>
                </div>
                <span className="rounded-full border border-[#3ee07f]/35 bg-[#3ee07f]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#3ee07f]">
                  WebSocket Price Feed UI
                </span>
              </div>

              {/* Dynamic SVG Candlestick Chart */}
              <div className="mt-4 rounded-2xl border border-[#a3b0a8]/15 bg-[#090e0c] p-3.5">
                <svg
                  viewBox="0 0 300 105"
                  className="h-44 w-full"
                  aria-label="Illustrative cryptocurrency candlestick chart"
                >
                  {[25, 50, 75].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="300"
                      y2={y}
                      stroke="rgba(163,176,168,0.12)"
                      strokeDasharray="3 3"
                    />
                  ))}
                  {activePair.candles.map((c, idx) => {
                    const x = 16 + idx * 28;
                    const bullish = c.c < c.o;
                    const top = Math.min(c.o, c.c);
                    const height = Math.max(4, Math.abs(c.c - c.o));
                    const color = bullish ? "#3EE07F" : "#E89B3C";
                    return (
                      <g key={idx}>
                        <line
                          x1={x}
                          y1={c.l}
                          x2={x}
                          y2={c.h}
                          stroke={color}
                          strokeWidth="1.5"
                        />
                        <motion.rect
                          initial={{ scaleY: 0.2 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 0.35, delay: idx * 0.03 }}
                          x={x - 5}
                          y={top}
                          width="10"
                          height={height}
                          rx="2"
                          fill={color}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {deskView === "p2p" && (
                <div className="mt-4 space-y-2">
                  <p className="font-mono text-[10px] uppercase text-[#e89b3c]">
                    P2P Escrow Marketplace Preview (Demo)
                  </p>
                  {p2pOffers.map((offer) => (
                    <div
                      key={offer.merchant}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#a3b0a8]/15 bg-[#090e0c] px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#f3f1ea]">{offer.merchant}</p>
                        <p className="font-mono text-[10px] text-[#8a9991]">{offer.method}</p>
                      </div>
                      <div className="text-right font-mono">
                        <p className="text-[#3ee07f]">{offer.rate}</p>
                        <p className="text-[10px] text-[#8a9991]">{offer.limit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {deskView === "portfolio" && (
                <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                  <div className="rounded-xl border border-[#3ee07f]/25 bg-[#090e0c] p-3">
                    <p className="text-[10px] text-[#8a9991]">DEMO PORTFOLIO EQUITY</p>
                    <p className="mt-1 text-base font-bold text-[#f3f1ea]">$24,680.00</p>
                    <p className="text-[10px] text-[#3ee07f]">Spot + Copy Mirroring</p>
                  </div>
                  <div className="rounded-xl border border-[#e89b3c]/25 bg-[#090e0c] p-3">
                    <p className="text-[10px] text-[#8a9991]">ADMIN / AUDIT SYNC</p>
                    <p className="mt-1 text-base font-bold text-[#f3f1ea]">REST + MySQL</p>
                    <p className="text-[10px] text-[#e89b3c]">Atomic Ledger Ready</p>
                  </div>
                </div>
              )}
            </div>

            {/* Order Book Depth */}
            <div className="min-w-0 p-5 lg:col-span-3">
              <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase text-[#8a9991]">
                <span>Order Book Depth</span>
                <span>Qty</span>
              </div>

              <div className="space-y-1">
                {activeBook.asks.map((a) => (
                  <div
                    key={a.p}
                    className="relative flex justify-between overflow-hidden rounded px-2 py-1 font-mono text-[11px]"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-[#e89b3c]/20"
                      style={{ width: `${a.w}%` }}
                    />
                    <span className="relative text-[#e89b3c]">{a.p}</span>
                    <span className="relative text-[#f3f1ea]">{a.q}</span>
                  </div>
                ))}
              </div>

              <div className="my-2.5 rounded-full border border-[#3ee07f]/35 bg-[#090e0c] py-1 text-center font-mono text-xs font-bold text-[#3ee07f]">
                ${activePair.price}
              </div>

              <div className="space-y-1">
                {activeBook.bids.map((b) => (
                  <div
                    key={b.p}
                    className="relative flex justify-between overflow-hidden rounded px-2 py-1 font-mono text-[11px]"
                  >
                    <div
                      className="absolute inset-y-0 right-0 bg-[#3ee07f]/20"
                      style={{ width: `${b.w}%` }}
                    />
                    <span className="relative text-[#3ee07f]">{b.p}</span>
                    <span className="relative text-[#f3f1ea]">{b.q}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Buy / Sell Interface Layout + Recent Transactions */}
            <div className="min-w-0 space-y-4 p-5 lg:col-span-3">
              <div className="rounded-2xl border border-[#a3b0a8]/15 bg-[#090e0c] p-3.5 font-mono text-[11px]">
                <p className="text-[10px] uppercase text-[#8a9991]">
                  {deskView === "futures" ? "Futures Margin Ticket" : "Buy / Sell Ticket Preview"}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  <div className="rounded-full bg-[#3ee07f] py-1.5 text-center font-semibold text-[#0c1210]">
                    Buy / Long
                  </div>
                  <div className="rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/15 py-1.5 text-center font-semibold text-[#e89b3c]">
                    Sell / Short
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 text-[10px]">
                  <div className="flex justify-between rounded bg-[#131c18] px-2.5 py-1.5">
                    <span className="text-[#8a9991]">Type</span>
                    <span className="text-[#f3f1ea]">Limit Order</span>
                  </div>
                  <div className="flex justify-between rounded bg-[#131c18] px-2.5 py-1.5">
                    <span className="text-[#8a9991]">Demo Est.</span>
                    <span className="text-[#3ee07f]">${activePair.price}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] uppercase text-[#8a9991]">
                  Recent Activity (Demo)
                </p>
                <div className="space-y-1.5">
                  {RECENT_TX.map((tx) => (
                    <div
                      key={tx.time}
                      className="flex items-center justify-between rounded-xl border border-[#a3b0a8]/10 bg-[#090e0c] px-2.5 py-2 font-mono text-[10px]"
                    >
                      <div>
                        <span className="text-[#f3f1ea]">{tx.pair}</span>
                        <span className="block text-[#8a9991]">{tx.type}</span>
                      </div>
                      <span className="text-[#3ee07f]">{tx.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART B: WEB-TO-TELEGRAM MINI APP ADAPTATION SHOWCASE */}
        <div className="mt-14 rounded-3xl border border-[#3ee07f]/25 bg-[#131c18]/90 p-5 sm:p-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3ee07f]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#3ee07f]">
                <MessageCircle className="h-3 w-3" />
                Web-to-Telegram Mini App Adaptation
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-[#f3f1ea]">
                Same Crypto Trading Platform Across 3 Views
              </h3>
              <p className="mt-1.5 text-sm text-[#a3b0a8]">
                Compare how the exact same trading platform adapts cleanly across Desktop Web, Mobile Web, and the Telegram Mini App WebView.
              </p>
            </div>

            {/* Single-row non-wrapping segmented switcher on sm+, neat stacked grid on xs */}
            <div
              role="tablist"
              aria-label="Crypto Trading Platform application viewports"
              className="grid shrink-0 grid-cols-1 gap-1.5 rounded-2xl border border-[#a3b0a8]/20 bg-[#0c1210] p-1.5 sm:inline-flex sm:flex-nowrap sm:items-center sm:rounded-full sm:p-1"
            >
              {[
                { id: "desktop" as const, label: "1. Desktop Web", icon: Laptop },
                { id: "mobile" as const, label: "2. Mobile Web", icon: Smartphone },
                { id: "telegram" as const, label: "3. Telegram Mini App", icon: MessageCircle },
              ].map((dev) => {
                const Icon = dev.icon;
                const active = deviceMode === dev.id;
                return (
                  <button
                    key={dev.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDeviceMode(dev.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 font-mono text-[11px] transition-colors sm:rounded-full sm:py-1.5",
                      active
                        ? "bg-[#3ee07f] font-semibold text-[#0c1210]"
                        : "text-[#c6d1cb] hover:text-white"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{dev.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            {/* Application View Stage */}
            <div className="flex min-w-0 justify-center lg:col-span-7">
              <div
                className={cn(
                  "w-full overflow-hidden rounded-3xl border border-[#3ee07f]/35 bg-[#090e0c] shadow-2xl transition-all duration-300",
                  deviceMode === "desktop" ? "max-w-full" : "max-w-[380px]"
                )}
              >
                {/* 1. DESKTOP WEB VIEW */}
                {deviceMode === "desktop" && (
                  <div>
                    {/* Browser Chrome */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#a3b0a8]/15 bg-[#131c18] px-4 py-2.5 font-mono text-[10px]">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#e89b3c]/75" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#3ee07f]/75" />
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#a3b0a8]/20 bg-[#090e0c] px-2.5 py-0.5 text-[#a3b0a8]">
                          <Lock className="h-2.5 w-2.5 text-[#3ee07f]" />
                          demo.crypto-trading.local/spot
                        </span>
                      </div>
                      <span className="text-[#3ee07f]">Desktop Web · {activePair.symbol}</span>
                    </div>

                    {/* Desktop App Body */}
                    <div className="grid gap-3 p-4 font-mono text-[10px] sm:grid-cols-12">
                      {/* Markets Column */}
                      <div className="space-y-1.5 rounded-2xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 sm:col-span-4">
                        <p className="text-[9px] uppercase text-[#8a9991]">Markets</p>
                        {CRYPTO_DEMO_CONCEPT.pairs.map((p, idx) => (
                          <button
                            key={p.symbol}
                            type="button"
                            onClick={() => setPairIdx(idx)}
                            className={cn(
                              "flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition-colors",
                              idx === pairIdx
                                ? "border border-[#3ee07f]/40 bg-[#3ee07f]/10 text-[#f3f1ea]"
                                : "bg-[#090e0c] text-[#a3b0a8] hover:text-white"
                            )}
                          >
                            <span>{p.symbol.split(" ")[0]}</span>
                            <span className="text-[#3ee07f]">${p.price}</span>
                          </button>
                        ))}
                        <div className="mt-2 rounded-lg border border-[#a3b0a8]/10 bg-[#090e0c] p-2">
                          <p className="text-[9px] text-[#8a9991]">Portfolio (Demo)</p>
                          <p className="mt-0.5 font-bold text-[#f3f1ea]">$24,680.00</p>
                        </div>
                      </div>

                      {/* Chart & Ticket Column */}
                      <div className="space-y-2.5 rounded-2xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 sm:col-span-5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#f3f1ea]">{activePair.symbol}</span>
                          <span className="text-[#3ee07f]">${activePair.price}</span>
                        </div>
                        <svg viewBox="0 0 180 62" className="h-16 w-full rounded-lg bg-[#090e0c] p-1" aria-label="Desktop market trend chart">
                          <path
                            d="M4 50 L28 42 L52 45 L76 31 L102 27 L128 32 L152 18 L176 12"
                            fill="none"
                            stroke="#3EE07F"
                            strokeWidth="2"
                          />
                        </svg>
                        <div className="grid grid-cols-2 gap-1.5 text-center">
                          <span className="rounded-full bg-[#3ee07f] py-1.5 font-semibold text-[#0c1210]">
                            Buy {activePair.name}
                          </span>
                          <span className="rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/15 py-1.5 font-semibold text-[#e89b3c]">
                            Sell
                          </span>
                        </div>
                      </div>

                      {/* Order Book Column */}
                      <div className="space-y-1.5 rounded-2xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 sm:col-span-3">
                        <p className="text-[9px] uppercase text-[#8a9991]">Order Book</p>
                        {activeBook.asks.slice(0, 2).map((a) => (
                          <div key={a.p} className="flex justify-between text-[#e89b3c]">
                            <span>{a.p}</span>
                            <span>{a.q}</span>
                          </div>
                        ))}
                        <div className="border-y border-[#a3b0a8]/15 py-1 text-center font-bold text-[#3ee07f]">
                          ${activePair.price}
                        </div>
                        {activeBook.bids.slice(0, 2).map((b) => (
                          <div key={b.p} className="flex justify-between text-[#3ee07f]">
                            <span>{b.p}</span>
                            <span>{b.q}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. MOBILE WEB VIEW & 3. TELEGRAM MINI APP VIEW */}
                {(deviceMode === "mobile" || deviceMode === "telegram") && (
                  <div className="font-mono text-[11px]">
                    {/* Authentic Top Platform Bar */}
                    {deviceMode === "telegram" ? (
                      <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#17231e] px-4 py-3">
                        <span className="text-[11px] font-medium text-[#a3b0a8]">Close</span>
                        <div className="text-center">
                          <p className="font-display text-xs font-bold text-[#f3f1ea]">
                            Crypto Trading Bot
                          </p>
                          <p className="text-[9px] text-[#3ee07f]">Telegram Mini App</p>
                        </div>
                        <MoreVertical className="h-4 w-4 text-[#a3b0a8]" />
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#131c18] px-4 py-2 text-[10px] text-[#a3b0a8]">
                          <span className="inline-flex items-center gap-1.5">
                            <Globe className="h-3 w-3 text-[#3ee07f]" />
                            m.crypto-trading.local
                          </span>
                          <span className="text-[#3ee07f]">Mobile Web</span>
                        </div>
                        <div className="flex items-center justify-between border-b border-[#a3b0a8]/10 bg-[#0d1512] px-4 py-2.5">
                          <span className="font-display text-xs font-bold text-[#f3f1ea]">
                            Crypto Trading Platform
                          </span>
                          <span className="rounded-full bg-[#3ee07f]/15 px-2 py-0.5 text-[9px] text-[#3ee07f]">
                            Responsive View
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3 p-4">
                      {deviceMode === "telegram" && (
                        <div className="flex items-center justify-between rounded-xl border border-[#3ee07f]/25 bg-[#131c18] px-3 py-2 text-[10px]">
                          <span className="text-[#a3b0a8]">Telegram WebApp Session</span>
                          <span className="font-semibold text-[#3ee07f]">initData Verified</span>
                        </div>
                      )}

                      {/* Markets View */}
                      {appTab === "markets" && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[10px] text-[#8a9991]">
                            <span>Live Demo Pairs</span>
                            <span>24h Change</span>
                          </div>
                          {CRYPTO_DEMO_CONCEPT.pairs.map((p, idx) => (
                            <button
                              key={p.symbol}
                              type="button"
                              onClick={() => setPairIdx(idx)}
                              className={cn(
                                "flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-colors",
                                idx === pairIdx
                                  ? "border-[#3ee07f] bg-[#131c18]"
                                  : "border-[#a3b0a8]/15 bg-[#111815]"
                              )}
                            >
                              <div>
                                <p className="font-bold text-[#f3f1ea]">{p.symbol}</p>
                                <p className="text-[10px] text-[#8a9991]">Vol {p.vol}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-[#f3f1ea]">${p.price}</p>
                                <p className="text-[10px] text-[#3ee07f]">{p.delta}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Trade View */}
                      {appTab === "trade" && (
                        <div className="space-y-3">
                          <div className="rounded-2xl border border-[#a3b0a8]/15 bg-[#131c18] p-3.5">
                            <div className="flex items-baseline justify-between">
                              <div>
                                <p className="text-[10px] text-[#8a9991]">Spot Pair (Demo)</p>
                                <p className="font-display text-sm font-bold text-[#f3f1ea]">
                                  {activePair.symbol}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-display text-base font-bold text-[#f3f1ea]">
                                  ${activePair.price}
                                </p>
                                <p className="text-[10px] text-[#3ee07f]">{activePair.delta}</p>
                              </div>
                            </div>

                            <svg
                              viewBox="0 0 260 68"
                              className="mt-2.5 h-20 w-full rounded-xl bg-[#090e0c] p-1.5"
                              aria-label="Mobile trading chart preview"
                            >
                              <path
                                d="M4 54 L36 44 L68 48 L104 34 L140 30 L176 36 L212 20 L254 12"
                                fill="none"
                                stroke="#3EE07F"
                                strokeWidth="2.2"
                              />
                            </svg>

                            {/* Compact Best Ask / Best Bid Strip */}
                            <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px]">
                              <div className="flex justify-between rounded-lg bg-[#090e0c] px-2.5 py-1.5">
                                <span className="text-[#8a9991]">Top Ask</span>
                                <span className="text-[#e89b3c]">{activeBook.asks[2].p}</span>
                              </div>
                              <div className="flex justify-between rounded-lg bg-[#090e0c] px-2.5 py-1.5">
                                <span className="text-[#8a9991]">Top Bid</span>
                                <span className="text-[#3ee07f]">{activeBook.bids[0].p}</span>
                              </div>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[11px]">
                              <span className="rounded-full bg-[#3ee07f] py-2 font-semibold text-[#0c1210]">
                                Buy {activePair.name}
                              </span>
                              <span className="rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/15 py-2 font-semibold text-[#e89b3c]">
                                Sell
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* P2P View */}
                      {appTab === "p2p" && (
                        <div className="space-y-2">
                          <p className="text-[10px] uppercase text-[#e89b3c]">
                            P2P Marketplace ({activePair.symbol})
                          </p>
                          {p2pOffers.map((offer) => (
                            <div
                              key={offer.merchant}
                              className="rounded-2xl border border-[#a3b0a8]/15 bg-[#131c18] p-3"
                            >
                              <div className="flex justify-between">
                                <span className="font-semibold text-[#f3f1ea]">{offer.merchant}</span>
                                <span className="text-[#3ee07f]">{offer.rate}</span>
                              </div>
                              <p className="mt-1 text-[10px] text-[#8a9991]">
                                {offer.limit} · {offer.method}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Wallet View */}
                      {appTab === "wallet" && (
                        <div className="space-y-2.5">
                          <div className="rounded-2xl border border-[#3ee07f]/25 bg-[#131c18] p-3.5">
                            <p className="text-[10px] text-[#8a9991]">Portfolio Equity (Demo)</p>
                            <p className="mt-1 font-display text-xl font-bold text-[#f3f1ea]">
                              $24,680.00
                            </p>
                            <p className="mt-0.5 text-[10px] text-[#3ee07f]">
                              Spot + P2P + Copy Mirroring
                            </p>
                          </div>
                          <div className="space-y-1.5">
                            {RECENT_TX.slice(0, 2).map((tx) => (
                              <div
                                key={tx.time}
                                className="flex justify-between rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] px-3 py-2 text-[10px]"
                              >
                                <span className="text-[#f3f1ea]">{tx.type} · {tx.pair}</span>
                                <span className="text-[#3ee07f]">{tx.status}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Bottom Touch Navigation Bar */}
                      <div className="grid grid-cols-4 gap-1 rounded-2xl border border-[#a3b0a8]/15 bg-[#131c18] p-1 text-[10px]">
                        {(["markets", "trade", "p2p", "wallet"] as const).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setAppTab(tab)}
                            className={cn(
                              "rounded-xl py-2 capitalize transition-colors",
                              appTab === tab
                                ? "bg-[#3ee07f] font-bold text-[#0c1210]"
                                : "text-[#8a9991] hover:text-white"
                            )}
                          >
                            {tab === "p2p" ? "P2P" : tab}
                          </button>
                        ))}
                      </div>

                      {deviceMode === "telegram" && (
                        <div className="rounded-2xl border border-[#3ee07f]/35 bg-[#3ee07f]/15 py-2.5 text-center text-[11px] font-semibold text-[#3ee07f]">
                          Telegram MainButton · Confirm {activePair.symbol} Action
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Technical Concepts Explained */}
            <div className="space-y-3 lg:col-span-5">
              {[
                {
                  icon: Layers,
                  title: "Shared Component Architecture",
                  desc: "Market cards, order book state hooks, and buy/sell workflows stay modular so Desktop Web, Mobile Web, and Telegram Mini Apps share API contracts.",
                },
                {
                  icon: Smartphone,
                  title: "Telegram WebView Ergonomics",
                  desc: "Adapted wide multi-pane tables into touch-optimized bottom drawers, compact viewport headers, and single-hand action bars inside Telegram.",
                },
                {
                  icon: ShieldCheck,
                  title: "Session Verification & REST Sync",
                  desc: "Verified Telegram session payloads cleanly with backend REST APIs to synchronize balances, P2P views, and transaction history.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#a3b0a8]/15 bg-[#0c1210] p-4"
                  >
                    <div className="flex items-center gap-2 font-display text-sm font-bold text-[#f3f1ea]">
                      <Icon className="h-4 w-4 text-[#3ee07f]" />
                      <span>{card.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#a3b0a8]">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Technical Architecture Modal */}
      <AnimatePresence>
        {archModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setArchModalOpen(false)}
            className="fixed inset-0 z-[88] flex items-center justify-center bg-[#060908]/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crypto-arch-title"
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="obsidian-card relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 text-[#f3f1ea] sm:p-8"
            >
              <button
                type="button"
                onClick={() => setArchModalOpen(false)}
                aria-label="Close architecture modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#a3b0a8]/25 bg-[#0c1210] text-[#f3f1ea] hover:border-[#3ee07f]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs text-[#3ee07f]">
                TECHNICAL ARCHITECTURE BREAKDOWN · CRYPTO TRADING PLATFORM
              </span>
              <h3
                id="crypto-arch-title"
                className="mt-1.5 font-display text-2xl font-bold text-[#f3f1ea]"
              >
                Crypto Trading Platform &amp; Telegram Mini App Engineering
              </h3>
              <p className="mt-2 text-sm text-[#a3b0a8]">
                {CRYPTO_DEMO_CONCEPT.disclaimer}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {CRYPTO_DEMO_CONCEPT.architecturePoints.map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-2xl border border-[#a3b0a8]/15 bg-[#0c1210] p-4"
                  >
                    <p className="flex items-center gap-2 font-display text-sm font-bold text-[#3ee07f]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{pt.title}</span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#c6d1cb]">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#a3b0a8]/15 pt-4 font-mono text-xs">
                <ArrowLeftRight className="h-4 w-4 text-[#e89b3c]" />
                <Wallet className="h-4 w-4 text-[#3ee07f]" />
                <span className="text-[#a3b0a8]">
                  Technologies: React.js · Next.js · PHP · Laravel · MySQL · WebSockets · REST APIs · Telegram WebApp
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
