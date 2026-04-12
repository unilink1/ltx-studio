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
      <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
        Niche
      </label>
      <div className="grid grid-cols-2 gap-1.5 max-h-52 overflow-y-auto pr-0.5 scrollbar-thin">
        {NICHES.map((niche, i) => (
          <motion.button
            key={niche.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03, duration: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(niche)}
            className={`niche-chip ${selected === niche.id ? "active" : ""}`}
          >
            <span className="text-base leading-none">{niche.icon}</span>
            <span className="font-medium truncate text-[11px]">{niche.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
