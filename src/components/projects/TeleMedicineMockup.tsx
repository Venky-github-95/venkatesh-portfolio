"use client";

import React, { useState } from "react";
import { CalendarClock, ClipboardList, MessageSquare, Stethoscope } from "lucide-react";

type PortalTab = "appointments" | "prescriptions" | "chat";

export function TeleMedicineMockup() {
  const [tab, setTab] = useState<PortalTab>("appointments");

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#3ee07f]/25 bg-[#0c1210] text-[#f3f1ea]">
      <div className="flex items-center justify-between border-b border-[#a3b0a8]/15 bg-[#131c18] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#3ee07f]/40 bg-[#3ee07f]/15">
            <Stethoscope className="h-3.5 w-3.5 text-[#3ee07f]" />
          </span>
          <span className="font-display text-xs font-semibold">
            TeleMedicine MERN Portal
          </span>
        </div>
        <span className="rounded-full border border-[#e89b3c]/35 bg-[#e89b3c]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#e89b3c]">
          Patient · Doctor · Admin
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1 border-b border-[#a3b0a8]/15 bg-[#090e0c] p-1.5">
        {[
          { id: "appointments" as const, label: "Bookings", icon: CalendarClock },
          { id: "prescriptions" as const, label: "Digital Rx", icon: ClipboardList },
          { id: "chat" as const, label: "Doctor Chat", icon: MessageSquare },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-1 rounded-lg py-1.5 font-mono text-[10px] transition-colors ${
                active
                  ? "border border-[#3ee07f]/40 bg-[#3ee07f]/20 text-[#3ee07f]"
                  : "border border-transparent text-[#8a9991] hover:text-white"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-3.5">
        {tab === "appointments" && (
          <div className="space-y-2">
            {[
              { doc: "Dr. Aravind K · Cardiology", time: "10:30 AM · Confirmed", ok: true },
              { doc: "Dr. Meena R · General Care", time: "02:15 PM · Scheduled", ok: false },
            ].map((row) => (
              <div
                key={row.doc}
                className="flex items-center justify-between rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] px-3 py-2.5"
              >
                <div>
                  <p className="text-xs font-semibold">{row.doc}</p>
                  <p className="font-mono text-[10px] text-[#8a9991]">{row.time}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[9px] ${
                    row.ok
                      ? "bg-[#3ee07f]/20 text-[#3ee07f]"
                      : "bg-[#e89b3c]/20 text-[#e89b3c]"
                  }`}
                >
                  {row.ok ? "Active" : "Queued"}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "prescriptions" && (
          <div className="rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 text-xs">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#3ee07f]">
              <span>Digital Rx Record</span>
              <span>/api/prescriptions</span>
            </div>
            <p className="mt-2 font-semibold">Consultation Summary &amp; Dosage Plan</p>
            <p className="mt-1 text-[11px] text-[#a3b0a8]">
              Synced between DoctorPrescriptionForm, UserPrescriptions &amp; MedicalRecordsPage in MongoDB.
            </p>
          </div>
        )}

        {tab === "chat" && (
          <div className="space-y-2 rounded-xl border border-[#a3b0a8]/15 bg-[#131c18] p-3 text-[11px]">
            <div className="flex justify-between font-mono text-[10px] text-[#e89b3c]">
              <span>Doctor ↔ Patient Thread</span>
              <span>Messaging.js</span>
            </div>
            <p className="text-[#c6d1cb]">
              &ldquo;Uploaded lab report—ready for follow-up review.&rdquo;
            </p>
            <p className="text-[#3ee07f]">
              Doctor: &ldquo;Updated digital prescription in /api/prescriptions.&rdquo;
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
