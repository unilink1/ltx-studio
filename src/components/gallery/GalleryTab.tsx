"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getGallery, deleteFromGallery, clearGallery } from "@/lib/storage";
import { formatDate, formatNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { NICHES } from "@/data/niches";
import type { GenerationResult } from "@/types";

type FilterType = "all" | "video" | "photo";
type SortType  = "date" | "likes" | "niche";

const IconGrid = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);
const IconClose = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export function GalleryTab() {
  const [items, setItems] = useState<GenerationResult[]>(() => getGallery());
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterNiche, setFilterNiche] = useState<string>("all");
  const [filterFormat, setFilterFormat] = useState<string>("all");
  const [sort, setSort] = useState<SortType>("date");
  const [preview, setPreview] = useState<GenerationResult | null>(null);

  const handleDelete = useCallback((id: string) => {
    deleteFromGallery(id);
    setItems(getGallery());
    if (preview?.id === id) setPreview(null);
  }, [preview]);

  const handleClear = useCallback(() => {
    if (confirm("Clear the entire gallery?")) {
      clearGallery();
      setItems([]);
    }
  }, []);

  const filtered = items
    .filter((item) => {
      if (filterType !== "all" && item.type !== filterType) return false;
      if (filterNiche !== "all" && item.nicheId !== filterNiche) return false;
      if (filterFormat !== "all" && item.aspectRatio !== filterFormat) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "date")  return b.timestamp - a.timestamp;
      if (sort === "likes") return (b.likes ?? 0) - (a.likes ?? 0);
      if (sort === "niche") return (a.nicheId ?? "").localeCompare(b.nicheId ?? "");
      return 0;
    });

  const nichesInGallery = [...new Set(items.map((i) => i.nicheId).filter(Boolean))];

  return (
    <div className="space-y-6">
      {/* ── Page title ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight">
            <span className="gradient-text">Media</span>
            <span className="text-foreground"> Gallery</span>
          </h1>
          <p className="text-xs text-muted mt-1">Your generated videos and photos</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted font-mono">
            {items.length} asset{items.length !== 1 ? "s" : ""}
          </span>
          {items.length > 0 && (
            <button
              onClick={handleClear}
              className="text-xs px-3 py-1.5 rounded-lg bg-error/10 border border-error/25 text-error hover:bg-error/20 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* ── Filters bar ── */}
      <div className="flex flex-wrap items-center gap-2 p-3 bg-surface-2 border border-border rounded-2xl">
        {/* Type filter */}
        <div className="flex gap-0.5 p-0.5 bg-surface-1 rounded-xl border border-border">
          {(["all", "video", "photo"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === f
                  ? "bg-accent text-white shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {f === "all" ? "All" : f === "video" ? "Videos" : "Photos"}
            </button>
          ))}
        </div>

        {/* Format filter */}
        <div className="flex gap-0.5 p-0.5 bg-surface-1 rounded-xl border border-border">
          {(["all", "9:16", "1:1", "16:9"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilterFormat(f)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-semibold transition-all ${
                filterFormat === f
                  ? "bg-[#D4AF37] text-black shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {f === "all" ? "All" : f}
            </button>
          ))}
        </div>

        {/* Niche filter */}
        {nichesInGallery.length > 0 && (
          <select
            value={filterNiche}
            onChange={(e) => setFilterNiche(e.target.value)}
            className="select-cinema max-w-[160px] py-1.5"
          >
            <option value="all">All niches</option>
            {nichesInGallery.map((id) => {
              const niche = NICHES.find((n) => n.id === id);
              return (
                <option key={id} value={id}>
                  {niche ? `${niche.icon} ${niche.name}` : id}
                </option>
              );
            })}
          </select>
        )}

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortType)}
          className="select-cinema max-w-[140px] py-1.5"
        >
          <option value="date">By date</option>
          <option value="likes">By likes</option>
          <option value="niche">By niche</option>
        </select>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
        </div>
      </div>

      {/* ── Empty state ── */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-72 border border-dashed border-border rounded-2xl bg-surface-1/30">
          <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-5">
            <IconGrid />
          </div>
          <p className="text-sm font-semibold text-muted">No content in the gallery</p>
          <p className="text-xs text-muted/60 mt-1.5">Generate videos and photos in Studio</p>
        </div>
      ) : (
        /* ── Grid ── */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((item, i) => {
              const niche = NICHES.find((n) => n.id === item.nicheId);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  className="group relative bg-surface-2 rounded-xl overflow-hidden border border-border hover:border-accent/40 transition-all duration-300 cursor-pointer hover:shadow-[0_0_20px_rgba(167,139,250,.1)]"
                  onClick={() => setPreview(item)}
                >
                  {item.type === "video" ? (
                    <video src={item.url} className="w-full aspect-[9/16] object-cover" />
                  ) : (
                    <img src={item.url} alt={item.prompt} loading="lazy" className="w-full aspect-[9/16] object-cover" />
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-3 space-y-2">
                      <p className="text-[10px] text-white/70 line-clamp-2 italic">{item.prompt}</p>
                      <div className="flex items-center gap-2 text-[9px] text-white/50">
                        <span>{formatDate(item.timestamp)}</span>
                        {item.aspectRatio && (
                          <span className="font-mono bg-white/10 px-1.5 py-0.5 rounded">{item.aspectRatio}</span>
                        )}
                      </div>
                      <div className="flex gap-1.5">
                        <a
                          href={item.url}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-1.5 glass rounded-lg text-[10px] text-white text-center hover:bg-white/15 font-semibold transition-colors"
                        >
                          Download
                        </a>
                        <button
                          onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(item.url); }}
                          className="px-2 py-1.5 glass rounded-lg text-[10px] text-white hover:bg-white/15 transition-colors"
                        >
                          URL
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                          className="px-2 py-1.5 bg-red-500/20 rounded-lg text-[10px] text-red-300 hover:bg-red-500/40 transition-colors"
                        >
                          Del
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex gap-1">
                    <Badge variant={item.type === "video" ? "accent" : "success"}>
                      {item.type === "video" ? "VID" : "IMG"}
                    </Badge>
                    {item.aspectRatio && <Badge variant="gold">{item.aspectRatio}</Badge>}
                  </div>
                  {niche && (
                    <div className="absolute top-2 right-2">
                      <span className="text-base drop-shadow-md">{niche.icon}</span>
                    </div>
                  )}

                  {(item.likes ?? 0) > 0 && (
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 glass rounded-lg px-2 py-0.5">
                      <span className="text-pink-400 text-[10px]">♥ {formatNumber(item.likes!)}</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* ── Preview modal ── */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 10 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              className="relative max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {preview.type === "video" ? (
                <video
                  src={preview.url}
                  controls
                  autoPlay
                  className="w-full rounded-2xl border border-border/60 shadow-2xl"
                />
              ) : (
                <img
                  src={preview.url}
                  alt={preview.prompt}
                  loading="lazy"
                  className="w-full rounded-2xl border border-border/60 shadow-2xl"
                />
              )}

              <div className="mt-4 space-y-3">
                <p className="text-xs text-muted italic">{preview.prompt}</p>
                {preview.aspectRatio && <Badge variant="gold">{preview.aspectRatio}</Badge>}
                <div className="flex gap-2">
                  <a
                    href={preview.url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-accent/15 border border-accent/35 rounded-xl text-xs text-accent text-center hover:bg-accent/25 transition-colors font-semibold"
                  >
                    Download
                  </a>
                  <button
                    onClick={() => { handleDelete(preview.id); setPreview(null); }}
                    className="px-4 py-2.5 bg-error/15 border border-error/35 rounded-xl text-xs text-error hover:bg-error/25 transition-colors font-semibold"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Close button */}
              <button
                onClick={() => setPreview(null)}
                className="absolute -top-3 -right-3 w-8 h-8 bg-surface-2 border border-border rounded-full flex items-center justify-center text-muted hover:text-foreground hover:border-accent/40 transition-all"
              >
                <IconClose />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
