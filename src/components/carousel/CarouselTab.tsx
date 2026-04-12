"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getCarousels, saveCarousel, deleteCarousel } from "@/lib/storage";
import { generateId } from "@/lib/utils";
import type { Carousel, CarouselSlide } from "@/types";

const BG_PRESETS = [
  "from-purple-950 to-black",
  "from-amber-950 to-black",
  "from-rose-950 to-black",
  "from-blue-950 to-black",
  "from-emerald-950 to-black",
  "from-violet-900 to-purple-950",
];

const FONT_SIZES: CarouselSlide["fontSize"][] = ["sm", "md", "lg", "xl"];

function SlidePreview({ slide, index, total }: { slide: CarouselSlide; index: number; total: number }) {
  const sizeClass = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
    xl: "text-3xl",
  }[slide.fontSize];

  return (
    <div className={`relative aspect-square bg-gradient-to-br ${slide.bgColor} rounded-xl overflow-hidden flex flex-col items-center justify-center p-6 text-center`}>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      {/* Slide number */}
      <div className="absolute top-3 right-3 text-[10px] text-white/40 font-mono">{index + 1}/{total}</div>
      {/* Brand */}
      <div className="absolute top-3 left-3 text-[10px] text-[#D4AF37]/60 font-mono">Elles Sombres</div>
      <div className="relative space-y-2">
        <p className={`font-black text-white leading-tight ${sizeClass}`}>{slide.text || "Ton texte ici..."}</p>
        {slide.subtext && (
          <p className="text-white/60 text-xs">{slide.subtext}</p>
        )}
      </div>
    </div>
  );
}

export function CarouselTab() {
  const [carousels, setCarousels] = useState<Carousel[]>([]);
  const [active, setActive] = useState<Carousel | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [previewIdx, setPreviewIdx] = useState(0);

  useEffect(() => {
    setCarousels(getCarousels());
  }, []);

  const createNew = useCallback(() => {
    const c: Carousel = {
      id: generateId(),
      title: "Nouveau carrousel",
      slides: [
        {
          id: generateId(),
          text: "Ce que son silence te dit vraiment",
          subtext: "Swipe pour découvrir →",
          bgColor: BG_PRESETS[0],
          textColor: "#ffffff",
          fontSize: "xl",
        },
        {
          id: generateId(),
          text: "Il ne répond pas...",
          subtext: "",
          bgColor: BG_PRESETS[1],
          textColor: "#ffffff",
          fontSize: "lg",
        },
        {
          id: generateId(),
          text: "Voici ce que ça signifie vraiment",
          bgColor: BG_PRESETS[2],
          textColor: "#ffffff",
          fontSize: "lg",
        },
      ],
      createdAt: Date.now(),
    };
    saveCarousel(c);
    setCarousels(getCarousels());
    setActive(c);
    setActiveSlideIdx(0);
  }, []);

  const updateSlide = useCallback((idx: number, field: keyof CarouselSlide, value: string) => {
    if (!active) return;
    const slides = [...active.slides];
    slides[idx] = { ...slides[idx], [field]: value };
    const updated = { ...active, slides };
    setActive(updated);
    saveCarousel(updated);
    setCarousels(getCarousels());
  }, [active]);

  const addSlide = useCallback(() => {
    if (!active) return;
    const slide: CarouselSlide = {
      id: generateId(),
      text: "Nouveau slide",
      bgColor: BG_PRESETS[active.slides.length % BG_PRESETS.length],
      textColor: "#ffffff",
      fontSize: "lg",
    };
    const updated = { ...active, slides: [...active.slides, slide] };
    setActive(updated);
    saveCarousel(updated);
    setCarousels(getCarousels());
  }, [active]);

  const removeSlide = useCallback((idx: number) => {
    if (!active || active.slides.length <= 1) return;
    const slides = active.slides.filter((_, i) => i !== idx);
    const updated = { ...active, slides };
    setActive(updated);
    saveCarousel(updated);
    setCarousels(getCarousels());
    if (activeSlideIdx >= slides.length) setActiveSlideIdx(slides.length - 1);
  }, [active, activeSlideIdx]);

  const handleDelete = useCallback((id: string) => {
    deleteCarousel(id);
    setCarousels(getCarousels());
    if (active?.id === id) setActive(null);
  }, [active]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold">Générateur de Carousels</h2>
          <p className="text-xs text-muted mt-0.5">Crée des carousels Instagram optimisés</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={createNew}
          className="px-4 py-2 bg-gradient-to-r from-accent to-[#D4AF37] text-white text-sm font-bold rounded-lg"
        >
          + Nouveau carrousel
        </motion.button>
      </div>

      {/* Saved carousels */}
      {carousels.length > 0 && !active && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {carousels.map((c) => (
            <motion.div
              key={c.id}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden cursor-pointer"
              onClick={() => { setActive(c); setActiveSlideIdx(0); }}
            >
              {c.slides[0] && (
                <div className={`aspect-square bg-gradient-to-br ${c.slides[0].bgColor} flex items-center justify-center p-4 text-center`}>
                  <p className="text-white font-black text-sm line-clamp-3">{c.slides[0].text}</p>
                </div>
              )}
              <div className="p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium">{c.title}</p>
                  <p className="text-[10px] text-muted">{c.slides.length} slides</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(c.id); }}
                  className="opacity-0 group-hover:opacity-100 text-error text-xs hover:underline"
                >
                  Suppr.
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Editor */}
      {active && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6"
        >
          {/* Controls */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActive(null)}
                className="text-xs text-muted hover:text-foreground"
              >
                ← Retour
              </button>
              <input
                type="text"
                value={active.title}
                onChange={(e) => {
                  const updated = { ...active, title: e.target.value };
                  setActive(updated);
                  saveCarousel(updated);
                  setCarousels(getCarousels());
                }}
                className="flex-1 bg-transparent border-b border-border text-sm font-bold focus:outline-none focus:border-accent pb-1"
              />
            </div>

            {/* Slide tabs */}
            <div className="flex gap-2 flex-wrap">
              {active.slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    activeSlideIdx === idx
                      ? "bg-accent text-white"
                      : "bg-card border border-border text-muted hover:border-accent/40"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                onClick={addSlide}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-card border border-dashed border-border text-muted hover:border-[#D4AF37]/40 hover:text-[#D4AF37]"
              >
                + Slide
              </button>
            </div>

            {/* Slide editor */}
            {active.slides[activeSlideIdx] && (
              <div className="space-y-4 p-4 bg-card border border-border rounded-xl">
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Texte principal</label>
                  <textarea
                    value={active.slides[activeSlideIdx].text}
                    onChange={(e) => updateSlide(activeSlideIdx, "text", e.target.value)}
                    rows={3}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-accent/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Sous-texte</label>
                  <input
                    type="text"
                    value={active.slides[activeSlideIdx].subtext ?? ""}
                    onChange={(e) => updateSlide(activeSlideIdx, "subtext", e.target.value)}
                    placeholder="Ex: Swipe pour la suite →"
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Fond</label>
                  <div className="grid grid-cols-3 gap-2">
                    {BG_PRESETS.map((bg) => (
                      <button
                        key={bg}
                        onClick={() => updateSlide(activeSlideIdx, "bgColor", bg)}
                        className={`h-10 rounded-lg bg-gradient-to-br ${bg} border-2 transition-all ${
                          active.slides[activeSlideIdx].bgColor === bg
                            ? "border-accent scale-105"
                            : "border-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Taille police</label>
                  <div className="flex gap-2">
                    {FONT_SIZES.map((size) => (
                      <button
                        key={size}
                        onClick={() => updateSlide(activeSlideIdx, "fontSize", size)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          active.slides[activeSlideIdx].fontSize === size
                            ? "bg-accent text-white"
                            : "bg-background border border-border text-muted hover:border-accent/40"
                        }`}
                      >
                        {size.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                {active.slides.length > 1 && (
                  <button
                    onClick={() => removeSlide(activeSlideIdx)}
                    className="w-full py-2 border border-error/40 rounded-lg text-xs text-error hover:bg-error/5 transition-colors"
                  >
                    Supprimer ce slide
                  </button>
                )}
              </div>
            )}

            <div className="px-4 py-3 bg-card border border-[#D4AF37]/20 rounded-xl">
              <p className="text-[10px] text-[#D4AF37] font-bold mb-1">Export</p>
              <p className="text-[10px] text-muted">
                L&apos;export PNG/PDF sera disponible dans une prochaine version.
                Pour l&apos;instant, fais une capture d&apos;écran de chaque slide.
              </p>
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-3">
            <p className="text-xs font-medium text-muted">Aperçu ({active.slides.length} slides)</p>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {active.slides.map((slide, idx) => (
                <motion.div
                  key={slide.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                    activeSlideIdx === idx ? "border-accent" : "border-transparent"
                  }`}
                >
                  <SlidePreview slide={slide} index={idx} total={active.slides.length} />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {!active && carousels.length === 0 && (
        <div className="flex flex-col items-center justify-center h-48 border border-dashed border-border rounded-2xl">
          <div className="text-4xl mb-4">🎠</div>
          <p className="text-sm text-muted">Crée ton premier carrousel Instagram</p>
        </div>
      )}
    </div>
  );
}
