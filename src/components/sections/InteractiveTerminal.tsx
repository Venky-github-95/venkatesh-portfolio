"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";

interface TerminalLine {
  cmd: string;
  out: string[];
}

const PRESET_OUTPUTS: Record<string, string[]> = {
  whoami: [
    "Venkatesh M — Full Stack Web Developer (1.5+ Years)",
    "Pixel Web Solutions (Jun 2025 – Nov 2026) · FinTech & Crypto",
  ],
  "firefox.vip": [
    "Platform: firefox.vip — Crypto Exchange & Payment Gateway",
    "Features: Spot & Order Books, Personal/Business Accounts, LHU Token, KYC/AML/KYT",
  ],
  "copy-trade": [
    "Copy Trading Engine: Lead Trader -> Follower real-time replication",
    "Includes dynamic margin calculations & profit-sharing settlement",
  ],
  stack: [
    "Frontend : Next.js, React.js, JavaScript, HTML, CSS, Bootstrap",
    "Backend  : PHP, Laravel, Node.js, Express.js, Python",
    "Data/RT  : MySQL (Atomic Tx), MongoDB, WebSockets, Pub/Sub, REST APIs",
  ],
  help: [
    "Commands: whoami | firefox.vip | copy-trade | stack | clear",
  ],
};

export function InteractiveTerminal() {
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      cmd: "whoami",
      out: PRESET_OUTPUTS.whoami,
    },
  ]);
  const [input, setInput] = useState("");

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const out = PRESET_OUTPUTS[cmd] ?? [
      `Unknown command '${cmd}'. Try: whoami, firefox.vip, copy-trade, stack, clear`,
    ];
    setHistory((prev) => [...prev.slice(-2), { cmd, out }]);
    setInput("");
  };

  return (
    <div className="hud-panel min-w-0 overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-500/25 bg-[#0a192f] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-200">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <span>venkatesh@pixelweb:~</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(["whoami", "firefox.vip", "copy-trade", "stack"] as const).map(
            (preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => runCommand(preset)}
                className="rounded border border-slate-500/35 bg-[#112240] px-2 py-0.5 font-mono text-[10px] text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
              >
                {preset}
              </button>
            )
          )}
        </div>
      </div>

      <div className="space-y-2 p-3.5 font-mono text-[11px] leading-relaxed">
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="space-y-1">
            <div className="flex items-center gap-2 text-teal-300">
              <span>$</span>
              <span className="text-white">{entry.cmd}</span>
            </div>
            {entry.out.map((line) => (
              <p key={line} className="pl-4 text-slate-300">
                {line}
              </p>
            ))}
          </div>
        ))}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 border-t border-slate-500/20 pt-2"
        >
          <span className="text-sky-400">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (help, firefox.vip, copy-trade, stack)..."
            aria-label="Interactive developer terminal input"
            className="w-full bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
