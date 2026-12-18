"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Info, Mail, Phone, Send } from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/TechLogos";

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

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedReady, setValidatedReady] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setValidatedReady(false);
      return;
    }
    setValidatedReady(true);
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
      className="relative border-t border-white/[0.08] bg-[#0c0d10] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Ready to Build"
          accent="Together?"
          description="Open to Full-Stack Web Developer roles, FinTech & real-time engineering projects, and technical collaborations."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="space-y-3.5 lg:col-span-5"
          >
            <div className="editorial-panel rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c8f560]/35 bg-[#0c0d10] text-[#c8f560]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${DEVELOPER.email}`}
                      className="block truncate font-display text-sm font-semibold text-[#f3efe6] hover:text-[#c8f560]"
                    >
                      {DEVELOPER.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0c0d10] text-zinc-300 hover:border-[#c8f560]/60 hover:text-[#c8f560]"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-[#c8f560]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <a
              href={`tel:${DEVELOPER.phone.replace(/\s+/g, "")}`}
              className="editorial-panel editorial-panel-hover flex items-center gap-3.5 rounded-xl p-4 sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c8f560]/35 bg-[#0c0d10] text-[#c8f560]">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Phone
                </p>
                <p className="font-display text-sm font-semibold text-[#f3efe6]">
                  {DEVELOPER.phone}
                </p>
              </div>
            </a>

            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-panel editorial-panel-hover flex items-center gap-3.5 rounded-xl p-4 sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c8f560]/35 bg-[#0c0d10] text-[#c8f560]">
                <LinkedInIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  LinkedIn
                </p>
                <p className="font-display text-sm font-semibold text-[#f3efe6]">
                  linkedin.com/in/venkatesh-m-vk090503
                </p>
              </div>
            </a>

            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-panel editorial-panel-hover flex items-center gap-3.5 rounded-xl p-4 sm:p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c8f560]/35 bg-[#0c0d10] text-[#c8f560]">
                <GitHubIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  GitHub
                </p>
                <p className="font-display text-sm font-semibold text-[#f3efe6]">
                  github.com/Venky-github-95
                </p>
              </div>
            </a>
          </motion.div>

          {/* Interactive Inquiry Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="editorial-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-zinc-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setValidatedReady(false);
                    }}
                    placeholder="Recruiter / Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0c0d10] px-4 py-2.5 text-sm text-[#f3efe6] placeholder:text-zinc-600 focus:border-[#c8f560] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-zinc-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setValidatedReady(false);
                    }}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0c0d10] px-4 py-2.5 text-sm text-[#f3efe6] placeholder:text-zinc-600 focus:border-[#c8f560] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    setValidatedReady(false);
                  }}
                  placeholder="Full-Stack Role / FinTech Project Inquiry"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0c0d10] px-4 py-2.5 text-sm text-[#f3efe6] placeholder:text-zinc-600 focus:border-[#c8f560] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setValidatedReady(false);
                  }}
                  placeholder="Tell me about the team, project, or opportunity..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-[#0c0d10] px-4 py-2.5 text-sm text-[#f3efe6] placeholder:text-zinc-600 focus:border-[#c8f560] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c8f560] px-6 py-3 text-sm font-semibold text-[#0c0d10] transition-transform hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                <span>Validate &amp; Prepare Message</span>
              </button>

              {validatedReady && (
                <div
                  role="status"
                  className="rounded-xl border border-[#c8f560]/35 bg-[#c8f560]/10 p-4 text-xs text-zinc-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c8f560]" />
                    <div className="space-y-2.5">
                      <p className="leading-relaxed">
                        Message validated. Since this static portfolio has no
                        backend mail server, open it directly in your email app
                        or copy the formatted draft:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#c8f560] px-3.5 py-2 font-semibold text-[#0c0d10]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open Email App
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0c0d10] px-3.5 py-2 font-semibold text-zinc-200"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#c8f560]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy Draft
                            </>
                          )}
                        </button>
                      </div>
                    </div>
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
