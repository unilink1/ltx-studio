"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getScheduledPosts, saveScheduledPost, deleteScheduledPost } from "@/lib/storage";
import { generateId, OPTIMAL_TIMES, PLATFORM_COLORS } from "@/lib/utils";
import { NICHES } from "@/data/niches";
import type { ScheduledPost, Platform } from "@/types";

const DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

const PLATFORMS: Platform[] = ["tiktok", "instagram", "youtube"];
const PLATFORM_ICONS: Record<Platform, string> = {
  tiktok: "🎵",
  instagram: "📸",
  youtube: "▶️",
};

export function CalendarTab() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); // April 2026
  const [posts, setPosts] = useState<ScheduledPost[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [dragPost, setDragPost] = useState<ScheduledPost | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formPlatform, setFormPlatform] = useState<Platform>("tiktok");
  const [formTime, setFormTime] = useState("19:00");
  const [formNiche, setFormNiche] = useState("");
  const [formStatus, setFormStatus] = useState<ScheduledPost["status"]>("scheduled");

  useEffect(() => {
    setPosts(getScheduledPosts());
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  const toDateStr = (day: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const postsForDay = (day: number) =>
    posts.filter((p) => p.date === toDateStr(day));

  const handleAddPost = useCallback(() => {
    if (!formTitle.trim() || !selectedDate) return;
    const post: ScheduledPost = {
      id: generateId(),
      title: formTitle,
      platform: formPlatform,
      date: selectedDate,
      time: formTime,
      nicheId: formNiche || undefined,
      status: formStatus,
    };
    saveScheduledPost(post);
    setPosts(getScheduledPosts());
    setShowForm(false);
    setFormTitle("");
  }, [formTitle, selectedDate, formPlatform, formTime, formNiche, formStatus]);

  const handleDelete = useCallback((id: string) => {
    deleteScheduledPost(id);
    setPosts(getScheduledPosts());
  }, []);

  const handleDrop = useCallback((day: number) => {
    if (!dragPost) return;
    const updated = { ...dragPost, date: toDateStr(day) };
    saveScheduledPost(updated);
    setPosts(getScheduledPosts());
    setDragPost(null);
  }, [dragPost, toDateStr]);

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="p-2 bg-card border border-border rounded-lg hover:border-accent/40 transition-colors"
          >
            ←
          </button>
          <h2 className="text-lg font-bold">{MONTHS[month]} {year}</h2>
          <button
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="p-2 bg-card border border-border rounded-lg hover:border-accent/40 transition-colors"
          >
            →
          </button>
        </div>
        <button
          onClick={() => { setShowForm(true); setSelectedDate(todayStr); }}
          className="px-4 py-2 bg-gradient-to-r from-accent to-[#D4AF37] text-white text-sm font-bold rounded-lg"
        >
          + Planifier
        </button>
      </div>

      {/* Optimal posting times */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PLATFORMS.map((p) => (
          <div key={p} className="bg-card border border-border rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <span>{PLATFORM_ICONS[p]}</span>
              <span className="text-xs font-bold capitalize" style={{ color: PLATFORM_COLORS[p] }}>{p}</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {OPTIMAL_TIMES[p].map((t) => (
                <span key={t} className="text-[10px] px-1.5 py-0.5 bg-background rounded font-mono text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden overflow-x-auto">
        {/* Days header */}
        <div className="grid grid-cols-7 border-b border-border">
          {DAYS.map((d) => (
            <div key={d} className="py-3 text-center text-xs font-medium text-muted">{d}</div>
          ))}
        </div>

        {/* Cells */}
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const isToday = day ? toDateStr(day) === todayStr : false;
            const dayPosts = day ? postsForDay(day) : [];
            return (
              <div
                key={i}
                className={`min-h-[80px] p-1.5 border-b border-r border-border/50 transition-colors cursor-pointer
                  ${day ? "hover:bg-card-hover" : "bg-background/30"}
                  ${isToday ? "bg-accent/5" : ""}
                `}
                onClick={() => {
                  if (!day) return;
                  setSelectedDate(toDateStr(day));
                  setShowForm(true);
                }}
                onDragOver={(e) => { e.preventDefault(); }}
                onDrop={() => day && handleDrop(day)}
              >
                {day && (
                  <>
                    <span className={`text-[11px] font-medium block mb-1 ${
                      isToday
                        ? "w-5 h-5 bg-accent text-white rounded-full flex items-center justify-center text-[10px]"
                        : "text-muted"
                    }`}>
                      {day}
                    </span>
                    <div className="space-y-0.5">
                      {dayPosts.slice(0, 3).map((post) => (
                        <div
                          key={post.id}
                          draggable
                          onDragStart={() => setDragPost(post)}
                          onClick={(e) => { e.stopPropagation(); }}
                          className="group flex items-center gap-1 px-1 py-0.5 rounded text-[9px] truncate cursor-grab active:cursor-grabbing"
                          style={{ backgroundColor: `${PLATFORM_COLORS[post.platform]}20`, color: PLATFORM_COLORS[post.platform] }}
                        >
                          <span>{PLATFORM_ICONS[post.platform]}</span>
                          <span className="truncate flex-1">{post.title}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(post.id); }}
                            className="opacity-0 group-hover:opacity-100 text-red-400 shrink-0"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                      {dayPosts.length > 3 && (
                        <p className="text-[9px] text-muted pl-1">+{dayPosts.length - 3}</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add post modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-card border border-border rounded-2xl p-6 w-full max-w-md space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-bold">Planifier une publication</h3>
              {selectedDate && (
                <p className="text-xs text-muted">📅 {selectedDate}</p>
              )}

              <div className="space-y-1.5">
                <label className="text-xs text-muted">Titre</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Nom de la vidéo..."
                  autoFocus
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Plateforme</label>
                  <select
                    value={formPlatform}
                    onChange={(e) => setFormPlatform(e.target.value as Platform)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p} value={p}>{PLATFORM_ICONS[p]} {p}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-muted">Heure</label>
                  <select
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                  >
                    {OPTIMAL_TIMES[formPlatform].map((t) => (
                      <option key={t} value={t}>{t} ⭐ optimal</option>
                    ))}
                    {["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"].map((t) => (
                      !OPTIMAL_TIMES[formPlatform].includes(t) && (
                        <option key={t} value={t}>{t}</option>
                      )
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted">Niche (optionnel)</label>
                <select
                  value={formNiche}
                  onChange={(e) => setFormNiche(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
                >
                  <option value="">— Aucune niche —</option>
                  {NICHES.map((n) => (
                    <option key={n.id} value={n.id}>{n.icon} {n.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted">Statut</label>
                <div className="flex gap-2">
                  {(["draft", "scheduled", "published"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFormStatus(s)}
                      className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors ${
                        formStatus === s
                          ? s === "published" ? "bg-success/20 text-success border border-success/40"
                            : s === "scheduled" ? "bg-accent/20 text-accent border border-accent/40"
                            : "bg-border/40 text-muted border border-border"
                          : "bg-background border border-border text-muted hover:border-accent/30"
                      }`}
                    >
                      {s === "draft" ? "Brouillon" : s === "scheduled" ? "Planifié" : "Publié"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-2.5 bg-background border border-border rounded-xl text-sm text-muted hover:text-foreground"
                >
                  Annuler
                </button>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleAddPost}
                  disabled={!formTitle.trim()}
                  className="flex-1 py-2.5 bg-gradient-to-r from-accent to-[#D4AF37] text-white rounded-xl text-sm font-bold disabled:opacity-50"
                >
                  Planifier
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
