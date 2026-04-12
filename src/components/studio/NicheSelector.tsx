"use client";

import { motion } from "framer-motion";
import { NICHES } from "@/data/niches";
import type { Niche } from "@/types";

interface NicheSelectorProps {
  selected: string | null;
  onSelect: (niche: Niche) => void;
}

export function NicheSelector({ selected, onSelect }: NicheSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted">Niche</label>
      <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
        {NICHES.map((niche) => (
          <motion.button
            key={niche.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(niche)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-left transition-all border ${
              selected === niche.id
                ? "border-accent bg-accent/10 text-foreground"
                : "border-border bg-card text-muted hover:border-accent/40 hover:text-foreground"
            }`}
          >
            <span className="text-base leading-none">{niche.icon}</span>
            <span className="font-medium truncate">{niche.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
