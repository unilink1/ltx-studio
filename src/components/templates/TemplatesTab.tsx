"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NICHES } from "@/data/niches";
import { getTemplatesByNiche } from "@/data/templates";
import type { Niche, Template } from "@/types";

interface TemplatesTabProps {
  onUseTemplate?: (template: Template, niche: Niche) => void;
}

const IconChevron = ({ open }: { open: boolean }) => (
  <svg
    width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round"
    className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconSpark = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </svg>
);

export function TemplatesTab({ onUseTemplate }: TemplatesTabProps) {
  const [selectedNiche, setSelectedNiche] = useState<Niche | null>(null);
  const [expandedTemplate, setExpandedTemplate] = useState<string | null>(null);

  const templates = selectedNiche ? getTemplatesByNiche(selectedNiche.id) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">

      {/* ── Niche sidebar ── */}
      <div className="space-y-3">
        <div>
          <h2 className="text-xl font-black tracking-tight">
            <span className="gradient-text">Content</span>
            <span className="text-foreground"> Templates</span>
          </h2>
          <p className="text-xs text-muted mt-1">{NICHES.length} niches available</p>
        </div>

        <div className="space-y-1.5">
          {NICHES.map((niche, i) => {
            const count = getTemplatesByNiche(niche.id).length;
            const isActive = selectedNiche?.id === niche.id;
            return (
              <motion.button
                key={niche.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
                whileHover={{ x: 3 }}
                onClick={() => {
                  setSelectedNiche(isActive ? null : niche);
                  setExpandedTemplate(null);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all duration-200 border ${
                  isActive
                    ? "border-accent/50 bg-accent/10 shadow-[0_0_16px_rgba(167,139,250,.1)]"
                    : "border-border bg-surface-2 hover:border-accent/30 hover:bg-surface-3"
                }`}
              >
                <span className="text-xl shrink-0 leading-none">{niche.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className={`text-xs font-semibold truncate ${isActive ? "text-accent" : "text-foreground"}`}>
                    {niche.name}
                  </p>
                  <p className="text-[10px] text-muted truncate mt-0.5">{niche.description}</p>
                </div>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md shrink-0 ${
                  isActive ? "bg-accent/20 text-accent" : "bg-surface-3 text-muted"
                }`}>
                  {count}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ── Template list ── */}
      <div>
        {!selectedNiche ? (
          <div className="flex flex-col items-center justify-center h-72 border border-dashed border-border rounded-2xl bg-surface-1/30">
            <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-5">
              <IconSpark />
            </div>
            <p className="text-sm font-semibold text-muted">Select a niche to browse templates</p>
            <p className="text-xs text-muted/60 mt-1.5">{NICHES.length} niches, dozens of templates</p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Niche header */}
            <div className="flex items-start gap-4 p-5 bg-surface-2 border border-border rounded-2xl">
              <span className="text-3xl leading-none">{selectedNiche.icon}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-lg tracking-tight text-foreground">{selectedNiche.name}</h3>
                <p className="text-xs text-muted mt-0.5">{selectedNiche.description}</p>

                {/* Hashtags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {selectedNiche.hashtags.map((h) => (
                    <span key={h} className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono border border-accent/20">
                      {h}
                    </span>
                  ))}
                </div>

                {/* Default prompt */}
                <div className="mt-3 px-3 py-2.5 bg-surface-1 border border-border rounded-xl">
                  <p className="text-[10px] text-muted mb-1 font-semibold uppercase tracking-wide">Default Prompt</p>
                  <p className="text-xs text-foreground/70 italic">{selectedNiche.defaultPrompt}</p>
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="separator-glow" />

            {/* Templates */}
            <div className="space-y-3">
              <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                {templates.length} template{templates.length !== 1 ? "s" : ""}
              </p>
              <div className="space-y-2">
                <AnimatePresence>
                  {templates.map((tpl, i) => (
                    <motion.div
                      key={tpl.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.2 }}
                      className={`border rounded-xl overflow-hidden transition-all duration-200 ${
                        expandedTemplate === tpl.id
                          ? "border-accent/40 bg-surface-2 shadow-[0_0_16px_rgba(167,139,250,.08)]"
                          : "border-border bg-surface-2 hover:border-accent/25"
                      }`}
                    >
                      {/* Header row */}
                      <button
                        onClick={() => setExpandedTemplate(expandedTemplate === tpl.id ? null : tpl.id)}
                        className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-surface-3 transition-colors"
                      >
                        <div className="text-left flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground">{tpl.title}</p>
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-muted font-mono">
                            <span className="px-1.5 py-0.5 bg-surface-3 rounded">{tpl.duration}s</span>
                            <span className="px-1.5 py-0.5 bg-surface-3 rounded">{tpl.format}</span>
                            <span className="text-muted/70">{tpl.music}</span>
                          </div>
                        </div>
                        <span className="text-muted ml-4 shrink-0">
                          <IconChevron open={expandedTemplate === tpl.id} />
                        </span>
                      </button>

                      {/* Expanded details */}
                      <AnimatePresence>
                        {expandedTemplate === tpl.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 space-y-3">
                              <div className="separator-glow" />

                              {/* Prompt */}
                              <div className="px-3 py-2.5 bg-surface-1 border border-border rounded-xl">
                                <p className="text-[10px] text-muted font-semibold uppercase tracking-wide mb-1">Prompt</p>
                                <p className="text-xs text-foreground/80 italic">{tpl.prompt}</p>
                              </div>

                              {/* Visual style */}
                              <div>
                                <p className="text-[10px] text-muted font-semibold uppercase tracking-wide mb-1">Visual Style</p>
                                <p className="text-xs text-foreground/80">{tpl.visualStyle}</p>
                              </div>

                              {/* Tags */}
                              <div className="flex flex-wrap gap-1.5">
                                {tpl.tags.map((tag) => (
                                  <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] font-mono border border-[#D4AF37]/20">
                                    #{tag}
                                  </span>
                                ))}
                              </div>

                              {/* CTA */}
                              {onUseTemplate && (
                                <motion.button
                                  whileHover={{ scale: 1.01 }}
                                  whileTap={{ scale: 0.99 }}
                                  onClick={() => onUseTemplate(tpl, selectedNiche)}
                                  className="btn-primary w-full flex items-center justify-center gap-2"
                                >
                                  <IconSpark />
                                  Use template in Studio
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
          </div>
        )}
      </div>
    </div>
  );
}
