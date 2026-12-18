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
  themeColor: "#06070b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Venkatesh M | Full-Stack Web Developer — FinTech & Real-Time Systems",
  description:
    "Portfolio of Venkatesh M, Full-Stack Web Developer experienced in FinTech and Cryptocurrency exchange platforms (Firefox.VIP), automated trading systems, real-time WebSocket dashboards, React, Next.js, Laravel, Node.js, and MERN applications.",
  keywords: [
    "Venkatesh M",
    "Full-Stack Web Developer",
    "FinTech Developer",
    "Cryptocurrency Exchange",
    "Firefox.VIP",
    "Pixel Web Solutions",
    "Next.js",
    "React.js",
    "Laravel",
    "Node.js",
    "WebSockets",
  ],
  authors: [{ name: "Venkatesh M", url: "https://github.com/Venky-github-95" }],
  creator: "Venkatesh M",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Venkatesh M | Full-Stack Web Developer",
    description:
      "Full-Stack Web Developer specializing in FinTech & Cryptocurrency platforms, real-time trading dashboards, REST APIs, and scalable web applications.",
    siteName: "Venkatesh M — Developer Portfolio",
    images: [
      {
        url: `${siteUrl}/images/venky-profile.png`,
        width: 900,
        height: 900,
        alt: "Venkatesh M — Full-Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Venkatesh M | Full-Stack Web Developer",
    description:
      "FinTech & Cryptocurrency platforms, automated trading dashboards, real-time WebSocket UIs, and full-stack web applications.",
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
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#06070b] text-slate-100 antialiased">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:outline-none"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
