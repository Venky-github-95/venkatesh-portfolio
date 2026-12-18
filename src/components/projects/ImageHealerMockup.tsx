"use client";

import React, { useState } from "react";
import {
  Crop,
  FileText,
  Image as ImageIcon,
  Minimize2,
  Sliders,
  SplitSquareHorizontal,
} from "lucide-react";

type ToolMode = "crop" | "compress" | "filters" | "pdf";

const FILTER_PRESETS = [
  { name: "Original", filter: "none" },
  { name: "Crisp", filter: "contrast(1.22) saturate(1.18)" },
  { name: "Mono", filter: "grayscale(1) contrast(1.15)" },
  { name: "Warm", filter: "sepia(0.35) saturate(1.25)" },
];

export function ImageHealerMockup() {
  const [tool, setTool] = useState<ToolMode>("crop");
  const [quality, setQuality] = useState(78);
  const [activeFilter, setActiveFilter] = useState(1);
  const [splitCompare, setSplitCompare] = useState(true);

  const estimatedKb = Math.round(420 * (quality / 100));

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#3ee07f]/25 bg-[#0c1210] text-[#f3f1ea]">
      {/* Utility Header */}
      <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#131c18] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#3ee07f]/40 bg-[#3ee07f]/15">
            <ImageIcon className="h-3.5 w-3.5 text-[#3ee07f]" />
          </span>
          <span className="font-display text-xs font-semibold">
            Image Healer · PHP/MySQL Studio
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSplitCompare((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#e89b3c]"
        >
          <SplitSquareHorizontal className="h-3 w-3" />
          <span>{splitCompare ? "Before / After On" : "Compare View"}</span>
        </button>
      </div>

      {/* Tool Modules */}
      <div className="grid grid-cols-4 gap-1 border-b border-[#a3b0a8]/15 bg-[#090e0c] p-1.5">
        {[
          { id: "crop" as const, label: "Crop", icon: Crop },
          { id: "compress" as const, label: "Resize", icon: Minimize2 },
          { id: "filters" as const, label: "Filters", icon: Sliders },
          { id: "pdf" as const, label: "Img→PDF", icon: FileText },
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
                  ? "border border-[#3ee07f]/50 bg-[#3ee07f]/20 text-[#3ee07f]"
                  : "border border-transparent text-[#8a9991] hover:text-white"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Workspace Body */}
      <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-12">
        <div className="relative overflow-hidden rounded-xl border border-[#a3b0a8]/15 bg-[#070b09] p-2.5 sm:col-span-7">
          <div className="relative h-32 w-full overflow-hidden rounded-lg">
            {/* Base Original Layer */}
            <svg viewBox="0 0 240 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-label="Sample image processing preview">
              <defs>
                <linearGradient id="ih-botanical" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#14532D" />
                  <stop offset="60%" stopColor="#0C1210" />
                  <stop offset="100%" stopColor="#92400E" />
                </linearGradient>
              </defs>
              <rect width="240" height="120" fill="url(#ih-botanical)" />
              <circle cx="176" cy="36" r="15" fill="#E89B3C" fillOpacity="0.85" />
              <path d="M0 94 L62 50 L118 82 L175 44 L240 90 L240 120 L0 120 Z" fill="#131C18" />
            </svg>

            {/* Processed Overlay Half for Before/After Visual */}
            <div
              className="absolute inset-y-0 right-0 overflow-hidden"
              style={{
                width: splitCompare ? "52%" : "100%",
                filter: FILTER_PRESETS[activeFilter].filter,
              }}
            >
              <svg viewBox="0 0 240 120" className="h-full w-[240%] max-w-none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="240" height="120" fill="#15803D" />
                <circle cx="176" cy="36" r="15" fill="#3EE07F" fillOpacity="0.9" />
                <path d="M0 94 L62 50 L118 82 L175 44 L240 90 L240 120 L0 120 Z" fill="#0C1210" />
              </svg>
            </div>

            {splitCompare && (
              <div className="pointer-events-none absolute inset-y-0 left-[48%] w-[2px] bg-[#3ee07f]">
                <span className="absolute left-2 top-2 rounded bg-[#0c1210]/85 px-1.5 py-0.5 font-mono text-[8px] text-[#3ee07f]">
                  AFTER
                </span>
                <span className="absolute right-2 top-2 rounded bg-[#0c1210]/85 px-1.5 py-0.5 font-mono text-[8px] text-[#f3f1ea]">
                  BEFORE
                </span>
              </div>
            )}

            {tool === "crop" && (
              <div className="pointer-events-none absolute inset-3 border-2 border-dashed border-[#e89b3c]" />
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 font-mono text-[10px] sm:col-span-5">
          {tool === "filters" ? (
            <div className="grid grid-cols-2 gap-1.5">
              {FILTER_PRESETS.map((preset, idx) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setActiveFilter(idx)}
                  className={`rounded-lg border px-2 py-1.5 ${
                    activeFilter === idx
                      ? "border-[#3ee07f] bg-[#3ee07f]/20 text-[#3ee07f]"
                      : "border-[#a3b0a8]/15 text-[#c6d1cb]"
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          ) : tool === "compress" ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-[#8a9991]">Target Quality</span>
                <span className="text-[#3ee07f]">{quality}%</span>
              </div>
              <div className="flex gap-1">
                {[50, 78, 92].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuality(q)}
                    className={`flex-1 rounded py-1 ${
                      quality === q ? "bg-[#3ee07f] font-bold text-[#0c1210]" : "bg-[#0c1210] text-[#c6d1cb]"
                    }`}
                  >
                    {q}%
                  </button>
                ))}
              </div>
              <p className="text-[#e89b3c]">Output ~{estimatedKb} KB</p>
            </div>
          ) : (
            <div className="space-y-1.5 text-[#c6d1cb]">
              <p className="text-[#3ee07f]">
                {tool === "crop" ? "Img_cropper Module" : "Img_to_pdf Converter"}
              </p>
              <p>Session-verified PHP utilities backed by img_healer_db.sql.</p>
            </div>
          )}

          <div className="mt-2 border-t border-[#a3b0a8]/15 pt-2 text-[#8a9991]">
            PHP · MySQL · HTML · CSS · JS
          </div>
        </div>
      </div>
    </div>
  );
}
