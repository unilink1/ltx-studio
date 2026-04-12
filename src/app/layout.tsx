import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LTX Studio — AI Video Generation Platform",
  description:
    "AI-powered video studio: portrait lip-sync, TTS, multi-format export for TikTok, Instagram, YouTube. Serve any brand or channel.",
  openGraph: {
    title: "LTX Studio — AI Video Generation Platform",
    description:
      "AI-powered video studio: portrait lip-sync, TTS, multi-format export for TikTok, Instagram, YouTube.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LTX Studio — AI Video Generation Platform",
    description:
      "AI-powered video studio: portrait lip-sync, TTS, multi-format export for TikTok, Instagram, YouTube.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cinematic">{children}</body>
    </html>
  );
}
