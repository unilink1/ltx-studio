"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StudioTab } from "./studio/StudioTab";
import { GalleryTab } from "./gallery/GalleryTab";
import { TemplatesTab } from "./templates/TemplatesTab";
import { EditorTab } from "./editor/EditorTab";
import { StatsTab } from "./stats/StatsTab";
import { CalendarTab } from "./calendar/CalendarTab";
import type { Tab, Template, Niche } from "@/types";

interface NavItem {
  id: Tab;
  label: string;
  icon: React.ReactNode;
  shortLabel: string;
}

/* ── SVG icons inline légers ── */
const IconStudio = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>
);
const IconGallery = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);
const IconTemplates = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
const IconEditor = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const IconStats = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);
const IconCalendar = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const NAV: NavItem[] = [
  { id: "studio",    label: "Studio",    icon: <IconStudio />,    shortLabel: "Studio" },
  { id: "gallery",   label: "Gallery",   icon: <IconGallery />,   shortLabel: "Gallery" },
  { id: "templates", label: "Templates", icon: <IconTemplates />, shortLabel: "Templates" },
  { id: "editor",    label: "Editor",    icon: <IconEditor />,    shortLabel: "Editor" },
  { id: "stats",     label: "Dashboard", icon: <IconStats />,     shortLabel: "Stats" },
  { id: "calendar",  label: "Planner",   icon: <IconCalendar />,  shortLabel: "Planner" },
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
    <div className="flex flex-col min-h-screen bg-cinematic">
      {/* ── Header ── */}
      <header className="studio-header px-4 md:px-6 py-0">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between h-14">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-[#D4AF37] flex items-center justify-center shadow-lg glow-violet-sm shrink-0">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-black tracking-tight">
                <span className="gradient-text">LTX</span>
                <span className="text-foreground"> Studio</span>
              </span>
              <span className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded-full bg-accent/10 text-accent font-mono border border-accent/20">
                v4.0
              </span>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 p-1 bg-surface-2 rounded-2xl border border-border">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                aria-label={item.label}
                aria-current={activeTab === item.id ? "page" : undefined}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  activeTab === item.id
                    ? "nav-pill-active"
                    : "text-muted hover:text-foreground hover:bg-surface-3"
                }`}
              >
                <span className="opacity-80">{item.icon}</span>
                <span>{item.label}</span>
                {activeTab === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-xl"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Status badge */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-2 border border-border text-xs text-muted">
              <span className="status-dot-live" />
              <span className="hidden sm:inline font-medium">Replicate API</span>
            </div>
          </div>
        </div>

        {/* Separator lumineux */}
        <div className="separator-glow" />
      </header>

      {/* ── Mobile bottom nav ── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-strong border-t border-border safe-bottom">
        <div className="flex items-center justify-around px-2 py-2.5">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              aria-label={item.label}
              aria-current={activeTab === item.id ? "page" : undefined}
              className={`flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? "text-accent"
                  : "text-muted"
              }`}
            >
              <span className={`transition-all ${activeTab === item.id ? "scale-110" : ""}`}>
                {item.icon}
              </span>
              <span className="text-[9px] font-semibold">{item.shortLabel}</span>
              {activeTab === item.id && (
                <motion.span
                  layoutId="mobile-nav-dot"
                  className="absolute bottom-1.5 w-1 h-1 rounded-full bg-accent"
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Main content ── */}
      <main className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-6 pt-8 pb-28 lg:pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          >
            {activeTab === "studio"    && <StudioTab />}
            {activeTab === "gallery"   && <GalleryTab />}
            {activeTab === "templates" && <TemplatesTab onUseTemplate={handleUseTemplate} />}
            {activeTab === "editor"    && <EditorTab />}
            {activeTab === "stats"     && <StatsTab />}
            {activeTab === "calendar"  && <CalendarTab />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
