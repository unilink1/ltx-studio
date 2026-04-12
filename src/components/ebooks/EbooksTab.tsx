"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EBOOKS } from "@/data/ebooks";
import { formatNumber } from "@/lib/utils";

export function EbooksTab() {
  const [activeEbook, setActiveEbook] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-black bg-gradient-to-r from-[#a78bfa] to-[#D4AF37] bg-clip-text text-transparent">
          Elles Sombres — Ebooks
        </h2>
        <p className="text-sm text-muted">Transforme ta douleur en clarté · Guides de psychologie féminine</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EBOOKS.map((ebook, i) => (
          <motion.div
            key={ebook.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group relative"
          >
            {/* Card */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-[#D4AF37]/40 transition-all">
              {/* Cover */}
              <div className={`relative h-48 bg-gradient-to-br ${ebook.coverColor} flex items-center justify-center overflow-hidden`}>
                {/* Decorative circles */}
                <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
                <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/5" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                <div className="relative text-center px-6">
                  <p className="text-[10px] font-mono text-[#D4AF37]/80 mb-2 uppercase tracking-widest">
                    Elles Sombres
                  </p>
                  <h3 className="text-white font-black text-lg leading-tight">{ebook.title}</h3>
                  <p className="text-white/60 text-xs mt-2">{ebook.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4">
                <p className="text-xs text-muted leading-relaxed line-clamp-3">{ebook.description}</p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-muted">
                  <span>📥 {formatNumber(ebook.downloads)} téléchargements</span>
                  <span>📄 {ebook.pages} pages</span>
                </div>

                {/* Features preview */}
                <div className="space-y-1.5">
                  {ebook.features.slice(0, 3).map((f: string) => (
                    <div key={f} className="flex items-start gap-2 text-xs text-foreground/80">
                      <span className="text-[#D4AF37] mt-0.5 shrink-0">✦</span>
                      <span>{f}</span>
                    </div>
                  ))}
                  {ebook.features.length > 3 && (
                    <p className="text-[10px] text-muted pl-4">+{ebook.features.length - 3} autres...</p>
                  )}
                </div>

                {/* Price & CTA */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black text-[#D4AF37]">{ebook.price}€</span>
                    <button
                      onClick={() => setActiveEbook(activeEbook === ebook.id ? null : ebook.id)}
                      className="text-xs text-muted hover:text-foreground underline"
                    >
                      Voir détails
                    </button>
                  </div>
                  <motion.a
                    href={ebook.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="block w-full py-3 text-center bg-gradient-to-r from-[#D4AF37] to-[#F5D060] text-black font-black text-sm rounded-xl hover:shadow-lg hover:shadow-[#D4AF37]/25 transition-shadow"
                  >
                    Acheter maintenant →
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Expanded details */}
            <AnimatePresence>
              {activeEbook === ebook.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 p-4 bg-card border border-[#D4AF37]/20 rounded-xl space-y-3">
                    <p className="text-xs font-bold text-[#D4AF37]">Ce que tu vas apprendre :</p>
                    {ebook.features.map((f: string) => (
                      <div key={f} className="flex items-start gap-2 text-xs text-foreground/80">
                        <span className="text-[#D4AF37] mt-0.5 shrink-0">✦</span>
                        <span>{f}</span>
                      </div>
                    ))}
                    <p className="text-xs text-muted">{ebook.description}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Conversion funnel visual */}
      <div className="border border-border rounded-2xl p-6 bg-card">
        <h3 className="font-bold text-sm mb-4">🔄 Tunnel de conversion</h3>
        <div className="flex flex-col md:flex-row items-center gap-3 text-center text-xs">
          {[
            { label: "Vues TikTok", value: "1.2M", icon: "👁" },
            { label: "Clics profil", value: "48K", icon: "👤" },
            { label: "Clics lien bio", value: "8.4K", icon: "🔗" },
            { label: "Pages ebooks", value: "3.2K", icon: "📖" },
            { label: "Achats", value: "284", icon: "💰" },
          ].map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className="space-y-1">
                <div className="text-2xl">{step.icon}</div>
                <p className="font-bold text-sm text-foreground">{step.value}</p>
                <p className="text-muted">{step.label}</p>
              </div>
              {i < 4 && (
                <span className="text-muted text-lg hidden md:block">→</span>
              )}
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted text-center mt-4">* Données simulées pour visualisation</p>
      </div>
    </div>
  );
}
