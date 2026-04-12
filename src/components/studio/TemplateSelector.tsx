"use client";

import { motion } from "framer-motion";
import { getTemplatesByNiche } from "@/data/templates";
import type { Template } from "@/types";

interface TemplateSelectorProps {
  nicheId: string;
  selectedId: string | null;
  onSelect: (template: Template) => void;
}

export function TemplateSelector({ nicheId, selectedId, onSelect }: TemplateSelectorProps) {
  const templates = getTemplatesByNiche(nicheId);

  if (templates.length === 0) return null;

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted">Template</label>
      <div className="space-y-2">
        {templates.map((tpl) => (
          <motion.button
            key={tpl.id}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelect(tpl)}
            className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left transition-all border ${
              selectedId === tpl.id
                ? "border-[#D4AF37]/60 bg-[#D4AF37]/5"
                : "border-border bg-card hover:border-[#D4AF37]/30"
            }`}
          >
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-medium truncate ${selectedId === tpl.id ? "text-[#D4AF37]" : "text-foreground"}`}>
                {tpl.title}
              </p>
              <p className="text-[10px] text-muted mt-0.5">
                {tpl.duration}s · {tpl.format} · {tpl.music}
              </p>
            </div>
            {selectedId === tpl.id && (
              <span className="text-[10px] text-[#D4AF37] mt-0.5 shrink-0">✓ sélectionné</span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
