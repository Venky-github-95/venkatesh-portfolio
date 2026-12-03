"use client";

import React, { useState } from "react";
import { Crop, FileText, Image as ImageIcon, Minimize2, Sliders, UploadCloud } from "lucide-react";

type ToolMode = "crop" | "compress" | "filters" | "pdf";

const FILTER_PRESETS = [
  { name: "Original", filter: "none" },
  { name: "Crisp", filter: "contrast(1.22) saturate(1.15)" },
  { name: "Mono", filter: "grayscale(1) contrast(1.15)" },
  { name: "Warm", filter: "sepia(0.35) saturate(1.25)" },
];

export function ImageHealerMockup() {
  const [tool, setTool] = useState<ToolMode>("crop");
  const [quality, setQuality] = useState(78);
  const [activeFilter, setActiveFilter] = useState(0);
  const [aspect, setAspect] = useState("16:9");

  const estimatedKb = Math.round(420 * (quality / 100));

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-[#050a16] text-slate-200 shadow-2xl">
      {/* Utility Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#081020] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/40">
            <ImageIcon className="h-3.5 w-3.5 text-emerald-300" />
          </span>
          <span className="font-display text-xs font-semibold text-white">
            Image Healer Studio
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
          <UploadCloud className="h-3 w-3 text-emerald-400" />
          Drop / Upload Ready
        </span>
      </div>

      {/* Tool Tabs */}
      <div className="grid grid-cols-4 gap-1 border-b border-slate-800/80 bg-[#060c1a] p-1.5">
        {[
          { id: "crop" as const, label: "Crop/Resize", icon: Crop },
          { id: "compress" as const, label: "Compress", icon: Minimize2 },
          { id: "filters" as const, label: "Filters", icon: Sliders },
          { id: "pdf" as const, label: "Img → PDF", icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          const active = tool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTool(item.id)}
              className={`flex items-center justify-center gap-1 rounded-lg py-1.5 font-mono text-[10px] transition-colors ${
                active
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Workspace Body */}
      <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-12">
        {/* Live Canvas Preview */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-[#03060f] p-3 sm:col-span-7">
          <div
            className="relative h-32 w-full overflow-hidden rounded-lg border border-slate-700/60 transition-all duration-300"
            style={{ filter: FILTER_PRESETS[activeFilter].filter }}
          >
            {/* Vector Landscape Artwork for Image Editing Preview */}
            <svg viewBox="0 0 240 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-label="Sample image canvas">
              <defs>
                <linearGradient id="ih-sky" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="55%" stopColor="#6D28D9" />
                  <stop offset="100%" stopColor="#0F766E" />
                </linearGradient>
              </defs>
              <rect width="240" height="120" fill="url(#ih-sky)" />
              <circle cx="182" cy="34" r="16" fill="#FDE68A" fillOpacity="0.85" />
              <path d="M0 95 L55 52 L110 86 L165 44 L240 92 L240 120 L0 120 Z" fill="#0F172A" fillOpacity="0.85" />
              <path d="M0 106 L80 72 L150 98 L240 76 L240 120 L0 120 Z" fill="#020617" />
            </svg>

            {tool === "crop" && (
              <div className="pointer-events-none absolute inset-3 border-2 border-dashed border-emerald-400/90 shadow-[0_0_0_9999px_rgba(2,6,23,0.45)]">
                <span className="absolute -left-1 -top-1 h-2.5 w-2.5 bg-emerald-400" />
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 bg-emerald-400" />
                <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 bg-emerald-400" />
                <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 bg-emerald-400" />
              </div>
            )}

            {tool === "pdf" && (
              <div className="absolute bottom-2 right-2 rounded bg-slate-950/90 px-2 py-0.5 font-mono text-[9px] text-emerald-300 border border-emerald-500/40">
                Page 1 / 3 Queued
              </div>
            )}
          </div>

          <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>banner_asset.png</span>
            <span className="text-emerald-400">
              {aspect} · {estimatedKb} KB
            </span>
          </div>
        </div>

        {/* Interactive Controls Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/70 p-3 sm:col-span-5">
          {tool === "crop" && (
            <div className="space-y-2.5">
              <p className="font-mono text-[10px] uppercase text-slate-400">
                Crop & Dimensions
              </p>
              <div className="grid grid-cols-3 gap-1">
                {["1:1", "4:3", "16:9"].map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspect(ratio)}
                    className={`rounded py-1 font-mono text-[10px] border ${
                      aspect === ratio
                        ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
                        : "border-slate-800 bg-slate-900 text-slate-400"
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                <div className="rounded border border-slate-800 bg-slate-900 px-2 py-1 text-slate-300">
                  W: 1280px
                </div>
                <div className="rounded border border-slate-800 bg-slate-900 px-2 py-1 text-slate-300">
                  H: 720px
                </div>
              </div>
            </div>
          )}

          {tool === "compress" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-slate-400">Quality</span>
                <span className="text-emerald-400">{quality}%</span>
              </div>
              <input
                type="range"
                min={25}
                max={95}
                value={quality}
                aria-label="Compression quality"
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
              <p className="font-mono text-[10px] text-slate-400">
                Est. Output: <strong className="text-white">{estimatedKb} KB</strong> (from 420 KB)
              </p>
            </div>
          )}

          {tool === "filters" && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase text-slate-400">
                Color Presets
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {FILTER_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setActiveFilter(idx)}
                    className={`rounded-md py-1 font-mono text-[10px] border ${
                      activeFilter === idx
                        ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
                        : "border-slate-800 bg-slate-900 text-slate-400"
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {tool === "pdf" && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase text-slate-400">
                PDF Export Stack
              </p>
              <div className="space-y-1 font-mono text-[10px] text-slate-300">
                <div className="rounded border border-slate-800 bg-slate-900 px-2 py-1">
                  01_cover_banner.png
                </div>
                <div className="rounded border border-slate-800 bg-slate-900 px-2 py-1">
                  02_invoice_scan.jpg
                </div>
              </div>
            </div>
          )}

          <div className="mt-3 rounded-lg border border-emerald-500/35 bg-emerald-500/15 py-1.5 text-center font-mono text-[10px] font-semibold text-emerald-300">
            {tool === "pdf" ? "Generate Merged PDF" : "Export Optimized Asset"}
          </div>
        </div>
      </div>
    </div>
  );
}
