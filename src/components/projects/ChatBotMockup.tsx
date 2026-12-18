"use client";

import React, { useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";

const SAMPLE_PROMPTS = [
  {
    q: "How does Express handle Gemini API calls?",
    a: "POST /chat receives the user prompt, invokes gemini-1.5-flash via @google/generative-ai using GOOGLE_API_KEY in .env, and returns { reply } to React.",
  },
  {
    q: "What manages chat state in React?",
    a: "useState tracks the chat array [{ role, content }], message input, and isLoading status while Axios posts to the Express server.",
  },
];

export function ChatBotMockup() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SAMPLE_PROMPTS[selectedIdx];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#05060b] text-slate-200">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0a0d17] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-cyan-400/35 bg-cyan-400/10">
            <Bot className="h-3.5 w-3.5 text-cyan-300" />
          </span>
          <span className="font-display text-xs font-semibold text-white">
            ChatBot AI · React + Express
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded border border-indigo-400/30 bg-indigo-400/10 px-2 py-0.5 font-mono text-[10px] text-indigo-300">
          <Sparkles className="h-3 w-3" />
          gemini-1.5-flash
        </span>
      </div>

      {/* Chat Messages */}
      <div className="space-y-2.5 p-3.5">
        <div className="flex items-start justify-end gap-2">
          <div className="max-w-[82%] rounded-xl rounded-tr-sm border border-cyan-400/25 bg-cyan-400/10 px-3 py-2 text-xs text-slate-100">
            {current.q}
          </div>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-300">
            <User className="h-3 w-3" />
          </span>
        </div>

        <div className="flex items-start gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-indigo-400/35 bg-indigo-500/15 text-indigo-300">
            <Bot className="h-3 w-3" />
          </span>
          <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-white/[0.08] bg-[#0b0f1b] px-3 py-2 text-xs leading-relaxed text-slate-300">
            {current.a}
          </div>
        </div>
      </div>

      {/* Quick Prompt Switcher & Input Bar */}
      <div className="border-t border-white/[0.07] bg-[#080b14] p-2.5">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {SAMPLE_PROMPTS.map((item, idx) => (
            <button
              key={item.q}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-md border px-2 py-1 font-mono text-[10px] transition-colors ${
                idx === selectedIdx
                  ? "border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                  : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
              }`}
            >
              Prompt {idx + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#05060b] px-3 py-1.5 font-mono text-[10px] text-slate-500">
          <span>POST http://localhost:5001/chat</span>
          <span className="inline-flex items-center gap-1 rounded bg-cyan-400/20 px-2 py-0.5 text-cyan-300">
            <Send className="h-2.5 w-2.5" />
            Send
          </span>
        </div>
      </div>
    </div>
  );
}
