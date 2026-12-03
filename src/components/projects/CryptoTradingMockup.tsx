"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Wallet } from "lucide-react";

const PAIRS = [
  {
    symbol: "BTC/USDT",
    price: "94,280.50",
    change: "+3.42%",
    up: true,
    high: "95,120.00",
    low: "91,040.20",
    vol: "1.84B",
  },
  {
    symbol: "ETH/USDT",
    price: "3,418.90",
    change: "+2.18%",
    up: true,
    high: "3,472.00",
    low: "3,310.40",
    vol: "912.4M",
  },
  {
    symbol: "SOL/USDT",
    price: "218.45",
    change: "-0.84%",
    up: false,
    high: "224.10",
    low: "214.80",
    vol: "486.2M",
  },
];

const CANDLES = [
  { x: 14, o: 68, c: 60, h: 74, l: 57, up: true, v: 22 },
  { x: 28, o: 60, c: 64, h: 67, l: 55, up: false, v: 18 },
  { x: 42, o: 64, c: 54, h: 66, l: 50, up: true, v: 28 },
  { x: 56, o: 54, c: 46, h: 56, l: 42, up: true, v: 34 },
  { x: 70, o: 46, c: 51, h: 55, l: 43, up: false, v: 20 },
  { x: 84, o: 51, c: 41, h: 52, l: 38, up: true, v: 36 },
  { x: 98, o: 41, c: 34, h: 44, l: 31, up: true, v: 40 },
  { x: 112, o: 34, c: 39, h: 43, l: 32, up: false, v: 24 },
  { x: 126, o: 39, c: 28, h: 41, l: 25, up: true, v: 44 },
  { x: 140, o: 28, c: 24, h: 32, l: 21, up: true, v: 38 },
  { x: 154, o: 24, c: 30, h: 33, l: 22, up: false, v: 26 },
  { x: 168, o: 30, c: 19, h: 32, l: 16, up: true, v: 48 },
];

const ASKS = [
  { price: "94,298.0", amount: "0.482", depth: 78 },
  { price: "94,291.5", amount: "0.315", depth: 54 },
  { price: "94,284.0", amount: "0.194", depth: 36 },
];

const BIDS = [
  { price: "94,276.5", amount: "0.268", depth: 44 },
  { price: "94,269.0", amount: "0.512", depth: 68 },
  { price: "94,260.5", amount: "0.745", depth: 86 },
];

export function CryptoTradingMockup() {
  const [selectedPairIdx, setSelectedPairIdx] = useState(0);
  const [marketMode, setMarketMode] = useState<"Spot" | "Futures">("Spot");
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const [timeframe, setTimeframe] = useState("1H");
  const [allocation, setAllocation] = useState(50);

  const pair = PAIRS[selectedPairIdx];

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-[#050a18] text-slate-200 shadow-2xl">
      {/* Terminal Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#080f24] px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-900 p-0.5 border border-slate-800">
            {(["Spot", "Futures"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setMarketMode(mode)}
                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                  marketMode === mode
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          {marketMode === "Futures" && (
            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-300 border border-amber-500/30">
              10x Cross
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            WS Live
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">24h Vol: {pair.vol}</span>
        </div>
      </div>

      {/* Pair Switcher & Market Telemetry */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/70 px-3 py-2">
        <div className="flex items-center gap-1">
          {PAIRS.map((item, idx) => (
            <button
              key={item.symbol}
              type="button"
              onClick={() => setSelectedPairIdx(idx)}
              className={`rounded-md px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                idx === selectedPairIdx
                  ? "bg-slate-800 text-white border border-blue-500/40"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              }`}
            >
              {item.symbol}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px]">
          <span className="text-sm font-bold text-white">${pair.price}</span>
          <span
            className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-semibold ${
              pair.up
                ? "bg-emerald-500/15 text-emerald-400"
                : "bg-rose-500/15 text-rose-400"
            }`}
          >
            {pair.up ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {pair.change}
          </span>
          <span className="hidden sm:inline text-slate-400">
            H: <strong className="text-slate-200">{pair.high}</strong>
          </span>
          <span className="hidden sm:inline text-slate-400">
            L: <strong className="text-slate-200">{pair.low}</strong>
          </span>
        </div>
      </div>

      {/* Main Trading Workspace */}
      <div className="grid grid-cols-1 gap-px bg-slate-800/60 sm:grid-cols-12">
        {/* Candlestick Chart */}
        <div className="bg-[#050a18] p-3 sm:col-span-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] text-slate-400">
              {pair.symbol} · {marketMode} Chart
            </span>
            <div className="flex gap-1">
              {["15m", "1H", "4H", "1D"].map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`rounded px-1.5 py-0.5 font-mono text-[9px] ${
                    timeframe === tf
                      ? "bg-blue-500/20 text-sky-300 border border-blue-500/30"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <svg
            viewBox="0 0 185 110"
            className="h-36 w-full rounded-lg border border-slate-800/80 bg-[#040814]"
            aria-label="Candlestick price chart"
          >
            {/* Gridlines */}
            {[22, 44, 66, 88].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="185"
                y2={y}
                stroke="rgba(148,163,184,0.08)"
                strokeDasharray="2 2"
              />
            ))}
            {/* EMA curve */}
            <path
              d="M8 70 Q45 58, 86 47 T172 24"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            {/* Candlesticks + Volume */}
            {CANDLES.map((c) => {
              const top = Math.min(c.o, c.c);
              const height = Math.max(Math.abs(c.o - c.c), 3);
              const color = c.up ? "#10B981" : "#F43F5E";
              return (
                <g key={c.x}>
                  <line
                    x1={c.x}
                    y1={c.h}
                    x2={c.x}
                    y2={c.l}
                    stroke={color}
                    strokeWidth="1.2"
                  />
                  <rect
                    x={c.x - 3}
                    y={top}
                    width="6"
                    height={height}
                    rx="1"
                    fill={color}
                  />
                  <rect
                    x={c.x - 2.5}
                    y={108 - c.v * 0.35}
                    width="5"
                    height={c.v * 0.35}
                    fill={color}
                    fillOpacity="0.28"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Order Book */}
        <div className="bg-[#050a18] p-3 sm:col-span-3">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase text-slate-500">
            <span>Price</span>
            <span>Size</span>
          </div>
          <div className="space-y-1">
            {ASKS.map((ask) => (
              <div
                key={ask.price}
                className="relative flex items-center justify-between overflow-hidden rounded px-1.5 py-0.5 font-mono text-[10px]"
              >
                <div
                  className="absolute inset-y-0 right-0 bg-rose-500/15"
                  style={{ width: `${ask.depth}%` }}
                />
                <span className="relative text-rose-400">{ask.price}</span>
                <span className="relative text-slate-300">{ask.amount}</span>
              </div>
            ))}
          </div>

          <div className="my-1.5 rounded bg-slate-900/90 py-1 text-center font-mono text-[10px] font-bold text-emerald-400 border border-slate-800">
            {pair.price}
          </div>

          <div className="space-y-1">
            {BIDS.map((bid) => (
              <div
                key={bid.price}
                className="relative flex items-center justify-between overflow-hidden rounded px-1.5 py-0.5 font-mono text-[10px]"
              >
                <div
                  className="absolute inset-y-0 right-0 bg-emerald-500/15"
                  style={{ width: `${bid.depth}%` }}
                />
                <span className="relative text-emerald-400">{bid.price}</span>
                <span className="relative text-slate-300">{bid.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buy / Sell Order Ticket */}
        <div className="bg-[#050a18] p-3 sm:col-span-3">
          <div className="mb-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-900 p-0.5">
            <button
              type="button"
              onClick={() => setSide("Buy")}
              className={`rounded-md py-1 font-mono text-[10px] font-bold transition-colors ${
                side === "Buy"
                  ? "bg-emerald-500 text-slate-950"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Buy
            </button>
            <button
              type="button"
              onClick={() => setSide("Sell")}
              className={`rounded-md py-1 font-mono text-[10px] font-bold transition-colors ${
                side === "Sell"
                  ? "bg-rose-500 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Sell
            </button>
          </div>

          <div className="space-y-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-2 py-1">
              <span className="text-slate-500">Limit</span>
              <span className="text-slate-200">{pair.price}</span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-950 px-2 py-1">
              <span className="text-slate-500">Alloc</span>
              <span className="text-sky-300">{allocation}%</span>
            </div>
            <div className="grid grid-cols-4 gap-1 pt-0.5">
              {[25, 50, 75, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setAllocation(pct)}
                  className={`rounded py-0.5 text-[9px] border ${
                    allocation === pct
                      ? "border-blue-500/60 bg-blue-500/20 text-sky-300"
                      : "border-slate-800 bg-slate-900 text-slate-400"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <div
              className={`mt-1.5 rounded-lg py-1.5 text-center font-semibold ${
                side === "Buy"
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
              }`}
            >
              {side} {pair.symbol.split("/")[0]} ({marketMode})
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Summary Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-[#070d1f] px-3 py-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5 text-slate-300">
          <Wallet className="h-3.5 w-3.5 text-sky-400" />
          <span>Portfolio:</span>
          <strong className="text-white">$28,450.80</strong>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-emerald-400">PnL: +$1,482.20</span>
          <span className="hidden sm:inline-flex items-center gap-1 text-slate-400">
            <ShieldCheck className="h-3 w-3 text-blue-400" />
            Laravel Engine
          </span>
        </div>
      </div>
    </div>
  );
}
