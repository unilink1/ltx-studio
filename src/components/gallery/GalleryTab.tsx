"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getGallery, deleteFromGallery, clearGallery } from "@/lib/storage";
import { formatDate, formatNumber } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { NICHES } from "@/data/niches";
import type { GenerationResult } from "@/types";

type FilterType = "all" | "video" | "photo";
type SortType = "date" | "likes" | "niche";

export function GalleryTab() {
  const [items, setItems] = useState<GenerationResult[]>([]);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterNiche, setFilterNiche] = useState<string>("all");
  const [sort, setSort] = useState<SortType>("date");
  const [preview, setPreview] = useState<GenerationResult | null>(null);

  useEffect(() => {
    setItems(getGallery());
  }, []);

  const handleDelete = useCallback((id: string) => {
    deleteFromGallery(id);
    setItems(getGallery());
    if (preview?.id === id) setPreview(null);
  }, [preview]);

  const handleClear = useCallback(() => {
    if (confirm("Vider toute la galerie ?")) {
      clearGallery();
      setItems([]);
    }
  }, []);

  const filtered = items
    .filter((item) => {
      if (filterType !== "all" && item.type !== filterType) return false;
      if (filterNiche !== "all" && item.nicheId !== filterNiche) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "date") return b.timestamp - a.timestamp;
      if (sort === "likes") return (b.likes ?? 0) - (a.likes ?? 0);
      if (sort === "niche") return (a.nicheId ?? "").localeCompare(b.nicheId ?? "");
      return 0;
    });

  const nichesInGallery = [...new Set(items.map((i) => i.nicheId).filter(Boolean))];

  return (
    <div className="space-y-6">
      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 p-1 bg-card rounded-lg">
          {(["all", "video", "photo"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                filterType === f ? "bg-accent text-white" : "text-muted hover:text-foreground"
              }`}
            >
              {f === "all" ? "Tout" : f === "video" ? "🎬 Vidéos" : "📸 Photos"}
            </button>
          ))}
        </div>

        {nichesInGallery.length > 0 && (
          <select
            value={filterNiche}
            onChange={(e) => setFilterNiche(e.target.value)}
            className="bg-card border border-border rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-accent/50"
          >
            <option value="all">Toutes les niches</option>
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

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortType)}
          className="bg-card border border-border rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-accent/50"
        >
          <option value="date">Trier par date</option>
          <option value="likes">Trier par likes</option>
          <option value="niche">Trier par niche</option>
        </select>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted">{filtered.length} élément{filtered.length !== 1 ? "s" : ""}</span>
          {items.length > 0 && (
            <button onClick={handleClear} className="text-xs text-error hover:underline">
              Vider
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 border border-dashed border-border rounded-2xl">
          <div className="text-4xl mb-4">🎞️</div>
          <p className="text-sm text-muted">Aucun contenu dans la galerie</p>
          <p className="text-xs text-muted/60 mt-1">Génère des vidéos et photos dans Studio</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((item, i) => {
              const niche = NICHES.find((n) => n.id === item.nicheId);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.04 }}
                  className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-accent/30 transition-all cursor-pointer"
                  onClick={() => setPreview(item)}
                >
                  {item.type === "video" ? (
                    <video src={item.url} className="w-full aspect-[9/16] object-cover" />
                  ) : (
                    <img src={item.url} alt={item.prompt} className="w-full aspect-[9/16] object-cover" />
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-3 space-y-2">
                      <p className="text-[10px] text-white/70 line-clamp-2">{item.prompt}</p>
                      <p className="text-[10px] text-muted">{formatDate(item.timestamp)}</p>
                      <div className="flex gap-1.5">
                        <a
                          href={item.url}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-1.5 bg-white/10 backdrop-blur-sm rounded text-[10px] text-white text-center hover:bg-white/20"
                        >
                          ⬇
                        </a>
                        <button
                          onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(item.url); }}
                          className="px-2 py-1.5 bg-white/10 backdrop-blur-sm rounded text-[10px] text-white hover:bg-white/20"
                        >
                          🔗
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                          className="px-2 py-1.5 bg-red-500/20 backdrop-blur-sm rounded text-[10px] text-red-300 hover:bg-red-500/40"
                        >
                          🗑
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-2 left-2">
                    <Badge variant={item.type === "video" ? "accent" : "success"}>
                      {item.type === "video" ? "VID" : "IMG"}
                    </Badge>
                  </div>
                  {niche && (
                    <div className="absolute top-2 right-2">
                      <span className="text-base">{niche.icon}</span>
                    </div>
                  )}

                  {/* Stats */}
                  {(item.likes ?? 0) > 0 && (
                    <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded px-1.5 py-0.5">
                      <span className="text-[10px] text-pink-400">♥ {formatNumber(item.likes!)}</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Preview modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {preview.type === "video" ? (
                <video src={preview.url} controls autoPlay className="w-full rounded-2xl" />
              ) : (
                <img src={preview.url} alt={preview.prompt} className="w-full rounded-2xl" />
              )}
              <div className="mt-3 space-y-2">
                <p className="text-xs text-muted">{preview.prompt}</p>
                <div className="flex gap-2">
                  <a
                    href={preview.url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-accent/20 border border-accent/40 rounded-lg text-xs text-accent text-center hover:bg-accent/30"
                  >
                    ⬇ Télécharger
                  </a>
                  <button
                    onClick={() => { handleDelete(preview.id); setPreview(null); }}
                    className="px-4 py-2 bg-error/20 border border-error/40 rounded-lg text-xs text-error hover:bg-error/30"
                  >
                    🗑 Supprimer
                  </button>
                </div>
              </div>
              <button
                onClick={() => setPreview(null)}
                className="absolute -top-3 -right-3 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center text-muted hover:text-foreground"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
