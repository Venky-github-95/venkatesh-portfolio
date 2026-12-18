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
    a: "useState tracks the chat array [{ role, content }], message input, and loading status while Axios posts to Express.",
  },
];

function generateSimulatedReply(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes("env") || lower.includes("key") || lower.includes("api")) {
    return "GOOGLE_API_KEY is stored inside server/.env via dotenv before initializing GoogleGenerativeAI on Express.";
  }
  if (lower.includes("axios") || lower.includes("cors") || lower.includes("express")) {
    return "Express configures cors() + express.json(), accepts { message } on POST /chat, and Axios awaits res.data.reply in React.";
  }
  return `POST /chat forwarded "${prompt.slice(0, 42)}${prompt.length > 42 ? "..." : ""}" to gemini-1.5-flash (simulated preview).`;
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
    setMessages((prev) => [
      ...prev.slice(-2),
      { role: "user", content: trimmed },
      { role: "assistant", content: generateSimulatedReply(trimmed) },
    ]);
    setInputValue("");
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#3ee07f]/25 bg-[#0c1210] text-[#f3f1ea]">
      <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#131c18] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#3ee07f]/40 bg-[#3ee07f]/15">
            <Bot className="h-3.5 w-3.5 text-[#3ee07f]" />
          </span>
          <span className="font-display text-xs font-semibold">
            ChatBot AI · React + Express
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#e89b3c]/35 bg-[#e89b3c]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#e89b3c]">
          <Sparkles className="h-3 w-3" />
          gemini-1.5-flash
        </span>
      </div>

      <div className="max-h-52 space-y-2.5 overflow-y-auto p-3.5">
        {messages.map((msg, i) =>
          msg.role === "user" ? (
            <div key={`${i}-u`} className="flex items-start justify-end gap-2">
              <div className="max-w-[82%] rounded-xl rounded-tr-sm border border-[#3ee07f]/35 bg-[#3ee07f]/15 px-3 py-2 text-xs text-[#f3f1ea]">
                {msg.content}
              </div>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#192420] text-[#c6d1cb]">
                <User className="h-3 w-3" />
              </span>
            </div>
          ) : (
            <div key={`${i}-a`} className="flex items-start gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e89b3c]/40 bg-[#e89b3c]/15 text-[#e89b3c]">
                <Bot className="h-3 w-3" />
              </span>
              <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-[#a3b0a8]/15 bg-[#131c18] px-3 py-2 text-xs leading-relaxed text-[#d4ddd8]">
                {msg.content}
              </div>
            </div>
          )
        )}
      </div>

      <div className="border-t border-[#a3b0a8]/15 bg-[#090e0c] p-2.5">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {SAMPLE_PROMPTS.map((item, idx) => (
            <button
              key={item.q}
              type="button"
              onClick={() => handlePreset(idx)}
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                idx === selectedIdx
                  ? "border-[#3ee07f]/50 bg-[#3ee07f]/20 text-[#3ee07f]"
                  : "border-[#a3b0a8]/20 text-[#8a9991] hover:text-white"
              }`}
            >
              Prompt {idx + 1}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 rounded-full border border-[#a3b0a8]/20 bg-[#131c18] py-1 pl-3 pr-1.5"
        >
          <input
            id="chatbot-prompt-input"
            name="prompt"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about Express POST /chat or .env..."
            aria-label="Simulated chatbot prompt input"
            className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-[#f3f1ea] placeholder:text-[#66776f] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#3ee07f] px-3 py-1 font-mono text-[10px] font-semibold text-[#0c1210] hover:bg-[#5ce895]"
          >
            <Send className="h-2.5 w-2.5" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
