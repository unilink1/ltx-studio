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
      <label className="text-xs font-medium text-muted">Visual Style</label>
      <div className="grid grid-cols-2 gap-2">
        {VISUAL_STYLES.map((style) => (
          <motion.button
            key={style.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(style)}
            className={`relative overflow-hidden rounded-lg text-left transition-all border ${
              selected === style.id
                ? "border-accent ring-1 ring-accent/25"
                : "border-border hover:border-accent/40"
            }`}
          >
            <div className={`h-12 bg-gradient-to-br ${style.gradient}`} />
            <div className="px-2.5 py-2 bg-card">
              <p className={`text-[11px] font-medium truncate ${
                selected === style.id ? "text-accent" : "text-foreground"
              }`}>
                {style.name}
              </p>
              <p className="text-[9px] text-muted truncate">{style.description}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
