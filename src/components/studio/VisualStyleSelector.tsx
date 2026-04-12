"use client";

import { motion } from "framer-motion";
import { VISUAL_STYLES } from "@/types";
import type { VisualStyle } from "@/types";

interface VisualStyleSelectorProps {
  selected: string | null;
  onSelect: (style: VisualStyle) => void;
}

export function VisualStyleSelector({ selected, onSelect }: VisualStyleSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
        Visual Style
      </label>
      <div className="grid grid-cols-2 gap-2">
        {VISUAL_STYLES.map((style, i) => (
          <motion.button
            key={style.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(style)}
            className={`relative overflow-hidden rounded-xl text-left transition-all duration-200 border ${
              selected === style.id
                ? "border-accent ring-1 ring-accent/30 shadow-[0_0_16px_rgba(167,139,250,.2)]"
                : "border-border hover:border-accent/40 hover:shadow-[0_0_12px_rgba(167,139,250,.1)]"
            }`}
          >
            {/* Gradient preview */}
            <div className={`h-10 bg-gradient-to-br ${style.gradient} relative`}>
              {selected === style.id && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-white/90 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#09090b" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
            {/* Label */}
            <div className="px-2.5 py-2 bg-surface-2">
              <p className={`text-[11px] font-semibold truncate ${
                selected === style.id ? "text-accent" : "text-foreground"
              }`}>
                {style.name}
              </p>
              <p className="text-[9px] text-muted truncate mt-0.5">{style.description}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
