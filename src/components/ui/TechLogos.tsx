"use client";

import React from "react";

interface TechLogoProps {
  logoKey: string;
  className?: string;
}

export function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function TechLogo({ logoKey, className = "w-6 h-6" }: TechLogoProps) {
  switch (logoKey) {
    case "html5":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#E34F26" />
          <path d="M16 5v22l7.3-2.8L25 5H16z" fill="#EF652A" />
          <path
            d="M16 13.5h-4.5l-.3-3.2H16V7.2H8.2l.8 9.4H16v-3.1zm0 8.1l-3.8-1-.2-2.6H9l.4 5 6.6 1.9v-3.3z"
            fill="#EBEBEB"
          />
          <path
            d="M16 13.5v3.1h3.7l-.4 4-3.3 1v3.3l6.6-1.9.8-9.5H16zm0-6.3v3.1h7.4l.3-3.1H16z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#1572B6" />
          <path d="M16 5v22l7.3-2.8L25 5H16z" fill="#33A9DC" />
          <path
            d="M16 13.5h-4.5l-.3-3.1H16V7.2H8.2l.8 9.4H16v-3.1zm0 8.1l-3.8-1-.2-2.6H9l.4 5 6.6 1.9v-3.3z"
            fill="#EBEBEB"
          />
          <path
            d="M16 13.5v3.1h3.7l-.4 4-3.3 1v3.3l6.6-1.9.8-9.5H16zm0-6.3v3.1h7.4l.3-3.1H16z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
          <path
            d="M17.6 22.4c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.8 1.4-3.2 3.5-3.2 1.5 0 2.6.5 3.4 1.9l-1.9 1.2c-.4-.7-.9-1-1.5-1s-1.1.4-1.1 1c0 .7.4 1 1.5 1.4l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.3-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6l2.1-1zm-7.4.2c.4.7.7 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.7-3.7 3.7-2 0-3.2-1-3.8-2.3l2.1-1.2z"
            fill="#0F172A"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#61DAFB"
            strokeWidth="1.6"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke="#61DAFB"
            strokeWidth="1.6"
            transform="rotate(120 16 16)"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#0B1120" stroke="#E2E8F0" strokeWidth="1.6" />
          <path d="M11.5 21.5V10.5l10.8 13.7" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M20.5 10.5v7.2" stroke="url(#next-fade)" strokeWidth="2.1" strokeLinecap="round" />
          <defs>
            <linearGradient id="next-fade" x1="20.5" y1="10.5" x2="20.5" y2="18.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#7952B3" />
          <path
            d="M11.5 9.5h5.2c2.2 0 3.7 1.1 3.7 3 0 1.3-.8 2.4-2 2.7v.1c1.6.3 2.5 1.4 2.5 3 0 2.2-1.7 3.5-4.3 3.5h-5.1V9.5zm2.4 5h2.4c1.2 0 1.9-.6 1.9-1.6 0-1-.7-1.5-1.9-1.5h-2.4v3.1zm0 5.4h2.6c1.4 0 2.2-.6 2.2-1.8s-.8-1.7-2.2-1.7h-2.6v3.5z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "tailwindcss":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 8c-4 0-6.5 2-7.5 6 1.5-2 3.2-2.7 5.2-2.2 1.2.3 2 1.1 2.9 2 1.5 1.5 3.2 3.2 7 3.2 4 0 6.5-2 7.5-6-1.5 2-3.2 2.7-5.2 2.2-1.2-.3-2-1.1-2.9-2C21.5 9.7 19.8 8 16 8zm-7.5 9c-4 0-6.5 2-7.5 6 1.5-2 3.2-2.7 5.2-2.2 1.2.3 2 1.1 2.9 2 1.5 1.5 3.2 3.2 7 3.2 4 0 6.5-2 7.5-6-1.5 2-3.2 2.7-5.2 2.2-1.2-.3-2-1.1-2.9-2-1.5-1.5-3.2-3.2-7-3.2z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="14" ry="8.5" fill="#777BB4" />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            php
          </text>
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M5 8l5.5-3 5.5 3v7.5l5.5-3 5.5 3v6.5L16 28 5 22V8z"
            stroke="#FF2D20"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="rgba(255,45,32,0.14)"
          />
          <path d="M5 15.5l5.5 3 5.5-3m0 0v6.5l5.5-3" stroke="#FF2D20" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 3l11 6.4v13.2L16 29 5 22.6V9.4L16 3z"
            fill="rgba(16,185,129,0.16)"
            stroke="#22C55E"
            strokeWidth="2"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#4ADE80"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.6" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="monospace"
          >
            ex
          </text>
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M15.8 4c-5.2 0-4.9 2.3-4.9 2.3v2.4h5v.8H8.8S5 9 5 14.5s3.3 5.2 3.3 5.2h2v-2.6s-.1-3.3 3.2-3.3h5.4s3-.1 3-3V6.9S22.4 4 15.8 4zm-2.9 1.7a1 1 0 110 2 1 1 0 010-2z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28c5.2 0 4.9-2.3 4.9-2.3v-2.4h-5v-.8h7.1s3.8.5 3.8-5-3.3-5.2-3.3-5.2h-2v2.6s.1 3.3-3.2 3.3h-5.4s-3 .1-3 3v3.9S9.6 28 16.2 28zm2.9-1.7a1 1 0 110-2 1 1 0 010 2z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 3s6.5 6.8 6.5 13.7c0 4.8-2.9 8.2-5.7 9.8l-.8 2.5-.8-2.5c-2.8-1.6-5.7-5-5.7-9.8C9.5 9.8 16 3 16 3z"
            fill="#10B981"
          />
          <path d="M16 6v20.5" stroke="#064E3B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="2" fill="rgba(56,189,248,0.14)" />
          <path d="M6.5 8.5v14c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8v-14" stroke="#38BDF8" strokeWidth="2" />
          <path d="M6.5 15.5c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8" stroke="#F59E0B" strokeWidth="1.8" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect
            x="16"
            y="2.6"
            width="19"
            height="19"
            rx="3.2"
            transform="rotate(45 16 2.6)"
            fill="#F05032"
          />
          <circle cx="13" cy="12" r="2" fill="#FFFFFF" />
          <circle cx="19" cy="16" r="2" fill="#FFFFFF" />
          <circle cx="13" cy="20" r="2" fill="#FFFFFF" />
          <path d="M13 8v12m0-8l6 4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3C8.82 3 3 8.82 3 16c0 5.75 3.73 10.62 8.9 12.34.65.12.89-.28.89-.63 0-.31-.01-1.13-.02-2.22-3.62.79-4.38-1.75-4.38-1.75-.59-1.5-1.45-1.9-1.45-1.9-1.18-.81.09-.79.09-.79 1.31.09 2 1.34 2 1.34 1.16 1.99 3.05 1.42 3.79 1.08.12-.84.45-1.42.83-1.74-2.89-.33-5.93-1.45-5.93-6.44 0-1.42.51-2.58 1.34-3.49-.13-.33-.58-1.66.13-3.45 0 0 1.1-.35 3.58 1.33a12.5 12.5 0 016.52 0c2.48-1.68 3.58-1.33 3.58-1.33.71 1.79.26 3.12.13 3.45.84.91 1.34 2.07 1.34 3.49 0 5-3.05 6.1-5.95 6.43.47.4.88 1.2.88 2.41 0 1.74-.02 3.14-.02 3.57 0 .35.24.76.9.63C25.27 26.62 29 21.74 29 16c0-7.18-5.82-13-13-13z"
            fill="#F8FAFC"
          />
        </svg>
      );
    case "rest":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="6" width="26" height="20" rx="5" fill="rgba(59,130,246,0.16)" stroke="#60A5FA" strokeWidth="1.8" />
          <path d="M11 12l-4 4 4 4M21 12l4 4-4 4M18 11l-4 10" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "websockets":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="rgba(16,185,129,0.12)" stroke="#10B981" strokeWidth="1.8" />
          <path d="M9 13h10l-3-3M23 19H13l3 3" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="8" cy="16" r="3.2" stroke="#A78BFA" strokeWidth="2" />
          <circle cx="24" cy="9" r="3.2" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="24" cy="23" r="3.2" stroke="#34D399" strokeWidth="2" />
          <path d="M11 14.7l10-4.4M11 17.3l10 4.4" stroke="#94A3B8" strokeWidth="1.8" />
        </svg>
      );
    case "compass":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="rgba(16,185,129,0.15)" stroke="#10B981" strokeWidth="1.8" />
          <path d="M19.8 12.2l-2.3 5.5-5.3 2.1 2.1-5.3 5.5-2.3z" fill="#34D399" stroke="#ECFDF5" strokeWidth="1.2" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M9 12l4 4-4 4M15 20h7" stroke="#2DD4BF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M16 4l2.8 7.2L26 14l-7.2 2.8L16 24l-2.8-7.2L6 14l7.2-2.8L16 4z" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="2" fill="#2DD4BF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10" stroke="#60A5FA" strokeWidth="2" />
        </svg>
      );
  }
}
