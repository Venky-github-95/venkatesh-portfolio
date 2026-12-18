"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  CheckCircle2,
  Code2,
  Layers,
  Laptop,
  MessageCircle,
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
  const [tmaTab, setTmaTab] = useState<"markets" | "trade" | "p2p" | "wallet">("trade");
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
      merchant: "AtlasDesk_Verified",
      rate: activeBook.p2pRateA,
      limit: "$250 – $5,000",
      method: "Bank / UPI Escrow",
    },
    {
      merchant: "ApexLiquidity",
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
        {/* PART A: MERIDIANX DEMO EXCHANGE SHOWCASE */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            eyebrow="Cryptocurrency Exchange Engineering Concept"
            title={`${CRYPTO_DEMO_CONCEPT.brandName} —`}
            accent="Multi-Market Trading Desk"
            description={CRYPTO_DEMO_CONCEPT.disclaimer}
          />

          <button
            type="button"
            onClick={() => setArchModalOpen(true)}
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#3ee07f] px-5 py-2.5 font-mono text-xs font-semibold text-[#0c1210] transition-transform hover:-translate-y-0.5 hover:bg-[#5ce895] lg:self-auto"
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
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3ee07f] font-mono text-xs font-bold text-[#0c1210]">
                MX
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#f3f1ea]">
                  {CRYPTO_DEMO_CONCEPT.brandName} Trading Terminal Preview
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
        <div className="mt-16 rounded-3xl border border-[#3ee07f]/25 bg-[#131c18]/90 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3ee07f]/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#3ee07f]">
                <MessageCircle className="h-3 w-3" />
                Web-to-Telegram Mini App Adaptation
              </span>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-[#f3f1ea]">
                Same {CRYPTO_DEMO_CONCEPT.brandName} Product Across 3 Environments
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[#a3b0a8]">
                Demonstrating how responsive desktop exchange screens and mobile workflows adapt directly into a Telegram Mini App (Telegram WebView, bottom drawers, initData session checks, and REST APIs).
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-full border border-[#a3b0a8]/20 bg-[#0c1210] p-1">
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
                    onClick={() => setDeviceMode(dev.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors",
                      active
                        ? "bg-[#3ee07f] font-semibold text-[#0c1210]"
                        : "text-[#c6d1cb] hover:text-white"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{dev.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            {/* Morphing Preview Container */}
            <div className="flex justify-center lg:col-span-7">
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className={cn(
                  "w-full overflow-hidden rounded-3xl border border-[#3ee07f]/35 bg-[#090e0c] shadow-2xl",
                  deviceMode === "desktop" ? "max-w-full" : "max-w-[340px]"
                )}
              >
                {/* Device Header */}
                {deviceMode === "telegram" ? (
                  <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#16211d] px-4 py-2.5 font-mono text-[11px]">
                    <span className="text-[#8a9991]">Close</span>
                    <div className="text-center">
                      <p className="font-bold text-[#f3f1ea]">{CRYPTO_DEMO_CONCEPT.brandName} Bot</p>
                      <p className="text-[9px] text-[#3ee07f]">Telegram Mini App</p>
                    </div>
                    <span className="rounded bg-[#3ee07f]/15 px-1.5 py-0.5 text-[9px] text-[#3ee07f]">
                      WebApp
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#131c18] px-4 py-2.5 font-mono text-[10px] text-[#a3b0a8]">
                    <span>
                      {deviceMode === "desktop"
                        ? "https://demo.meridianx.local/spot"
                        : "m.meridianx.local · Mobile WebView"}
                    </span>
                    <span className="text-[#3ee07f]">{activePair.symbol}</span>
                  </div>
                )}

                {/* Adapted Content */}
                <div className="p-4">
                  {deviceMode === "desktop" ? (
                    <div className="grid grid-cols-3 gap-2.5 font-mono text-[10px]">
                      <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3">
                        <p className="text-[#8a9991]">MARKET LIST</p>
                        {CRYPTO_DEMO_CONCEPT.pairs.map((p) => (
                          <div key={p.symbol} className="mt-1.5 flex justify-between">
                            <span className="text-[#f3f1ea]">{p.symbol.split(" ")[0]}</span>
                            <span className="text-[#3ee07f]">${p.price}</span>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3">
                        <p className="text-[#8a9991]">SPOT &amp; P2P DESK</p>
                        <p className="mt-2 font-bold text-[#f3f1ea]">${activePair.price}</p>
                        <p className="mt-1 text-[#3ee07f]">Buy / Sell Ready</p>
                      </div>
                      <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3">
                        <p className="text-[#8a9991]">WALLET &amp; TX</p>
                        <p className="mt-2 font-bold text-[#e89b3c]">$24,680 Demo</p>
                        <p className="mt-1 text-[#a3b0a8]">Synced History</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 font-mono text-[11px]">
                      {deviceMode === "telegram" && (
                        <div className="flex items-center justify-between rounded-xl border border-[#3ee07f]/25 bg-[#131c18] px-3 py-1.5 text-[10px]">
                          <span className="text-[#a3b0a8]">Telegram Auth</span>
                          <span className="text-[#3ee07f]">initData Verified</span>
                        </div>
                      )}

                      {tmaTab === "markets" && (
                        <div className="space-y-1.5">
                          {CRYPTO_DEMO_CONCEPT.pairs.map((p) => (
                            <div
                              key={p.symbol}
                              className="flex justify-between rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] px-3 py-2"
                            >
                              <span className="text-[#f3f1ea]">{p.symbol}</span>
                              <span className="text-[#3ee07f]">${p.price}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {tmaTab === "trade" && (
                        <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3">
                          <div className="flex justify-between">
                            <span className="font-bold text-[#f3f1ea]">{activePair.symbol}</span>
                            <span className="text-[#3ee07f]">${activePair.price}</span>
                          </div>
                          <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center text-[10px]">
                            <span className="rounded-full bg-[#3ee07f] py-1.5 font-semibold text-[#0c1210]">
                              Buy {activePair.name}
                            </span>
                            <span className="rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/15 py-1.5 text-[#e89b3c]">
                              Sell
                            </span>
                          </div>
                        </div>
                      )}

                      {tmaTab === "p2p" && (
                        <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 text-[10px]">
                          <p className="text-[#e89b3c]">Mobile P2P Offers ({activePair.symbol})</p>
                          <p className="mt-1 text-[#f3f1ea]">AtlasDesk_Verified · {activeBook.p2pRateA}</p>
                        </div>
                      )}

                      {tmaTab === "wallet" && (
                        <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 text-[10px]">
                          <p className="text-[#8a9991]">Demo Portfolio</p>
                          <p className="mt-1 text-base font-bold text-[#f3f1ea]">$24,680.00</p>
                          <p className="mt-1 text-[#3ee07f]">3 Recent Transactions Synced</p>
                        </div>
                      )}

                      {/* Touch Bottom Bar */}
                      <div className="grid grid-cols-4 gap-1 border-t border-[#a3b0a8]/15 pt-2 text-[9px]">
                        {(["markets", "trade", "p2p", "wallet"] as const).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setTmaTab(tab)}
                            className={cn(
                              "rounded-lg py-1.5 uppercase",
                              tmaTab === tab
                                ? "bg-[#3ee07f]/20 font-bold text-[#3ee07f]"
                                : "text-[#8a9991] hover:text-white"
                            )}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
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
                TECHNICAL ARCHITECTURE BREAKDOWN · MERIDIANX DEMO CONCEPT
              </span>
              <h3
                id="crypto-arch-title"
                className="mt-1.5 font-display text-2xl font-bold text-[#f3f1ea]"
              >
                Cryptocurrency Trading &amp; Telegram Mini App Engineering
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
