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
  "1:1": "aspect-square",
  "16:9": "aspect-video",
};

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold">Text Overlay Editor</h2>
          <p className="text-xs text-muted mt-0.5">Design text overlays with positioning, timing, fonts and colors</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={addOverlay}
          className="px-4 py-2 bg-gradient-to-r from-accent to-[#D4AF37] text-white text-sm font-bold rounded-lg"
        >
          + Add Text
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        {/* Canvas Preview */}
        <div className="space-y-4">
          {/* Format selector */}
          <div className="flex gap-2">
            {(["9:16", "1:1", "16:9"] as AspectRatio[]).map((r) => (
              <button
                key={r}
                onClick={() => setAspectRatio(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  aspectRatio === r
                    ? "bg-accent text-white"
                    : "bg-card border border-border text-muted hover:border-accent/40"
                }`}
              >
                {r} {r === "9:16" ? "TikTok" : r === "1:1" ? "Instagram" : "YouTube"}
              </button>
            ))}
          </div>

          {/* Canvas */}
          <div className="flex justify-center">
            <div
              className={`relative ${ASPECT_CLASSES[aspectRatio]} w-full max-w-md rounded-2xl overflow-hidden border border-border`}
              style={{ backgroundColor: bgColor }}
            >
              {bgImage && (
                <img src={bgImage} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
              )}

              {/* Render overlays */}
              {overlays.map((overlay) => (
                <motion.div
                  key={overlay.id}
                  onClick={() => setSelectedId(overlay.id)}
                  className={`absolute cursor-pointer transition-all ${
                    selectedId === overlay.id ? "ring-2 ring-accent ring-offset-2 ring-offset-black/50" : ""
                  }`}
                  style={{
                    left: `${overlay.x}%`,
                    top: `${overlay.y}%`,
                    transform: "translate(-50%, -50%)",
                    maxWidth: "90%",
                  }}
                  initial={overlay.animation === "fade-in" ? { opacity: 0 } :
                           overlay.animation === "slide-up" ? { opacity: 0, y: 20 } :
                           overlay.animation === "scale" ? { opacity: 0, scale: 0.5 } :
                           undefined}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div
                    className="px-3 py-1.5 rounded-md"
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
                        textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                        whiteSpace: "pre-wrap",
                        textAlign: "center",
                      }}
                    >
                      {overlay.text}
                    </p>
                  </div>
                </motion.div>
              ))}

              {overlays.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <p className="text-3xl mb-3 opacity-30">🔤</p>
                  <p className="text-sm text-white/30">Click &quot;+ Add Text&quot; to start editing</p>
                </div>
              )}
            </div>
          </div>

          {/* Background controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">BG Color:</span>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-7 h-7 rounded cursor-pointer border border-border"
              />
            </div>
            <button
              onClick={() => {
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
              }}
              className="text-xs px-3 py-1.5 bg-card border border-border rounded-lg text-muted hover:text-foreground"
            >
              Upload BG Image
            </button>
            {bgImage && (
              <button onClick={() => setBgImage(null)} className="text-xs text-error hover:underline">
                Remove
              </button>
            )}
          </div>
        </div>

        {/* Properties Panel */}
        <div className="space-y-4">
          {/* Overlay list */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted">Layers ({overlays.length})</p>
            <AnimatePresence>
              {overlays.map((overlay, i) => (
                <motion.div
                  key={overlay.id}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all border ${
                    selectedId === overlay.id
                      ? "border-accent bg-accent/10"
                      : "border-border bg-card hover:border-accent/30"
                  }`}
                  onClick={() => setSelectedId(overlay.id)}
                >
                  <span className="text-[10px] text-muted font-mono w-4">{i + 1}</span>
                  <span className="text-xs flex-1 truncate">{overlay.text}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); duplicateOverlay(overlay.id); }}
                    className="text-[10px] text-muted hover:text-accent px-1"
                    title="Duplicate"
                  >
                    ⧉
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeOverlay(overlay.id); }}
                    className="text-[10px] text-muted hover:text-error px-1"
                    title="Delete"
                  >
                    ✕
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Selected overlay properties */}
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 p-4 bg-card border border-border rounded-xl"
            >
              <p className="text-xs font-bold text-foreground">Properties</p>

              {/* Text */}
              <div className="space-y-1.5">
                <label className="text-xs text-muted">Text</label>
                <textarea
                  value={selected.text}
                  onChange={(e) => updateOverlay(selected.id, { text: e.target.value })}
                  rows={2}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-accent/50"
                />
              </div>

              {/* Position */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">X: {selected.x}%</label>
                  <input
                    type="range" min={0} max={100} value={selected.x}
                    onChange={(e) => updateOverlay(selected.id, { x: Number(e.target.value) })}
                    className="w-full accent-accent"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Y: {selected.y}%</label>
                  <input
                    type="range" min={0} max={100} value={selected.y}
                    onChange={(e) => updateOverlay(selected.id, { y: Number(e.target.value) })}
                    className="w-full accent-accent"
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
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Size: {selected.fontSize}px</label>
                  <input
                    type="range" min={10} max={72} value={selected.fontSize}
                    onChange={(e) => updateOverlay(selected.id, { fontSize: Number(e.target.value) })}
                    className="w-full accent-accent"
                  />
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-2">
                <label className="text-xs text-muted">Text Color</label>
                <div className="flex flex-wrap gap-1.5">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => updateOverlay(selected.id, { color: c })}
                      className={`w-6 h-6 rounded-md border-2 transition-all ${
                        selected.color === c ? "border-accent scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-muted">Background</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={selected.bgColor}
                    onChange={(e) => updateOverlay(selected.id, { bgColor: e.target.value })}
                    className="w-7 h-7 rounded cursor-pointer border border-border"
                  />
                  <div className="flex-1 space-y-1">
                    <label className="text-[10px] text-muted">Opacity: {Math.round(selected.bgOpacity * 100)}%</label>
                    <input
                      type="range" min={0} max={1} step={0.05} value={selected.bgOpacity}
                      onChange={(e) => updateOverlay(selected.id, { bgOpacity: Number(e.target.value) })}
                      className="w-full accent-accent"
                    />
                  </div>
                </div>
              </div>

              {/* Timing */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Start: {selected.startTime}s</label>
                  <input
                    type="range" min={0} max={30} step={0.5} value={selected.startTime}
                    onChange={(e) => updateOverlay(selected.id, { startTime: Number(e.target.value) })}
                    className="w-full accent-accent"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">End: {selected.endTime}s</label>
                  <input
                    type="range" min={0} max={30} step={0.5} value={selected.endTime}
                    onChange={(e) => updateOverlay(selected.id, { endTime: Number(e.target.value) })}
                    className="w-full accent-accent"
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
                  label: a === "none" ? "None" : a.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" "),
                }))}
              />
            </motion.div>
          )}

          {!selected && overlays.length > 0 && (
            <div className="px-4 py-6 text-center border border-dashed border-border rounded-xl">
              <p className="text-xs text-muted">Select a text layer to edit its properties</p>
            </div>
          )}

          {overlays.length === 0 && (
            <div className="px-4 py-8 text-center border border-dashed border-border rounded-xl">
              <p className="text-2xl mb-2 opacity-30">🔤</p>
              <p className="text-xs text-muted">No text overlays yet</p>
              <p className="text-[10px] text-muted/60 mt-1">Click &quot;+ Add Text&quot; to create one</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
