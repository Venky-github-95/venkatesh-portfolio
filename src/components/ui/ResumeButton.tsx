"use client";

import React, { useState } from "react";
import { Download, CheckCircle2 } from "lucide-react";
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
          "group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3ee07f]",
          variant === "primary" &&
            "bg-[#3ee07f] px-5 py-3 text-sm font-semibold text-[#0c1210] hover:-translate-y-0.5 hover:bg-[#5ce895]",
          variant === "outline" &&
            "border border-[#a3b0a8]/35 bg-[#131c18] px-5 py-3 text-sm text-[#f3f1ea] hover:border-[#3ee07f] hover:text-[#3ee07f]",
          variant === "compact" &&
            "border border-[#a3b0a8]/30 bg-[#131c18] px-3.5 py-1.5 font-mono text-[11px] text-[#f3f1ea] hover:border-[#3ee07f] hover:text-[#3ee07f]",
          className
        )}
      >
        {status === "ready" ? (
          <>
            <CheckCircle2 className="h-4 w-4 text-[#3ee07f]" />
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
        <span className="mt-1 font-mono text-[10px] text-[#e89b3c]">
          Resume unavailable right now
        </span>
      )}
    </div>
  );
}
