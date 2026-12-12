import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AgentConsole } from "@/app/components/AgentConsole";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  weight: ["300", "400"],
  subsets: ["latin"],
  display: "swap",
});

const title = "Juan Figuera — Product at the intersection of payments, AI, and authority";
const description =
  "Juan Figuera is Director of Product Management at American Express Digital Labs. Building APOA, an open-source authorization framework for AI agents on top of MCP.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.juanfiguera.com"),
  title,
  description,
  authors: [{ name: "Juan Figuera" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@juanbfiguera",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // data-scroll-behavior lets Next turn off smooth scrolling while it changes
  // pages, so a new page opens at the top instead of gliding up from the old
  // scroll position.
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${plex.variable} ${mono.variable}`}>
      <body>
        {children}
        <AgentConsole />
      </body>
      <GoogleAnalytics gaId="G-BMMF2HFNJW" />
    </html>
  );
}
