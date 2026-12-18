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
  themeColor: "#0c0d10",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Venkatesh M — Full-Stack Web Developer | FinTech & Real-Time Systems",
  description:
    "Portfolio of Venkatesh M, Full-Stack Web Developer at Pixel Web Solutions (June 2025 – Nov 2026) specializing in FinTech & Cryptocurrency platforms (firefox.vip), real-time trading dashboards, MERN stack, and Laravel engineering.",
  keywords: [
    "Venkatesh M",
    "Full-Stack Web Developer",
    "firefox.vip",
    "Pixel Web Solutions",
    "FinTech Developer",
    "Cryptocurrency Exchange",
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
    title: "Venkatesh M — Full-Stack Web Developer",
    description:
      "FinTech & Cryptocurrency platform development (firefox.vip), real-time WebSocket dashboards, and full-stack MERN & Laravel web applications.",
    siteName: "Venkatesh M Portfolio",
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
    title: "Venkatesh M — Full-Stack Web Developer",
    description:
      "Full-Stack Web Developer specializing in FinTech, Cryptocurrency exchanges (firefox.vip), and scalable web systems.",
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
      <body className="min-h-screen bg-[#0c0d10] text-[#f3efe6] antialiased">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#c8f560] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0c0d10] focus:outline-none"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
