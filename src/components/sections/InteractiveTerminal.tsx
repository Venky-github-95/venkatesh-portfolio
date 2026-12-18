"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";

interface TerminalLine {
  cmd: string;
  out: string[];
}

const PRESET_OUTPUTS: Record<string, string[]> = {
  whoami: [
    "Venkatesh M — Full-Stack Web Developer",
    "Pixel Web Solutions (16 Jun 2025 – 30 Nov 2026) · FinTech & Crypto",
  ],
  "firefox.vip": [
    "Platform: firefox.vip (Personal & Business Crypto Gateway + Spot Exchange)",
    "Modules: Balances, Deposits/Withdrawals, Transfers, LHU Token, KYC/AML/KYT, Telegram",
  ],
  stack: [
    "Frontend : React.js, Next.js, JavaScript, HTML, CSS, Bootstrap",
    "Backend  : Node.js, Express.js, PHP, Laravel, Python",
    "Data/API : MongoDB, MySQL, REST APIs, WebSockets, Git",
  ],
  projects: [
    "[01] Image Healer · [02] ChatBot React · [03] Pentest MERN · [04] Telemedicine",
    "Tip: Click 'help' or scroll down to inspect full case studies.",
  ],
  help: [
    "Available commands: whoami | firefox.vip | stack | projects | clear",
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
      `Command '${cmd}' not recognized. Try: whoami, firefox.vip, stack, projects, clear`,
    ];
    setHistory((prev) => [...prev.slice(-2), { cmd, out }]);
    setInput("");
  };

  return (
    <div className="editorial-panel overflow-hidden rounded-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#171920] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-300">
          <Terminal className="h-3.5 w-3.5 text-[#c8f560]" />
          <span>venkatesh@workspace:~</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(["whoami", "firefox.vip", "stack", "projects"] as const).map(
            (preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => runCommand(preset)}
                className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-[#c8f560]/60 hover:text-[#c8f560]"
              >
                {preset}
              </button>
            )
          )}
        </div>
      </div>

      <div className="space-y-2.5 p-3.5 font-mono text-[11px] leading-relaxed">
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`} className="space-y-1">
            <div className="flex items-center gap-2 text-[#c8f560]">
              <span>$</span>
              <span className="text-[#f3efe6]">{entry.cmd}</span>
            </div>
            {entry.out.map((line) => (
              <p key={line} className="pl-4 text-zinc-400">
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
          className="flex items-center gap-2 border-t border-white/[0.06] pt-2"
        >
          <span className="text-[#c8f560]">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type command (help, firefox.vip, stack)..."
            aria-label="Interactive developer terminal input"
            className="w-full bg-transparent text-[#f3efe6] placeholder:text-zinc-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
