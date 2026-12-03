"use client";

import React, { useState } from "react";
import { CheckCircle2, KeyRound, QrCode, ScanFace, ShieldAlert, ShieldCheck } from "lucide-react";

type AuthMethod = "qr" | "otp" | "face";

export function GuardianXMockup() {
  const [method, setMethod] = useState<AuthMethod>("qr");
  const [otpDigits, setOtpDigits] = useState(["4", "8", "2", "9", "1", "6"]);
  const [verified, setVerified] = useState(false);

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-[#050917] text-slate-200 shadow-2xl">
      {/* Top Security Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#090f24] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/20 border border-violet-500/40">
            <ShieldCheck className="h-3.5 w-3.5 text-violet-300" />
          </span>
          <span className="font-display text-xs font-semibold text-white">
            GuardianX MFA Console
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Zero-Trust Active
        </span>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-[#070d1f] p-2">
        {[
          { id: "qr" as const, label: "QR Auth", icon: QrCode },
          { id: "otp" as const, label: "OTP Verify", icon: KeyRound },
          { id: "face" as const, label: "Face Biometric", icon: ScanFace },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = method === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMethod(tab.id);
                setVerified(false);
              }}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 font-mono text-[10px] font-medium transition-all ${
                active
                  ? "bg-violet-600/25 text-white border border-violet-500/50"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent"
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-violet-300" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Auth Panel + Status Cards */}
      <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-12">
        {/* Interactive Verification Canvas */}
        <div className="rounded-xl border border-slate-800 bg-[#040711] p-3.5 sm:col-span-7">
          {method === "qr" && (
            <div className="flex items-center gap-4">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-violet-500/40 bg-white p-2">
                <svg viewBox="0 0 36 36" className="h-full w-full" aria-label="QR authentication code">
                  <rect x="2" y="2" width="10" height="10" fill="#0F172A" />
                  <rect x="4" y="4" width="6" height="6" fill="#FFFFFF" />
                  <rect x="5.5" y="5.5" width="3" height="3" fill="#0F172A" />
                  <rect x="24" y="2" width="10" height="10" fill="#0F172A" />
                  <rect x="26" y="4" width="6" height="6" fill="#FFFFFF" />
                  <rect x="27.5" y="5.5" width="3" height="3" fill="#0F172A" />
                  <rect x="2" y="24" width="10" height="10" fill="#0F172A" />
                  <rect x="4" y="26" width="6" height="6" fill="#FFFFFF" />
                  <rect x="5.5" y="27.5" width="3" height="3" fill="#0F172A" />
                  <path
                    d="M15 4h3v3h-3zm4 2h3v4h-3zm-4 6h5v3h-5zm-11 4h4v3H4zm6 0h4v4h-4zm6 1h5v3h-5zm7-2h4v3h-4zm2 5h4v4h-4zm-9 4h3v4h-3zm5 1h4v3h-4zm5 4h4v3h-4zm-10 2h4v3h-4z"
                    fill="#0F172A"
                  />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
                  QR Challenge #GX-904
                </p>
                <p className="mt-1 text-xs font-medium text-white">
                  Scan with GuardianX Authenticator
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Signed JWT session handshake via Node.js & MongoDB.
                </p>
                <button
                  type="button"
                  onClick={() => setVerified(true)}
                  className="mt-2.5 rounded-lg bg-violet-600/25 border border-violet-500/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-violet-200 hover:bg-violet-600/40"
                >
                  {verified ? "✓ Session Approved" : "Simulate Scan"}
                </button>
              </div>
            </div>
          )}

          {method === "otp" && (
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase text-sky-300">
                  TOTP 6-Digit Verification
                </span>
                <span className="font-mono text-[10px] text-emerald-400">
                  Valid 24s
                </span>
              </div>
              <div className="mt-3 grid grid-cols-6 gap-1.5">
                {otpDigits.map((digit, i) => (
                  <input
                    key={i}
                    aria-label={`OTP digit ${i + 1}`}
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const next = [...otpDigits];
                      next[i] = e.target.value.replace(/\D/g, "").slice(-1);
                      setOtpDigits(next);
                    }}
                    className="h-9 w-full rounded-lg border border-slate-700 bg-slate-900 text-center font-mono text-sm font-bold text-white focus:border-violet-400 focus:outline-none"
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  HMAC-SHA256 Token Active
                </span>
                <button
                  type="button"
                  onClick={() => setVerified(true)}
                  className="rounded-lg bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300"
                >
                  {verified ? "✓ OTP Verified" : "Verify Code"}
                </button>
              </div>
            </div>
          )}

          {method === "face" && (
            <div className="flex items-center gap-4">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sky-500/40 bg-slate-950">
                <svg viewBox="0 0 64 64" className="h-18 w-18" fill="none" aria-label="Biometric face mesh">
                  <path
                    d="M14 20V14h6M44 14h6v6M14 44v6h6M50 44v6h-6"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <ellipse cx="32" cy="31" rx="13" ry="16" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 2" />
                  <circle cx="27" cy="28" r="1.5" fill="#34D399" />
                  <circle cx="37" cy="28" r="1.5" fill="#34D399" />
                  <path d="M27 37c2.5 2.5 7.5 2.5 10 0" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-x-2 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_8px_#10b981]" />
              </div>
              <div className="flex-1">
                <p className="font-mono text-[10px] uppercase text-sky-300">
                  Python Vision Engine
                </p>
                <p className="mt-1 text-xs font-semibold text-white">
                  Facial Liveness Match
                </p>
                <p className="mt-1 font-mono text-[11px] text-emerald-400">
                  Confidence: 99.2% · Anti-Spoof Pass
                </p>
                <button
                  type="button"
                  onClick={() => setVerified(true)}
                  className="mt-2 rounded-lg bg-sky-500/20 border border-sky-500/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-300"
                >
                  {verified ? "✓ Identity Confirmed" : "Run Biometric Check"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Security Status Cards */}
        <div className="flex flex-col justify-between gap-2 sm:col-span-5">
          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
            <div>
              <p className="text-[11px] font-medium text-white">MFA Policy</p>
              <p className="font-mono text-[10px] text-slate-400">Multi-Factor Enforced</p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
            <div>
              <p className="text-[11px] font-medium text-white">Threat Shield</p>
              <p className="font-mono text-[10px] text-slate-400">Rate Limit & Audit Log</p>
            </div>
            <ShieldAlert className="h-4 w-4 text-violet-400" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
            <div>
              <p className="text-[11px] font-medium text-white">Auth Factors</p>
              <p className="font-mono text-[10px] text-sky-300">QR · TOTP · Face</p>
            </div>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">
              3/3
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
