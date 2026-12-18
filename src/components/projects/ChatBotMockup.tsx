"use client";

import React, { useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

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

function generateSimulatedReply(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("env") || lower.includes("key") || lower.includes("api")) {
    return "GOOGLE_API_KEY is stored safely in server/.env and loaded via dotenv before initializing GoogleGenerativeAI on the Express backend.";
  }
  if (lower.includes("axios") || lower.includes("cors") || lower.includes("express")) {
    return "Express configures cors() + express.json(), accepts { message } on POST /chat, and Axios awaits res.data.reply in the React client.";
  }
  if (lower.includes("react") || lower.includes("state") || lower.includes("ui")) {
    return "React updates the optimistic user bubble immediately in state, shows a loading indicator, and appends the Gemini response once /chat resolves.";
  }
  return `POST /chat forwarded "${prompt.slice(0, 48)}${prompt.length > 48 ? "..." : ""}" to gemini-1.5-flash and returned a structured JSON response.`;
}

export function ChatBotMockup() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "user", content: SAMPLE_PROMPTS[0].q },
    { role: "assistant", content: SAMPLE_PROMPTS[0].a },
  ]);

  const handlePreset = (idx: number) => {
    setSelectedIdx(idx);
    setMessages([
      { role: "user", content: SAMPLE_PROMPTS[idx].q },
      { role: "assistant", content: SAMPLE_PROMPTS[idx].a },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const reply = generateSimulatedReply(trimmed);
    setMessages((prev) => [
      ...prev.slice(-2),
      { role: "user", content: trimmed },
      { role: "assistant", content: reply },
    ]);
    setInputValue("");
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#081322] text-slate-200 shadow-lg">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0e1e33] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-teal-400/35 bg-teal-400/15">
            <Bot className="h-3.5 w-3.5 text-teal-300" />
          </span>
          <span className="font-display text-xs font-semibold text-white">
            ChatBot AI · React + Express
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#1a2ffb]/50 bg-[#1a2ffb]/20 px-2.5 py-0.5 font-mono text-[10px] text-sky-200">
          <Sparkles className="h-3 w-3" />
          gemini-1.5-flash
        </span>
      </div>

      {/* Chat Messages */}
      <div className="max-h-56 space-y-2.5 overflow-y-auto p-3.5">
        {messages.map((msg, i) =>
          msg.role === "user" ? (
            <div key={`${i}-u`} className="flex items-start justify-end gap-2">
              <div className="max-w-[82%] rounded-xl rounded-tr-sm border border-teal-400/30 bg-teal-400/15 px-3 py-2 text-xs text-slate-100">
                {msg.content}
              </div>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-300">
                <User className="h-3 w-3" />
              </span>
            </div>
          ) : (
            <div key={`${i}-a`} className="flex items-start gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#1a2ffb]/50 bg-[#1a2ffb]/20 text-sky-200">
                <Bot className="h-3 w-3" />
              </span>
              <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-white/10 bg-[#0f1f34] px-3 py-2 text-xs leading-relaxed text-slate-200">
                {msg.content}
              </div>
            </div>
          )
        )}
      </div>

      {/* Quick Prompt Switcher & Working Input Bar */}
      <div className="border-t border-white/10 bg-[#0b192b] p-2.5">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {SAMPLE_PROMPTS.map((item, idx) => (
            <button
              key={item.q}
              type="button"
              onClick={() => handlePreset(idx)}
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                idx === selectedIdx
                  ? "border-teal-300/60 bg-teal-400/20 text-teal-200"
                  : "border-white/15 bg-white/[0.03] text-slate-300 hover:text-white"
              }`}
            >
              Preset {idx + 1}
            </button>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex items-center gap-2 rounded-full border border-white/15 bg-[#081322] py-1 pl-3 pr-1.5">
          <input
            id="chatbot-prompt-input"
            name="prompt"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about Express, React state, or .env..."
            aria-label="Simulated chatbot prompt input"
            className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-300 px-3 py-1 font-mono text-[10px] font-semibold text-[#081322] transition-colors hover:bg-teal-200"
          >
            <Send className="h-2.5 w-2.5" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
