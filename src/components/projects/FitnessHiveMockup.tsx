"use client";

import React, { useState } from "react";
import { Activity, Check, Dumbbell, Flame, Footprints, User } from "lucide-react";

type MobileTab = "dashboard" | "workouts" | "activity" | "profile";

const WORKOUTS = [
  { id: "w1", title: "Incline Dumbbell Press", meta: "4 × 10 reps", done: true },
  { id: "w2", title: "Weighted Pull-Ups", meta: "4 × 8 reps", done: true },
  { id: "w3", title: "HIIT Treadmill Sprints", meta: "15 mins", done: false },
];

export function FitnessHiveMockup() {
  const [tab, setTab] = useState<MobileTab>("dashboard");
  const [completedIds, setCompletedIds] = useState<string[]>(["w1", "w2"]);

  const toggleWorkout = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex w-full flex-col items-center justify-between gap-4 rounded-2xl border border-slate-700/70 bg-[#050a18] p-4 sm:flex-row">
      {/* Mobile Device Frame */}
      <div className="w-full max-w-[235px] shrink-0 overflow-hidden rounded-[26px] border-2 border-slate-700 bg-[#070d1f] p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.65)]">
        {/* Notch */}
        <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-slate-700" />

        {/* Screen Content */}
        <div className="min-h-[195px] rounded-2xl bg-[#040711] p-3">
          {tab === "dashboard" && (
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400">Daily Goal</p>
                  <p className="font-display text-xs font-bold text-white">
                    Fitness Hive
                  </p>
                </div>
                <span className="rounded-full bg-sky-500/20 px-2 py-0.5 font-mono text-[9px] text-sky-300">
                  Streak 12d
                </span>
              </div>

              {/* Progress Ring */}
              <div className="my-3 flex items-center gap-3">
                <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-label="Activity ring">
                  <circle cx="32" cy="32" r="24" stroke="#1E293B" strokeWidth="6" fill="none" />
                  <circle
                    cx="32"
                    cy="32"
                    r="24"
                    stroke="#38BDF8"
                    strokeWidth="6"
                    strokeDasharray="150"
                    strokeDashoffset="32"
                    strokeLinecap="round"
                    fill="none"
                    transform="rotate(-90 32 32)"
                  />
                  <text
                    x="32"
                    y="35"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    79%
                  </text>
                </svg>
                <div className="space-y-1 font-mono text-[10px]">
                  <p className="flex items-center gap-1 text-amber-300">
                    <Flame className="h-3 w-3" /> 640 kcal
                  </p>
                  <p className="flex items-center gap-1 text-sky-300">
                    <Footprints className="h-3 w-3" /> 8,420 steps
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-[10px] text-slate-300">
                Next: Upper Push · 45 min
              </div>
            </div>
          )}

          {tab === "workouts" && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase text-sky-300">
                Today&apos;s Split
              </p>
              {WORKOUTS.map((w) => {
                const done = completedIds.includes(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => toggleWorkout(w.id)}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1.5 text-left"
                  >
                    <div>
                      <p className="text-[10px] font-medium text-white">{w.title}</p>
                      <p className="font-mono text-[9px] text-slate-400">{w.meta}</p>
                    </div>
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        done
                          ? "border-emerald-400 bg-emerald-500/25 text-emerald-300"
                          : "border-slate-600"
                      }`}
                    >
                      {done && <Check className="h-2.5 w-2.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {tab === "activity" && (
            <div>
              <p className="font-mono text-[10px] uppercase text-sky-300">
                Weekly Burn (kcal)
              </p>
              <div className="mt-4 flex h-24 items-end justify-between gap-1.5 px-1">
                {[48, 72, 60, 88, 75, 92, 66].map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t bg-gradient-to-t from-blue-600 to-sky-400"
                      style={{ height: `${h}%` }}
                    />
                    <span className="font-mono text-[8px] text-slate-500">
                      {["M", "T", "W", "T", "F", "S", "S"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="space-y-2.5 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-sky-400/50 bg-sky-500/15 font-display text-sm font-bold text-white">
                FH
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Athlete Profile</p>
                <p className="font-mono text-[9px] text-slate-400">
                  Redux Synced · MongoDB
                </p>
              </div>
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                <div className="rounded-lg border border-slate-800 bg-slate-900 p-1.5">
                  <p className="text-sky-300">71 kg</p>
                  <p className="text-[8px] text-slate-500">Weight</p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900 p-1.5">
                  <p className="text-emerald-300">68 bpm</p>
                  <p className="text-[8px] text-slate-500">Resting HR</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Bottom Tab Bar */}
        <div className="mt-2 grid grid-cols-4 gap-1 rounded-xl bg-slate-900/90 p-1">
          {[
            { id: "dashboard" as const, icon: Flame, label: "Home" },
            { id: "workouts" as const, icon: Dumbbell, label: "Plan" },
            { id: "activity" as const, icon: Activity, label: "Stats" },
            { id: "profile" as const, icon: User, label: "You" },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center rounded-lg py-1 text-[8px] transition-colors ${
                  active
                    ? "bg-sky-500/20 text-sky-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="h-3 w-3" />
                <span className="mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Companion Architecture Telemetry */}
      <div className="flex-1 space-y-2.5 self-stretch flex flex-col justify-center">
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
            Interactive Mobile UI
          </p>
          <p className="mt-1 text-xs font-medium text-white">
            Tap bottom tabs inside the device frame
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Switch between Dashboard, Workouts checklist, Activity chart, and User Profile.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
            <p className="text-slate-400">State Layer</p>
            <p className="mt-0.5 font-semibold text-violet-300">Redux Store</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
            <p className="text-slate-400">API & DB</p>
            <p className="mt-0.5 font-semibold text-emerald-300">Node + MongoDB</p>
          </div>
        </div>
      </div>
    </div>
  );
}
