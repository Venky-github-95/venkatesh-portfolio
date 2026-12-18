import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space",
  display: "swap",
  weight: "300 700",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "100 800",
});

const siteUrl = "https://venky-github-95.github.io/venkatesh-portfolio";

export const viewport: Viewport = {
  themeColor: "#0f1b2d",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Venkatesh M — Full Stack Web Developer | FinTech & Real-Time Systems",
  description:
    "Portfolio of Venkatesh M, Full Stack Web Developer (~1.5 years experience, previously at Pixel Web Solutions: June 16, 2025 – November 30, 2026) specializing in cryptocurrency platforms (firefox.vip), copy trading engines, WebSockets, Telegram Mini Apps, and independent MERN/Laravel builds.",
  keywords: [
    "Venkatesh M",
    "Full Stack Web Developer",
    "Pixel Web Solutions",
    "firefox.vip",
    "Cryptocurrency Trading Platforms",
    "Copy Trading Engine",
    "WebSockets",
    "Next.js",
    "React.js",
    "Laravel",
  ],
  authors: [{ name: "Venkatesh M", url: "https://github.com/Venky-github-95" }],
  creator: "Venkatesh M",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Venkatesh M — Full Stack Web Developer",
    description:
      "Previous experience at Pixel Web Solutions (firefox.vip, Copy Trading, WebSockets, Telegram Mini Apps) and independent MERN & PHP/MySQL software products.",
    siteName: "Venkatesh M Portfolio",
    images: [
      {
        url: `${siteUrl}/images/venky-profile.png`,
        width: 900,
        height: 900,
        alt: "Venkatesh M — Full Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Venkatesh M — Full Stack Web Developer",
    description:
      "~1.5 years experience building FinTech & Cryptocurrency platforms, real-time WebSocket systems, and full-stack web apps.",
    images: [`${siteUrl}/images/venky-profile.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0f1b2d] text-slate-50 antialiased">
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-teal-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101b2d] focus:outline-none"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
