import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import Loading from "./loading";

export const metadata: Metadata = {
  title: "LTX Studio — AI Video Generation Platform",
  description:
    "Create cinematic AI-powered videos with portrait lip-sync, TTS voices, and multi-format export for TikTok, Instagram, and YouTube.",
  openGraph: {
    title: "LTX Studio — AI Video Generation Platform",
    description:
      "Create cinematic AI-powered videos with portrait lip-sync, TTS voices, and multi-format export.",
    type: "website",
  },
};

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <DashboardLayout />
    </Suspense>
  );
}
