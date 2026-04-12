"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TextOverlayEditorProps {
  title: string;
  setTitle: (v: string) => void;
  subtitle: string;
  setSubtitle: (v: string) => void;
}

export function TextOverlayEditor({ title, setTitle, subtitle, setSubtitle }: TextOverlayEditorProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-card border border-border rounded-xl text-sm hover:border-accent/40 transition-colors"
      >
        <span className="flex items-center gap-2">
          <span>🔤</span>
          <span>Texte overlay</span>
        </span>
        <span className="text-muted text-xs">{open ? "▲" : "▼"}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted">Titre principal</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Ce que son silence cache..."
                  className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted">Sous-titre</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Ex: Elles Sombres • Psychologie"
                  className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                />
              </div>
              {(title || subtitle) && (
                <div className="relative aspect-[9/16] max-h-40 bg-black rounded-lg overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    {title && (
                      <p className="text-white font-bold text-sm leading-tight">{title}</p>
                    )}
                    {subtitle && (
                      <p className="text-white/60 text-xs mt-1">{subtitle}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
