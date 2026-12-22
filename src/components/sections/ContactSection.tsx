"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Phone, Send } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "2d8f2ae1-b1e7-430a-b5a7-48425db53974";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState = "idle" | "sending" | "sent" | "error";

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please provide a brief subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters long.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === "sending" || botcheck) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState("idle");
      setStatusMessage("");
      return;
    }

    setSubmitState("sending");
    setStatusMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          replyto: form.email.trim(),
          subject: `[Portfolio] ${form.subject.trim()}`,
          message: form.message.trim(),
          from_name: "Venkatesh M Portfolio",
          botcheck: false,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setSubmitState("sent");
        setStatusMessage(
          "Message delivered straight to Venkatesh M's inbox. Thank you for reaching out!"
        );
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitState("error");
        setStatusMessage(
          data.message ||
            "Could not deliver via Web3Forms right now. You can send using your email client or copy your message below."
        );
      }
    } catch {
      setSubmitState("error");
      setStatusMessage(
        "Network error while sending. You can send directly using your email client or copy your message below."
      );
    }
  };

  const mailtoHref = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
    `[Portfolio] ${form.subject.trim()}`
  )}&body=${encodeURIComponent(
    `Hi Venkatesh,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyDraft = async () => {
    const text = `To: ${DEVELOPER.email}\nSubject: ${form.subject}\nFrom: ${form.name} (${form.email})\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-[#a3b0a8]/15 bg-[#0c1210]/95 py-20 sm:py-24"
    >
      <div className="bg-obsidian-grid pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Direct Contact"
          title="Let's Connect &"
          accent="Collaborate"
          description="Open to Full-Stack Web Developer roles, real-time web applications, and FinTech / MERN engineering work."
        />

        <div className="mt-10 grid gap-7 lg:grid-cols-12">
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35 }}
            className="sibling-dim-group min-w-0 space-y-3 lg:col-span-5"
          >
            <div className="sibling-dim-item min-w-0 overflow-hidden rounded-2xl border border-[#a3b0a8]/20 bg-[#131c18] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#3ee07f]/35 bg-[#0c1210] text-[#3ee07f]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#8a9991]">
                      Email
                    </p>
                    <a
                      href={`mailto:${DEVELOPER.email}`}
                      className="block truncate font-display text-xs font-semibold text-[#f3f1ea] hover:text-[#3ee07f] sm:text-sm"
                    >
                      {DEVELOPER.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#a3b0a8]/25 bg-[#0c1210] text-[#f3f1ea] hover:border-[#3ee07f] hover:text-[#3ee07f]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-[#3ee07f]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={`tel:${DEVELOPER.phone.replace(/\s+/g, "")}`}
              className="sibling-dim-item flex items-center gap-3.5 rounded-2xl border border-[#a3b0a8]/20 bg-[#131c18] p-4 transition-colors hover:border-[#3ee07f] sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#3ee07f]/35 bg-[#0c1210] text-[#3ee07f]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#8a9991]">
                  Phone
                </p>
                <p className="font-display text-sm font-semibold text-[#f3f1ea]">
                  {DEVELOPER.phone}
                </p>
              </div>
            </a>

            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="sibling-dim-item flex items-center gap-3.5 rounded-2xl border border-[#a3b0a8]/20 bg-[#131c18] p-4 transition-colors hover:border-[#3ee07f] sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#3ee07f]/35 bg-[#0c1210] text-[#3ee07f]">
                <LinkedInIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#8a9991]">
                  LinkedIn
                </p>
                <p className="truncate font-display text-sm font-semibold text-[#f3f1ea]">
                  linkedin.com/in/venkatesh-m-vk090503
                </p>
              </div>
            </a>

            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sibling-dim-item flex items-center gap-3.5 rounded-2xl border border-[#a3b0a8]/20 bg-[#131c18] p-4 transition-colors hover:border-[#3ee07f] sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#3ee07f]/35 bg-[#0c1210] text-[#3ee07f]">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#8a9991]">
                  GitHub
                </p>
                <p className="truncate font-display text-sm font-semibold text-[#f3f1ea]">
                  github.com/Venky-github-95
                </p>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="obsidian-card min-w-0 rounded-3xl p-6 sm:p-7 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[#d4ddd8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    placeholder="Recruiter / Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-[#a3b0a8]/25 bg-[#0c1210] px-4 py-2.5 text-sm text-[#f3f1ea] placeholder:text-[#66776f] focus:border-[#3ee07f] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#e89b3c]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[#d4ddd8]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (submitState !== "idle") setSubmitState("idle");
                    }}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#a3b0a8]/25 bg-[#0c1210] px-4 py-2.5 text-sm text-[#f3f1ea] placeholder:text-[#66776f] focus:border-[#3ee07f] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#e89b3c]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-[#d4ddd8]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (submitState !== "idle") setSubmitState("idle");
                  }}
                  placeholder="Full-Stack Opportunity / Project Collaboration"
                  className="mt-1.5 w-full rounded-xl border border-[#a3b0a8]/25 bg-[#0c1210] px-4 py-2.5 text-sm text-[#f3f1ea] placeholder:text-[#66776f] focus:border-[#3ee07f] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#e89b3c]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[#d4ddd8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (submitState !== "idle") setSubmitState("idle");
                  }}
                  placeholder="Share role details or project scope..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#a3b0a8]/25 bg-[#0c1210] px-4 py-2.5 text-sm text-[#f3f1ea] placeholder:text-[#66776f] focus:border-[#3ee07f] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#e89b3c]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitState === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3ee07f] px-6 py-3 text-sm font-semibold text-[#0c1210] transition-colors hover:bg-[#5ce895] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitState === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submitState === "sent" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-[#3ee07f]/45 bg-[#3ee07f]/15 p-4 text-xs text-[#f3f1ea]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3ee07f]" />
                  <p className="leading-relaxed">{statusMessage}</p>
                </div>
              )}

              {submitState === "error" && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#e89b3c]/45 bg-[#e89b3c]/10 p-4 text-xs text-[#f3f1ea]"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e89b3c]" />
                    <p className="leading-relaxed">{statusMessage}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3ee07f] px-4 py-2 font-semibold text-[#0c1210]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#a3b0a8]/30 bg-[#0c1210] px-4 py-2 font-semibold text-[#f3f1ea]"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#3ee07f]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
