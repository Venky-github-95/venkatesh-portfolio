"use client";

import React, { useState } from "react";
import { CalendarClock, ClipboardList, MessageSquare, Stethoscope } from "lucide-react";

type PortalTab = "appointments" | "prescriptions" | "chat";

export function TeleMedicineMockup() {
  const [tab, setTab] = useState<PortalTab>("appointments");

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#05060b] text-slate-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0a0d17] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-indigo-400/35 bg-indigo-400/10">
            <Stethoscope className="h-3.5 w-3.5 text-indigo-300" />
          </span>
          <span className="font-display text-xs font-semibold text-white">
            TeleMedicine MERN Portal
          </span>
        </div>
        <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          Patient · Doctor · Admin
        </span>
      </div>

      {/* Role/Module Switcher */}
      <div className="grid grid-cols-3 gap-1 border-b border-white/[0.07] bg-[#080b14] p-1.5">
        {[
          { id: "appointments" as const, label: "Appointments", icon: CalendarClock },
          { id: "prescriptions" as const, label: "Prescriptions", icon: ClipboardList },
          { id: "chat" as const, label: "Doctor Chat", icon: MessageSquare },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-1 rounded-md py-1.5 font-mono text-[10px] transition-colors ${
                active
                  ? "bg-indigo-400/15 text-indigo-200 border border-indigo-400/35"
                  : "text-slate-400 hover:text-white border border-transparent"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-3.5">
        {tab === "appointments" && (
          <div className="space-y-2">
            {[
              { doc: "Dr. Aravind K · Cardiology", time: "10:30 AM · Confirmed", ok: true },
              { doc: "Dr. Meena R · General Care", time: "02:15 PM · Scheduled", ok: false },
            ].map((row) => (
              <div
                key={row.doc}
                className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0b0f1b] px-3 py-2.5"
              >
                <div>
                  <p className="text-xs font-semibold text-white">{row.doc}</p>
                  <p className="font-mono text-[10px] text-slate-400">{row.time}</p>
                </div>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[9px] ${
                    row.ok
                      ? "bg-emerald-400/15 text-emerald-300"
                      : "bg-cyan-400/15 text-cyan-300"
                  }`}
                >
                  {row.ok ? "Active" : "Queued"}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "prescriptions" && (
          <div className="rounded-lg border border-white/[0.08] bg-[#0b0f1b] p-3 text-xs">
            <div className="flex items-center justify-between font-mono text-[10px] text-indigo-300">
              <span>Digital Rx Record</span>
              <span>/api/prescriptions</span>
            </div>
            <p className="mt-2 font-semibold text-white">
              Consultation Summary &amp; Dosage Plan
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Synced from DoctorPrescriptionForm to UserPrescriptions &amp; MedicalRecordsPage via MongoDB.
            </p>
          </div>
        )}

        {tab === "chat" && (
          <div className="space-y-2 text-xs">
            <div className="rounded-lg border border-white/[0.07] bg-[#0b0f1b] px-3 py-2 text-slate-300">
              <span className="font-mono text-[10px] text-cyan-300">Patient:</span>{" "}
              Uploaded lab report in Medical Records.
            </div>
            <div className="rounded-lg border border-indigo-400/25 bg-indigo-400/10 px-3 py-2 text-slate-100">
              <span className="font-mono text-[10px] text-indigo-300">Doctor:</span>{" "}
              Reviewed vitals—updated prescription is ready.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
