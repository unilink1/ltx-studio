"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StudioTab } from "./studio/StudioTab";
import { GalleryTab } from "./gallery/GalleryTab";
import { TemplatesTab } from "./templates/TemplatesTab";
import { EbooksTab } from "./ebooks/EbooksTab";
import { StatsTab } from "./stats/StatsTab";
import { CalendarTab } from "./calendar/CalendarTab";
import { CarouselTab } from "./carousel/CarouselTab";
import type { Tab, Template, Niche } from "@/types";

interface NavItem {
  id: Tab | "carousel";
  label: string;
  icon: string;
  shortLabel: string;
}

const NAV: NavItem[] = [
  { id: "studio", label: "Studio", icon: "🎬", shortLabel: "Studio" },
  { id: "gallery", label: "Galerie", icon: "🎞️", shortLabel: "Galerie" },
  { id: "templates", label: "Templates", icon: "✨", shortLabel: "Templates" },
  { id: "ebooks", label: "Ebooks", icon: "📖", shortLabel: "Ebooks" },
  { id: "stats", label: "Stats", icon: "📊", shortLabel: "Stats" },
  { id: "calendar", label: "Calendrier", icon: "📅", shortLabel: "Calendrier" },
  { id: "carousel", label: "Carrousel", icon: "🎠", shortLabel: "Carrousel" },
];

export function DashboardLayout() {
  const [activeTab, setActiveTab] = useState<NavItem["id"]>("studio");
  const [studioNiche, setStudioNiche] = useState<Niche | null>(null);
  const [studioTemplate, setStudioTemplate] = useState<Template | null>(null);

  const handleUseTemplate = useCallback((template: Template, niche: Niche) => {
    setStudioNiche(niche);
    setStudioTemplate(template);
    setActiveTab("studio");
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-4 md:px-6 py-3 sticky top-0 z-40 bg-background/90 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-[#D4AF37] flex items-center justify-center shadow-lg shadow-accent/25">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <div>
              <span className="text-sm font-black tracking-tight">Elles Sombres</span>
              <span className="text-[10px] text-muted ml-2 font-mono">Studio</span>
            </div>
            <span className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] font-mono">
              v3.0
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 p-1 bg-card rounded-xl">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  activeTab === item.id
                    ? "bg-gradient-to-r from-accent to-[#D4AF37] text-white shadow-md"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Status */}
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="hidden sm:inline">Replicate API</span>
          </div>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border">
        <div className="flex items-center justify-around px-2 py-2">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg transition-all ${
                activeTab === item.id ? "text-accent" : "text-muted"
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              <span className="text-[9px] font-medium">{item.shortLabel}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-6 py-8 pb-24 lg:pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "studio" && <StudioTab />}
            {activeTab === "gallery" && <GalleryTab />}
            {activeTab === "templates" && <TemplatesTab onUseTemplate={handleUseTemplate} />}
            {activeTab === "ebooks" && <EbooksTab />}
            {activeTab === "stats" && <StatsTab />}
            {activeTab === "calendar" && <CalendarTab />}
            {activeTab === "carousel" && <CarouselTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
