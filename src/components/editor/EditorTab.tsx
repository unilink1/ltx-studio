"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { generateId } from "@/lib/utils";
import { Select } from "@/components/ui/Select";
import type { TextOverlay, AspectRatio } from "@/types";
import { FONT_FAMILIES } from "@/types";

const COLORS = [
  "#ffffff", "#000000", "#ff0000", "#00ff00", "#0000ff",
  "#ffff00", "#ff00ff", "#00ffff", "#D4AF37", "#a78bfa",
  "#f87171", "#34d399", "#fb923c", "#38bdf8",
];

const ANIMATIONS: TextOverlay["animation"][] = ["none", "fade-in", "slide-up", "typewriter", "scale"];

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "9:16": "aspect-[9/16]",
  "1:1":  "aspect-square",
  "16:9": "aspect-video",
};

const FORMAT_LABELS: Record<AspectRatio, { label: string; platform: string }> = {
  "9:16": { label: "9:16", platform: "TikTok" },
  "1:1":  { label: "1:1",  platform: "Instagram" },
  "16:9": { label: "16:9", platform: "YouTube" },
};

const IconPlus = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const IconDupe = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
const IconTrash = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" />
  </svg>
);
const IconImage = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
  </svg>
);

export function EditorTab() {
  const [overlays, setOverlays] = useState<TextOverlay[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [bgColor, setBgColor] = useState("#09090b");
  const [bgImage, setBgImage] = useState<string | null>(null);

  const selected = overlays.find((o) => o.id === selectedId) ?? null;

  const addOverlay = useCallback(() => {
    const overlay: TextOverlay = {
      id: generateId(),
      text: "Your text here",
      x: 50,
      y: 50,
      fontSize: 24,
      fontFamily: "Inter",
      color: "#ffffff",
      bgColor: "#000000",
      bgOpacity: 0.5,
      startTime: 0,
      endTime: 10,
      animation: "fade-in",
    };
    setOverlays((prev) => [...prev, overlay]);
    setSelectedId(overlay.id);
  }, []);

  const updateOverlay = useCallback((id: string, updates: Partial<TextOverlay>) => {
    setOverlays((prev) => prev.map((o) => o.id === id ? { ...o, ...updates } : o));
  }, []);

  const removeOverlay = useCallback((id: string) => {
    setOverlays((prev) => prev.filter((o) => o.id !== id));
    if (selectedId === id) setSelectedId(null);
  }, [selectedId]);

  const duplicateOverlay = useCallback((id: string) => {
    const src = overlays.find((o) => o.id === id);
    if (!src) return;
    const dup = { ...src, id: generateId(), y: Math.min(src.y + 10, 90) };
    setOverlays((prev) => [...prev, dup]);
    setSelectedId(dup.id);
  }, [overlays]);

  const handleBgUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => setBgImage(reader.result as string);
      reader.readAsDataURL(file);
    };
    input.click();
  };

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight">
            <span className="gradient-text">Text Overlay</span>
            <span className="text-foreground"> Editor</span>
          </h1>
          <p className="text-xs text-muted mt-1">Design text overlays with positioning, timing, fonts and colors</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={addOverlay}
          className="btn-primary flex items-center gap-2 py-2.5 px-4"
        >
          <IconPlus />
          Add Text Layer
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">

        {/* ════ Canvas ════ */}
        <div className="space-y-4">
          {/* Format selector */}
          <div className="flex gap-2">
            {(["9:16", "1:1", "16:9"] as AspectRatio[]).map((r) => {
              const { label, platform } = FORMAT_LABELS[r];
              return (
                <button
                  key={r}
                  onClick={() => setAspectRatio(r)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border ${
                    aspectRatio === r
                      ? "bg-accent text-white border-accent shadow-md shadow-accent/20"
                      : "bg-surface-2 border-border text-muted hover:border-accent/40 hover:text-foreground"
                  }`}
                >
                  <span className="font-mono">{label}</span>
                  <span className="opacity-70">{platform}</span>
                </button>
              );
            })}
          </div>

          {/* Canvas area */}
          <div className="flex justify-center">
            <div
              className={`relative ${ASPECT_CLASSES[aspectRatio]} w-full max-w-md rounded-2xl overflow-hidden border border-border/60`}
              style={{
                backgroundColor: bgColor,
                boxShadow: "0 8px 48px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.04)",
              }}
            >
              {bgImage && (
                <img src={bgImage} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
              )}

              {/* Overlays */}
              {overlays.map((overlay) => (
                <motion.div
                  key={overlay.id}
                  onClick={() => setSelectedId(overlay.id)}
                  className={`absolute cursor-pointer transition-all ${
                    selectedId === overlay.id
                      ? "ring-2 ring-accent ring-offset-2 ring-offset-black/50"
                      : ""
                  }`}
                  style={{
                    left: `${overlay.x}%`,
                    top: `${overlay.y}%`,
                    transform: "translate(-50%, -50%)",
                    maxWidth: "90%",
                  }}
                  initial={
                    overlay.animation === "fade-in"  ? { opacity: 0 } :
                    overlay.animation === "slide-up" ? { opacity: 0, y: 20 } :
                    overlay.animation === "scale"    ? { opacity: 0, scale: 0.5 } :
                    undefined
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div
                    className="px-3 py-1.5 rounded-lg"
                    style={{
                      backgroundColor: overlay.bgOpacity > 0
                        ? `${overlay.bgColor}${Math.round(overlay.bgOpacity * 255).toString(16).padStart(2, "0")}`
                        : "transparent",
                    }}
                  >
                    <p
                      style={{
                        color: overlay.color,
                        fontSize: `${overlay.fontSize}px`,
                        fontFamily: overlay.fontFamily,
                        fontWeight: 700,
                        lineHeight: 1.2,
                        textShadow: "0 2px 8px rgba(0,0,0,.6)",
                        whiteSpace: "pre-wrap",
                        textAlign: "center",
                      }}
                    >
                      {overlay.text}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Empty state */}
              {overlays.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <div className="w-10 h-10 rounded-2xl bg-surface-3/50 border border-border/50 flex items-center justify-center mb-3 opacity-50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                    </svg>
                  </div>
                  <p className="text-xs text-white/30 font-medium">Click &quot;Add Text Layer&quot; to start</p>
                </div>
              )}

              {/* Scan lines */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.025) 2px, rgba(0,0,0,.025) 4px)",
                }}
              />
            </div>
          </div>

          {/* Background controls */}
          <div className="flex items-center gap-3 p-3 bg-surface-2 border border-border rounded-xl">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted font-semibold">Background:</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-7 h-7 rounded-lg cursor-pointer border border-border overflow-hidden"
              />
            </div>
            <div className="h-4 w-px bg-border" />
            <button
              onClick={handleBgUpload}
              className="flex items-center gap-2 text-xs px-3 py-1.5 bg-surface-1 border border-border rounded-lg text-muted hover:text-foreground hover:border-accent/30 transition-all"
            >
              <IconImage />
              Upload Image
            </button>
            {bgImage && (
              <button
                onClick={() => setBgImage(null)}
                className="text-xs text-error hover:text-error/80 transition-colors"
              >
                Remove
              </button>
            )}
          </div>

          {/* Timeline bar */}
          {overlays.length > 0 && (
            <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-2">
              <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">Timeline</p>
              <div className="timeline-bar" />
              <div className="flex gap-2 overflow-x-auto pb-1">
                {overlays.map((o, i) => (
                  <div
                    key={o.id}
                    onClick={() => setSelectedId(o.id)}
                    className={`shrink-0 h-8 rounded-md px-2 flex items-center text-[10px] font-mono cursor-pointer transition-all border ${
                      selectedId === o.id
                        ? "bg-accent/20 border-accent/50 text-accent"
                        : "bg-surface-3 border-border text-muted"
                    }`}
                    style={{
                      width: `${Math.max(60, (o.endTime - o.startTime) * 12)}px`,
                      marginLeft: `${o.startTime * 8}px`,
                    }}
                  >
                    L{i + 1} {o.startTime}–{o.endTime}s
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ════ Properties Panel ════ */}
        <div className="space-y-4">
          {/* Layers list */}
          <div className="panel-section space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                Layers
              </p>
              <span className="text-[10px] font-mono text-muted">{overlays.length}</span>
            </div>

            {overlays.length === 0 ? (
              <div className="py-6 text-center border border-dashed border-border rounded-xl">
                <p className="text-xs text-muted">No layers yet</p>
                <p className="text-[10px] text-muted/60 mt-1">Add a text layer to start</p>
              </div>
            ) : (
              <AnimatePresence>
                {overlays.map((overlay, i) => (
                  <motion.div
                    key={overlay.id}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all border ${
                      selectedId === overlay.id
                        ? "border-accent/50 bg-accent/8"
                        : "border-border bg-surface-1 hover:border-accent/25"
                    }`}
                    onClick={() => setSelectedId(overlay.id)}
                  >
                    <span className="text-[10px] text-muted font-mono w-5 text-center">{i + 1}</span>
                    <span className="text-xs flex-1 truncate text-foreground/80">{overlay.text}</span>
                    <div className="flex gap-0.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); duplicateOverlay(overlay.id); }}
                        title="Duplicate"
                        className="p-1.5 rounded-md text-muted hover:text-accent hover:bg-accent/10 transition-colors"
                      >
                        <IconDupe />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeOverlay(overlay.id); }}
                        title="Delete"
                        className="p-1.5 rounded-md text-muted hover:text-error hover:bg-error/10 transition-colors"
                      >
                        <IconTrash />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Properties */}
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="panel-section space-y-4"
            >
              <p className="text-[11px] font-bold text-foreground uppercase tracking-wide">Properties</p>

              {/* Text */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Text</label>
                <textarea
                  value={selected.text}
                  onChange={(e) => updateOverlay(selected.id, { text: e.target.value })}
                  rows={2}
                  className="input-cinema resize-none"
                />
              </div>

              {/* Position */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">X</label>
                    <span className="text-[10px] font-mono text-accent">{selected.x}%</span>
                  </div>
                  <input
                    type="range" min={0} max={100} value={selected.x}
                    onChange={(e) => updateOverlay(selected.id, { x: Number(e.target.value) })}
                    className="w-full accent-[#a78bfa]"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Y</label>
                    <span className="text-[10px] font-mono text-accent">{selected.y}%</span>
                  </div>
                  <input
                    type="range" min={0} max={100} value={selected.y}
                    onChange={(e) => updateOverlay(selected.id, { y: Number(e.target.value) })}
                    className="w-full accent-[#a78bfa]"
                  />
                </div>
              </div>

              {/* Font */}
              <div className="grid grid-cols-2 gap-3">
                <Select
                  label="Font"
                  value={selected.fontFamily}
                  onChange={(v) => updateOverlay(selected.id, { fontFamily: v })}
                  options={FONT_FAMILIES.map((f) => ({ value: f, label: f }))}
                />
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Size</label>
                    <span className="text-[10px] font-mono text-accent">{selected.fontSize}px</span>
                  </div>
                  <input
                    type="range" min={10} max={72} value={selected.fontSize}
                    onChange={(e) => updateOverlay(selected.id, { fontSize: Number(e.target.value) })}
                    className="w-full accent-[#a78bfa] mt-2"
                  />
                </div>
              </div>

              {/* Text color */}
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Text Color</label>
                <div className="flex flex-wrap gap-1.5">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => updateOverlay(selected.id, { color: c })}
                      className={`w-7 h-7 rounded-lg border-2 transition-all ${
                        selected.color === c
                          ? "border-accent scale-110 shadow-md"
                          : "border-transparent hover:border-border"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              {/* BG color + opacity */}
              <div className="space-y-2">
                <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Background</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={selected.bgColor}
                    onChange={(e) => updateOverlay(selected.id, { bgColor: e.target.value })}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-border overflow-hidden"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between">
                      <label className="text-[10px] text-muted">Opacity</label>
                      <span className="text-[10px] font-mono text-accent">{Math.round(selected.bgOpacity * 100)}%</span>
                    </div>
                    <input
                      type="range" min={0} max={1} step={0.05} value={selected.bgOpacity}
                      onChange={(e) => updateOverlay(selected.id, { bgOpacity: Number(e.target.value) })}
                      className="w-full accent-[#a78bfa]"
                    />
                  </div>
                </div>
              </div>

              {/* Timing */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Start</label>
                    <span className="text-[10px] font-mono text-accent">{selected.startTime}s</span>
                  </div>
                  <input
                    type="range" min={0} max={30} step={0.5} value={selected.startTime}
                    onChange={(e) => updateOverlay(selected.id, { startTime: Number(e.target.value) })}
                    className="w-full accent-[#a78bfa]"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">End</label>
                    <span className="text-[10px] font-mono text-accent">{selected.endTime}s</span>
                  </div>
                  <input
                    type="range" min={0} max={30} step={0.5} value={selected.endTime}
                    onChange={(e) => updateOverlay(selected.id, { endTime: Number(e.target.value) })}
                    className="w-full accent-[#a78bfa]"
                  />
                </div>
              </div>

              {/* Animation */}
              <Select
                label="Animation"
                value={selected.animation}
                onChange={(v) => updateOverlay(selected.id, { animation: v as TextOverlay["animation"] })}
                options={ANIMATIONS.map((a) => ({
                  value: a,
                  label: a === "none"
                    ? "None"
                    : a.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "),
                }))}
              />
            </motion.div>
          )}

          {!selected && overlays.length > 0 && (
            <div className="px-4 py-8 text-center border border-dashed border-border rounded-xl">
              <p className="text-xs text-muted">Select a layer to edit its properties</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
