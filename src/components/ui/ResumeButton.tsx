"use client";

import React, { useState } from "react";
import { Download, CheckCircle2, AlertCircle } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { cn, withBasePath } from "@/lib/utils";

interface ResumeButtonProps {
  variant?: "primary" | "outline" | "compact";
  className?: string;
}

export function ResumeButton({
  variant = "outline",
  className,
}: ResumeButtonProps) {
  const [status, setStatus] = useState<"idle" | "checking" | "ready" | "missing">(
    "idle"
  );

  const resumeHref = withBasePath(DEVELOPER.resumePath);

  async function handleDownload(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    if (status === "checking") return;
    setStatus("checking");

    try {
      const response = await fetch(resumeHref, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = resumeHref;
        link.download = "Venkatesh_M_Web_Developer_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setStatus("ready");
        setTimeout(() => setStatus("idle"), 2800);
        return;
      }
      setStatus("missing");
      setTimeout(() => setStatus("idle"), 4800);
    } catch {
      setStatus("missing");
      setTimeout(() => setStatus("idle"), 4800);
    }
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <a
        href={resumeHref}
        download="Venkatesh_M_Web_Developer_Resume.pdf"
        onClick={handleDownload}
        className={cn(
          "group inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
          variant === "primary" &&
            "bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5",
          variant === "outline" &&
            "border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm text-slate-100 backdrop-blur-md hover:border-blue-500/60 hover:bg-slate-800/80 hover:-translate-y-0.5",
          variant === "compact" &&
            "border border-slate-700/70 bg-slate-900/80 px-3.5 py-2 text-xs text-slate-200 hover:border-blue-400/60 hover:text-white",
          className
        )}
      >
        {status === "ready" ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Resume Downloaded</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>
              {status === "checking" ? "Preparing PDF..." : "Download Resume"}
            </span>
          </>
        )}
      </a>

      {status === "missing" && (
        <div
          role="status"
          className="mt-2 flex max-w-xs items-start gap-2 rounded-lg border border-amber-500/30 bg-slate-950/95 px-3 py-2 text-xs text-amber-200 shadow-xl"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>
            Resume file pending upload at{" "}
            <code className="font-mono text-amber-300">
              public/Venkatesh_M_Web_Developer_Resume.pdf
            </code>
            . Reach out via Email or LinkedIn below!
          </span>
        </div>
      )}
    </div>
  );
}
