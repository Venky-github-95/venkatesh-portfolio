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
  themeColor: "#040711",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Venkatesh M | Full Stack Web Developer — FinTech & Real-Time Systems",
  description:
    "Portfolio of Venkatesh M, Full Stack Web Developer with 1.5+ years of professional experience at Pixel Web Solutions building FinTech platforms, cryptocurrency trading interfaces, real-time dashboards, and scalable web applications.",
  keywords: [
    "Venkatesh M",
    "Full Stack Web Developer",
    "Next.js Developer",
    "React Developer",
    "FinTech Developer",
    "Cryptocurrency Trading Platform",
    "WebSockets",
    "Laravel",
    "Node.js",
    "Pixel Web Solutions",
  ],
  authors: [{ name: "Venkatesh M", url: "https://github.com/Venky-github-95" }],
  creator: "Venkatesh M",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Venkatesh M | Full Stack Web Developer",
    description:
      "Building scalable, high-performance FinTech & Cryptocurrency web applications, real-time trading interfaces, and interactive user experiences.",
    siteName: "Venkatesh M Portfolio",
    images: [
      {
        url: `${siteUrl}/images/profile.jpeg`,
        width: 800,
        height: 800,
        alt: "Venkatesh M — Full Stack Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Venkatesh M | Full Stack Web Developer",
    description:
      "Full Stack Web Developer specializing in FinTech, Cryptocurrency platforms, real-time WebSocket systems, and modern UI engineering.",
    images: [`${siteUrl}/images/profile.jpeg`],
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
      <body className="min-h-screen bg-[#040711] text-slate-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
