"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NICHES } from "@/data/niches";
import { getTemplatesByNiche } from "@/data/templates";
import type { Niche, Template } from "@/types";

interface TemplatesTabProps {
  onUseTemplate?: (template: Template, niche: Niche) => void;
}

export function TemplatesTab({ onUseTemplate }: TemplatesTabProps) {
  const [selectedNiche, setSelectedNiche] = useState<Niche | null>(null);
  const [expandedTemplate, setExpandedTemplate] = useState<string | null>(null);

  const templates = selectedNiche ? getTemplatesByNiche(selectedNiche.id) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
      {/* Niche list */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted mb-3">{NICHES.length} Niches</p>
        <div className="space-y-1.5">
          {NICHES.map((niche) => (
            <motion.button
              key={niche.id}
              whileHover={{ x: 3 }}
              onClick={() => setSelectedNiche(selectedNiche?.id === niche.id ? null : niche)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all border ${
                selectedNiche?.id === niche.id
                  ? "border-accent/60 bg-accent/10"
                  : "border-border bg-card hover:border-accent/30"
              }`}
            >
              <span className="text-xl shrink-0">{niche.icon}</span>
              <div className="min-w-0">
                <p className={`text-sm font-medium truncate ${selectedNiche?.id === niche.id ? "text-accent" : ""}`}>
                  {niche.name}
                </p>
                <p className="text-[10px] text-muted truncate">{niche.description}</p>
              </div>
              <span className="text-[10px] text-muted shrink-0">
                {getTemplatesByNiche(niche.id).length}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Templates */}
      <div>
        {!selectedNiche ? (
          <div className="flex flex-col items-center justify-center h-64 border border-dashed border-border rounded-2xl">
            <div className="text-4xl mb-4">✨</div>
            <p className="text-sm text-muted">Sélectionne une niche pour voir ses templates</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedNiche.icon}</span>
              <div>
                <h3 className="font-bold text-foreground">{selectedNiche.name}</h3>
                <p className="text-xs text-muted">{selectedNiche.description}</p>
              </div>
            </div>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-1.5">
              {selectedNiche.hashtags.map((h) => (
                <span key={h} className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono">
                  {h}
                </span>
              ))}
            </div>

            {/* Default prompt */}
            <div className="px-4 py-3 bg-card border border-border rounded-xl">
              <p className="text-xs text-muted mb-1">Prompt par défaut</p>
              <p className="text-xs text-foreground/80 italic">{selectedNiche.defaultPrompt}</p>
            </div>

            {/* Templates */}
            <div className="space-y-3">
              <p className="text-xs font-medium text-muted">{templates.length} templates</p>
              <AnimatePresence>
                {templates.map((tpl, i) => (
                  <motion.div
                    key={tpl.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border border-border bg-card rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedTemplate(expandedTemplate === tpl.id ? null : tpl.id)}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-card-hover transition-colors"
                    >
                      <div className="text-left">
                        <p className="text-sm font-medium">{tpl.title}</p>
                        <p className="text-[10px] text-muted mt-0.5">
                          {tpl.duration}s · {tpl.format} · {tpl.music}
                        </p>
                      </div>
                      <span className="text-muted text-xs ml-4 shrink-0">
                        {expandedTemplate === tpl.id ? "▲" : "▼"}
                      </span>
                    </button>

                    <AnimatePresence>
                      {expandedTemplate === tpl.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-3">
                            <div>
                              <p className="text-[10px] text-muted mb-1">Prompt</p>
                              <p className="text-xs text-foreground/80 italic bg-background rounded-lg px-3 py-2">
                                {tpl.prompt}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] text-muted mb-1">Style visuel</p>
                              <p className="text-xs text-foreground/80">{tpl.visualStyle}</p>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {tpl.tags.map((tag) => (
                                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] font-mono">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                            {onUseTemplate && (
                              <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                onClick={() => onUseTemplate(tpl, selectedNiche)}
                                className="w-full py-2.5 bg-gradient-to-r from-accent to-[#D4AF37] text-white rounded-lg text-xs font-bold"
                              >
                                ✨ Utiliser ce template dans Studio
                              </motion.button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
