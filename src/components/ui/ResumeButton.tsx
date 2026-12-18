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
        aria-label="Download Resume"
        title="Download Resume"
        onClick={handleDownload}
        className={cn(
          "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
          variant === "primary" &&
            "bg-teal-300 px-5 py-3.5 text-sm font-semibold text-[#101b2d] hover:-translate-y-0.5 hover:bg-teal-200",
          variant === "outline" &&
            "border border-slate-400/40 bg-[#101b2d] px-5 py-3.5 text-sm text-white hover:border-teal-300 hover:text-teal-300",
          variant === "compact" &&
            "border border-slate-500/40 bg-[#101b2d] px-3 py-1.5 font-mono text-[11px] text-slate-100 hover:border-teal-300 hover:text-teal-300",
          className
        )}
      >
        {status === "ready" ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-teal-300" />
            <span>{variant === "compact" ? "Ready" : "Resume Downloaded"}</span>
          </>
        ) : (
          <>
            <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            <span>
              {status === "checking"
                ? "PDF..."
                : variant === "compact"
                  ? "Resume"
                  : "Download Resume"}
            </span>
          </>
        )}
      </a>

      {status === "missing" && (
        <div
          role="status"
          className="mt-2 flex max-w-xs items-start gap-2 rounded-lg border border-amber-400/40 bg-[#101b2d] px-3 py-2 text-xs text-amber-200 shadow-xl"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>Unable to reach Resume PDF right now.</span>
        </div>
      )}
    </div>
  );
}
