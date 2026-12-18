"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";

interface TerminalLine {
  cmd: string;
  out: string[];
}

const PRESET_OUTPUTS: Record<string, string[]> = {
  whoami: [
    "Venkatesh M — Full-Stack Web Developer (~1.5 Years)",
    "Previously at Pixel Web Solutions (Jun 16, 2025 – Nov 30, 2026)",
  ],
  "crypto-platform": [
    "Showcase: Crypto Trading Platform — Illustrative Demo Interface",
    "Covers Spot, Futures, P2P, Order Books & Portfolio Workflows (BTC/ETH/SOL)",
  ],
  "telegram-app": [
    "Telegram Mini App Adaptation: Desktop Web -> Mobile Web -> Telegram WebView",
    "Features responsive touch drawers, Telegram initData auth & REST sync",
  ],
  stack: [
    "Frontend : Next.js, React.js, JavaScript, HTML, CSS, Bootstrap",
    "Backend  : PHP, Laravel, Node.js, Express.js, Python",
    "Data/RT  : MySQL (Atomic Tx), MongoDB, WebSockets, Pub/Sub, REST APIs",
  ],
  help: ["Commands: whoami | crypto-platform | telegram-app | stack | clear"],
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
      `Unknown command '${cmd}'. Try: whoami, crypto-platform, telegram-app, stack, clear`,
    ];
    setHistory((prev) => [...prev.slice(-2), { cmd, out }]);
    setInput("");
  };

  return (
    <div className="obsidian-card min-w-0 overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#a3b0a8]/15 bg-[#090e0c] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#f3f1ea]">
          <Terminal className="h-3.5 w-3.5 text-[#3ee07f]" />
          <span>venkatesh@workspace:~</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(["whoami", "crypto-platform", "telegram-app", "stack"] as const).map(
            (preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => runCommand(preset)}
                className="rounded-full border border-[#a3b0a8]/20 bg-[#131c18] px-2.5 py-0.5 font-mono text-[10px] text-[#d4ddd8] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f]"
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
            <div className="flex items-center gap-2 text-[#3ee07f]">
              <span>$</span>
              <span className="text-[#f3f1ea]">{entry.cmd}</span>
            </div>
            {entry.out.map((line) => (
              <p key={line} className="break-words pl-4 text-[#a3b0a8]">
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
          className="flex items-center gap-2 border-t border-[#a3b0a8]/15 pt-2"
        >
          <span className="text-[#e89b3c]">$</span>
          <input
            id="hero-terminal-input"
            name="terminalCommand"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Run: crypto-platform, telegram-app, stack..."
            aria-label="Interactive developer terminal command input"
            className="min-w-0 flex-1 bg-transparent text-[#f3f1ea] placeholder:text-[#66776f] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full border border-[#3ee07f]/40 bg-[#3ee07f]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#3ee07f] hover:bg-[#3ee07f]/25"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
