"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getScheduledPosts, saveScheduledPost, deleteScheduledPost } from "@/lib/storage";
import { generateId, OPTIMAL_TIMES, PLATFORM_COLORS } from "@/lib/utils";
import { NICHES } from "@/data/niches";
import type { ScheduledPost, Platform } from "@/types";

const DAYS   = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];
const PLATFORMS: Platform[] = ["tiktok", "instagram", "youtube"];
const PLATFORM_ICONS: Record<Platform, string> = {
  tiktok: "🎵", instagram: "📸", youtube: "▶️",
};

const STATUS_CONFIG = {
  draft:     { label: "Draft",     active: "bg-border/40 text-muted border-border",   inactive: "bg-surface-1 border-border text-muted" },
  scheduled: { label: "Scheduled", active: "bg-accent/15 text-accent border-accent/40", inactive: "bg-surface-1 border-border text-muted" },
  published: { label: "Published", active: "bg-success/15 text-success border-success/40", inactive: "bg-surface-1 border-border text-muted" },
};

const IconChevronLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const IconChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const IconClose = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export function CalendarTab() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1));
  const [posts, setPosts] = useState<ScheduledPost[]>(() => getScheduledPosts());
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [dragPost, setDragPost] = useState<ScheduledPost | null>(null);

  // Form
  const [formTitle, setFormTitle] = useState("");
  const [formPlatform, setFormPlatform] = useState<Platform>("tiktok");
  const [formTime, setFormTime] = useState("19:00");
  const [formNiche, setFormNiche] = useState("");
  const [formStatus, setFormStatus] = useState<ScheduledPost["status"]>("scheduled");

  const year  = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay    = new Date(year, month, 1).getDay();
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
      id:       generateId(),
      title:    formTitle,
      platform: formPlatform,
      date:     selectedDate,
      time:     formTime,
      nicheId:  formNiche || undefined,
      status:   formStatus,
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

  const today    = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const totalScheduled = posts.filter((p) => p.status === "scheduled").length;
  const totalPublished = posts.filter((p) => p.status === "published").length;

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight">
            <span className="gradient-text">Content</span>
            <span className="text-foreground"> Planner</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            <span className="text-accent">{totalScheduled} scheduled</span>
            {" · "}
            <span className="text-success">{totalPublished} published</span>
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => { setShowForm(true); setSelectedDate(todayStr); }}
          className="btn-primary flex items-center gap-2 py-2.5 px-4"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Schedule Post
        </motion.button>
      </div>

      {/* ── Optimal posting times ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {PLATFORMS.map((p) => (
          <div key={p} className="bg-surface-2 border border-border rounded-xl p-4 hover:border-accent/25 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{PLATFORM_ICONS[p]}</span>
              <div>
                <span className="text-xs font-bold capitalize" style={{ color: PLATFORM_COLORS[p] }}>{p}</span>
                <p className="text-[10px] text-muted">Optimal times</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {OPTIMAL_TIMES[p].map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 bg-surface-1 border border-border rounded-md font-mono text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Calendar navigation ── */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
          className="w-9 h-9 bg-surface-2 border border-border rounded-xl flex items-center justify-center text-muted hover:border-accent/40 hover:text-foreground transition-all"
        >
          <IconChevronLeft />
        </button>
        <h2 className="text-base font-bold flex-1 text-center">
          {MONTHS[month]} <span className="text-muted font-normal">{year}</span>
        </h2>
        <button
          onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
          className="w-9 h-9 bg-surface-2 border border-border rounded-xl flex items-center justify-center text-muted hover:border-accent/40 hover:text-foreground transition-all"
        >
          <IconChevronRight />
        </button>
      </div>

      {/* ── Calendar grid ── */}
      <div className="bg-surface-2 border border-border rounded-2xl overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-border bg-surface-1">
          {DAYS.map((d) => (
            <div key={d} className="py-3 text-center text-[11px] font-semibold text-muted uppercase tracking-wide">
              {d}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7">
          {cells.map((day, i) => {
            const isToday  = day ? toDateStr(day) === todayStr : false;
            const dayPosts = day ? postsForDay(day) : [];
            return (
              <div
                key={i}
                className={`min-h-[88px] p-2 border-b border-r border-border/40 transition-colors cursor-pointer ${
                  day ? "hover:bg-surface-3" : "bg-surface-1/20"
                } ${isToday ? "bg-accent/5" : ""}`}
                onClick={() => {
                  if (!day) return;
                  setSelectedDate(toDateStr(day));
                  setShowForm(true);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => day && handleDrop(day)}
              >
                {day && (
                  <>
                    {/* Day number */}
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[11px] font-semibold leading-none ${
                        isToday
                          ? "w-5 h-5 bg-accent text-white rounded-full flex items-center justify-center text-[10px]"
                          : "text-muted"
                      }`}>
                        {day}
                      </span>
                      {dayPosts.length > 0 && (
                        <span className="text-[8px] text-muted font-mono">{dayPosts.length}</span>
                      )}
                    </div>

                    {/* Posts */}
                    <div className="space-y-0.5">
                      {dayPosts.slice(0, 3).map((post) => (
                        <div
                          key={post.id}
                          draggable
                          onDragStart={() => setDragPost(post)}
                          onClick={(e) => e.stopPropagation()}
                          className="group flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] truncate cursor-grab active:cursor-grabbing transition-all"
                          style={{
                            backgroundColor: `${PLATFORM_COLORS[post.platform]}18`,
                            color: PLATFORM_COLORS[post.platform],
                            borderLeft: `2px solid ${PLATFORM_COLORS[post.platform]}50`,
                          }}
                        >
                          <span className="text-[10px] shrink-0">{PLATFORM_ICONS[post.platform]}</span>
                          <span className="truncate flex-1 font-medium">{post.title}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDelete(post.id); }}
                            className="opacity-0 group-hover:opacity-100 text-red-400 shrink-0 transition-opacity"
                          >
                            <IconClose />
                          </button>
                        </div>
                      ))}
                      {dayPosts.length > 3 && (
                        <p className="text-[8px] text-muted pl-2">+{dayPosts.length - 3} more</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Schedule modal ── */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 12 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              className="bg-surface-2 border border-border rounded-2xl p-6 w-full max-w-md space-y-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-black text-base text-foreground">Schedule a Post</h3>
                  {selectedDate && (
                    <p className="text-xs text-muted mt-0.5">
                      <span className="text-accent font-mono">{selectedDate}</span>
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setShowForm(false)}
                  className="w-8 h-8 bg-surface-3 border border-border rounded-xl flex items-center justify-center text-muted hover:text-foreground hover:border-accent/40 transition-all"
                >
                  <IconClose />
                </button>
              </div>

              <div className="separator-glow" />

              {/* Title */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Title</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Video name..."
                  autoFocus
                  className="input-cinema"
                />
              </div>

              {/* Platform + Time */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Platform</label>
                  <select
                    value={formPlatform}
                    onChange={(e) => setFormPlatform(e.target.value as Platform)}
                    className="select-cinema"
                  >
                    {PLATFORMS.map((p) => (
                      <option key={p} value={p}>{PLATFORM_ICONS[p]} {p}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Time</label>
                  <select
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="select-cinema"
                  >
                    {OPTIMAL_TIMES[formPlatform].map((t) => (
                      <option key={t} value={t}>{t} ⭐</option>
                    ))}
                    {["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"].map((t) => (
                      !OPTIMAL_TIMES[formPlatform].includes(t) && (
                        <option key={t} value={t}>{t}</option>
                      )
                    ))}
                  </select>
                </div>
              </div>

              {/* Niche */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Niche (optional)</label>
                <select
                  value={formNiche}
                  onChange={(e) => setFormNiche(e.target.value)}
                  className="select-cinema"
                >
                  <option value="">— No niche —</option>
                  {NICHES.map((n) => (
                    <option key={n.id} value={n.id}>{n.icon} {n.name}</option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Status</label>
                <div className="flex gap-2">
                  {(["draft", "scheduled", "published"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFormStatus(s)}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all border ${
                        formStatus === s
                          ? STATUS_CONFIG[s].active
                          : STATUS_CONFIG[s].inactive + " hover:border-accent/30"
                      }`}
                    >
                      {STATUS_CONFIG[s].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setShowForm(false)}
                  className="btn-ghost flex-1 py-3"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleAddPost}
                  disabled={!formTitle.trim()}
                  className="btn-primary flex-1 py-3 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Schedule
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
