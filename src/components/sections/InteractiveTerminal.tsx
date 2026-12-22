"use client";

import React, { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles, Terminal } from "lucide-react";
import {
  CERTIFICATIONS_AND_ACHIEVEMENTS,
  DEVELOPER,
  EDUCATION,
  OTHER_PERSONAL_PROJECTS,
  PERSONAL_PROJECTS,
  PROFESSIONAL_CONTRIBUTIONS,
  SKILLS,
} from "@/data/portfolio";

interface TerminalLine {
  cmd: string;
  out: string[];
  mode?: "cli" | "ai";
}

const GEMINI_PROXY_URL =
  process.env.NEXT_PUBLIC_GEMINI_PROXY_URL ??
  "https://script.google.com/macros/s/AKfycbw-5zgZLHOX-qQtwkPuZOHO99VxEWlQhgjn9YzoE8bygDrF5VTpYnbWJ_Z92qX0OHYQ/exec";

const PRESET_OUTPUTS: Record<string, string[]> = {
  whoami: [
    `${DEVELOPER.name} — ${DEVELOPER.role} (${DEVELOPER.experienceYears})`,
    `Previously at ${DEVELOPER.company} (${DEVELOPER.employmentPeriod})`,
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
  help: [
    "Commands: whoami | crypto-platform | telegram-app | stack | clear",
    "Or ask any question (e.g. 'Tell me about his Laravel work' or 'Which degree did he complete?')",
  ],
};

function answerLocallyFromPortfolio(question: string): string[] {
  const q = question.toLowerCase();

  if (q.includes("experience") || q.includes("pixel") || q.includes("work") || q.includes("company") || q.includes("job")) {
    return [
      `Previously worked at ${DEVELOPER.company} (${DEVELOPER.employmentPeriod} · ~1 Year 5 Months) as a ${DEVELOPER.role}.`,
      `Built ${PROFESSIONAL_CONTRIBUTIONS.map((c) => c.name).slice(0, 3).join(", ")}, Telegram Mini Apps, and Laravel Atomic APIs.`,
    ];
  }
  if (q.includes("telegram") || q.includes("tma") || q.includes("mini app")) {
    return [
      "Adapted desktop & mobile cryptocurrency trading UIs into Telegram Mini Apps for Telegram WebView constraints.",
      "Implemented responsive touch bottom drawers, Telegram initData session auth, and synchronized REST updates.",
    ];
  }
  if (q.includes("crypto") || q.includes("trading") || q.includes("copy") || q.includes("websocket")) {
    return [
      "Engineered responsive Spot, Futures, and P2P trading UIs, live bid/ask order books, WebSocket/PubSub streams with reconnects, and Automated Copy Trading replication.",
      "See the 'Crypto Trading Platform' showcase (#crypto-tma) for the illustrative Desktop Web, Mobile Web & Telegram Mini App previews.",
    ];
  }
  if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("laravel") || q.includes("react") || q.includes("next")) {
    const names = SKILLS.map((s) => s.name).join(", ");
    return [`Verified stack: ${names}.`];
  }
  if (q.includes("project") || q.includes("healer") || q.includes("pentest") || q.includes("telemed") || q.includes("chatbot") || q.includes("guardian")) {
    const main = PERSONAL_PROJECTS.map((p) => p.name).join(" · ");
    const other = OTHER_PERSONAL_PROJECTS.map((o) => o.name).join(" · ");
    return [
      `Personal projects: ${main}.`,
      `Additional builds: ${other}. Scroll to #projects to interact with each domain preview.`,
    ];
  }
  if (q.includes("education") || q.includes("college") || q.includes("degree") || q.includes("msc") || q.includes("bsc")) {
    return EDUCATION.map((e) => `${e.degree} — ${e.institution} (${e.period}, ${e.score})`);
  }
  if (q.includes("award") || q.includes("okr") || q.includes("cert") || q.includes("claude") || q.includes("mentor")) {
    return CERTIFICATIONS_AND_ACHIEVEMENTS.slice(0, 3).map(
      (c) => `${c.badge}: ${c.title} (${c.issuer})`
    );
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("phone") || q.includes("linkedin") || q.includes("github")) {
    return [
      `Email: ${DEVELOPER.email} | Phone: ${DEVELOPER.phone}`,
      `LinkedIn: ${DEVELOPER.linkedin} | GitHub: ${DEVELOPER.github}`,
    ];
  }
  if (q.includes("resume") || q.includes("cv")) {
    return [
      "Click 'Download Resume' in Hero or Navigation to save Venkatesh_M_Web_Developer_Resume.pdf.",
    ];
  }

  return [
    `${DEVELOPER.name} is a ${DEVELOPER.role} (${DEVELOPER.experienceYears}, previously at ${DEVELOPER.company}).`,
    "Ask about his Pixel Web Solutions work, Crypto/Telegram Mini App modules, MERN/Laravel projects, education, or type 'help'.",
  ];
}

export function InteractiveTerminal() {
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      cmd: "whoami",
      out: PRESET_OUTPUTS.whoami,
      mode: "cli",
    },
  ]);
  const [input, setInput] = useState("");
  const [isAskingAi, setIsAskingAi] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isAskingAi]);

  const appendEntry = (entry: TerminalLine) => {
    setHistory((prev) => [...prev.slice(-3), entry]);
  };

  const runCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || isAskingAi) return;
    const lower = trimmed.toLowerCase();

    if (lower === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    if (PRESET_OUTPUTS[lower]) {
      appendEntry({ cmd: lower, out: PRESET_OUTPUTS[lower], mode: "cli" });
      setInput("");
      return;
    }

    const question = lower.startsWith("ask ") ? trimmed.slice(4).trim() : trimmed;
    setInput("");

    if (!GEMINI_PROXY_URL) {
      appendEntry({
        cmd: trimmed,
        out: answerLocallyFromPortfolio(question),
        mode: "ai",
      });
      return;
    }

    setIsAskingAi(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      // Use text/plain to avoid Google Apps Script CORS OPTIONS preflight failures
      const response = await fetch(GEMINI_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });

      const data = (await response.json()) as {
        ok?: boolean;
        answer?: string;
        error?: string;
      };

      if (response.ok && data.ok && data.answer) {
        const lines = data.answer
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);
        appendEntry({ cmd: trimmed, out: lines, mode: "ai" });
      } else {
        appendEntry({
          cmd: trimmed,
          out: answerLocallyFromPortfolio(question),
          mode: "ai",
        });
      }
    } catch {
      appendEntry({
        cmd: trimmed,
        out: answerLocallyFromPortfolio(question),
        mode: "ai",
      });
    } finally {
      window.clearTimeout(timeoutId);
      setIsAskingAi(false);
    }
  };

  return (
    <div className="obsidian-card min-w-0 overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#a3b0a8]/15 bg-[#090e0c] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#f3f1ea]">
          <Terminal className="h-3.5 w-3.5 text-[#3ee07f]" />
          <span>venkatesh@workspace:~</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#3ee07f]/15 px-2 py-0.5 text-[9px] text-[#3ee07f]">
            <Sparkles className="h-2.5 w-2.5" />
            {GEMINI_PROXY_URL ? "Gemini AI" : "AI Q&A"}
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {(["whoami", "crypto-platform", "telegram-app", "stack"] as const).map(
            (preset) => (
              <button
                key={preset}
                type="button"
                disabled={isAskingAi}
                onClick={() => runCommand(preset)}
                className="rounded-full border border-[#a3b0a8]/20 bg-[#131c18] px-2.5 py-0.5 font-mono text-[10px] text-[#d4ddd8] transition-colors hover:border-[#3ee07f] hover:text-[#3ee07f] disabled:opacity-50"
              >
                {preset}
              </button>
            )
          )}
        </div>
      </div>

      <div className="p-3.5 font-mono text-[11px] leading-relaxed">
        <div
          ref={scrollRef}
          className="max-h-44 space-y-2 overflow-y-auto pr-1"
        >
          {history.map((entry, idx) => (
            <div key={`${entry.cmd}-${idx}`} className="space-y-1">
              <div className="flex items-center gap-2 text-[#3ee07f]">
                <span>$</span>
                <span className="text-[#f3f1ea]">{entry.cmd}</span>
                {entry.mode === "ai" && (
                  <span className="rounded bg-[#e89b3c]/15 px-1.5 py-0.5 text-[9px] text-[#e89b3c]">
                    AI
                  </span>
                )}
              </div>
              {entry.out.map((line, lIdx) => (
                <p key={`${idx}-${lIdx}`} className="break-words pl-4 text-[#a3b0a8]">
                  {line}
                </p>
              ))}
            </div>
          ))}

          {isAskingAi && (
            <div className="flex items-center gap-2 pl-4 text-[#e89b3c]">
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Querying Gemini portfolio context...</span>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="mt-2 flex items-center gap-2 border-t border-[#a3b0a8]/15 pt-2"
        >
          <span className="text-[#e89b3c]">$</span>
          <input
            id="hero-terminal-input"
            name="terminalCommand"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about Venkatesh or run a command..."
            aria-label="Interactive developer terminal and AI Q&A input"
            className="min-w-0 flex-1 bg-transparent text-[#f3f1ea] placeholder:text-[#66776f] focus:outline-none"
          />
          <button
            type="submit"
            disabled={isAskingAi}
            className="shrink-0 rounded-full border border-[#3ee07f]/40 bg-[#3ee07f]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#3ee07f] hover:bg-[#3ee07f]/25 disabled:opacity-50"
          >
            {isAskingAi ? "..." : "Ask / Run"}
          </button>
        </form>
      </div>
    </div>
  );
}
