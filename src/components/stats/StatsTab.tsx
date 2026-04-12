"use client";

import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, AreaChart, Area, PieChart, Pie, Cell,
} from "recharts";
import { motion } from "framer-motion";
import { VIDEO_STATS, NICHE_STATS, PERIOD_STATS, API_USAGE_STATS } from "@/data/stats";
import { formatNumber } from "@/lib/utils";

const CHART_COLORS = {
  primary: "#a78bfa",
  gold:    "#D4AF37",
  success: "#34d399",
  error:   "#f87171",
  blue:    "#38bdf8",
  pink:    "#ec4899",
  orange:  "#fb923c",
  grid:    "#27272a",
};

const PIE_COLORS = [
  CHART_COLORS.primary, CHART_COLORS.gold, CHART_COLORS.success,
  CHART_COLORS.blue, CHART_COLORS.pink, CHART_COLORS.orange,
];

type DashView = "performance" | "api";

/* ── Custom Recharts Tooltip ── */
const CustomTooltip = ({
  active, payload, label,
}: {
  active?: boolean;
  payload?: { color: string; name: string; value: number }[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-2 border border-border rounded-xl p-3 text-xs shadow-2xl backdrop-blur-sm">
      <p className="text-muted mb-2 font-semibold">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-muted">{p.name}</span>
          </div>
          <span className="font-bold" style={{ color: p.color }}>
            {typeof p.value === "number" && p.value < 100 ? `$${p.value.toFixed(2)}` : formatNumber(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

/* ── KPI Card ── */
const KpiCard = ({
  label, value, icon, color, delay,
}: {
  label: string; value: string; icon: string; color: string; delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.3 }}
    className="bg-surface-2 border border-border rounded-2xl p-5 space-y-3 hover:border-accent/30 transition-all duration-300 group"
  >
    <div className="flex items-center justify-between">
      <div className="w-9 h-9 rounded-xl bg-surface-3 border border-border flex items-center justify-center text-lg group-hover:border-accent/30 transition-colors">
        {icon}
      </div>
      <span className="text-[10px] text-muted font-mono px-2 py-0.5 bg-surface-3 rounded-md">7d</span>
    </div>
    <div>
      <p className={`text-2xl font-black tracking-tight ${color}`}>{value}</p>
      <p className="text-xs text-muted mt-1 font-medium">{label}</p>
    </div>
  </motion.div>
);

export function StatsTab() {
  const [view, setView] = useState<DashView>("performance");

  const totalViews   = VIDEO_STATS.reduce((s, v) => s + v.views, 0);
  const totalLikes   = VIDEO_STATS.reduce((s, v) => s + v.likes, 0);
  const totalShares  = VIDEO_STATS.reduce((s, v) => s + v.shares, 0);
  const avgEngagement = Math.round(NICHE_STATS.reduce((s, n) => s + n.engagement, 0) / NICHE_STATS.length);

  const totalVideoGens  = API_USAGE_STATS.reduce((s, d) => s + d.videoGenerations, 0);
  const totalPhotoGens  = API_USAGE_STATS.reduce((s, d) => s + d.photoGenerations, 0);
  const totalTTS        = API_USAGE_STATS.reduce((s, d) => s + d.ttsRequests, 0);
  const totalLipSync    = API_USAGE_STATS.reduce((s, d) => s + d.lipSyncRequests, 0);
  const totalCost       = API_USAGE_STATS.reduce((s, d) => s + d.cost, 0);
  const totalGenerations = totalVideoGens + totalPhotoGens + totalTTS + totalLipSync;

  const pieData = [
    { name: "Video Gen",  value: totalVideoGens },
    { name: "Photo Gen",  value: totalPhotoGens },
    { name: "TTS",        value: totalTTS },
    { name: "Lip-Sync",   value: totalLipSync },
  ];

  const performanceKpis = [
    { label: "Total Views",     value: formatNumber(totalViews),   icon: "👁", color: "text-accent" },
    { label: "Total Likes",     value: formatNumber(totalLikes),   icon: "♥", color: "text-pink-400" },
    { label: "Shares",          value: formatNumber(totalShares),  icon: "↗", color: "text-[#D4AF37]" },
    { label: "Avg Engagement",  value: `${avgEngagement}%`,        icon: "📊", color: "text-success" },
  ];

  const apiKpis = [
    { label: "Total Generations", value: String(totalGenerations), icon: "⚡", color: "text-accent" },
    { label: "Video Generations", value: String(totalVideoGens),   icon: "🎬", color: "text-blue-400" },
    { label: "TTS Requests",      value: String(totalTTS),         icon: "🎙️", color: "text-[#D4AF37]" },
    { label: "Total Cost",        value: `$${totalCost.toFixed(2)}`, icon: "💰", color: "text-success" },
  ];

  const kpis = view === "performance" ? performanceKpis : apiKpis;

  /* Shared chart axis styles */
  const axisStyle = { fontSize: 10, fill: "#71717a" };

  return (
    <div className="space-y-8">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight">
            <span className="gradient-text">Analytics</span>
            <span className="text-foreground"> Dashboard</span>
          </h1>
          <p className="text-xs text-muted mt-1">Performance metrics and API usage</p>
        </div>

        {/* View toggle */}
        <div className="flex gap-0.5 p-1 bg-surface-2 rounded-xl border border-border">
          {(["performance", "api"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                view === v
                  ? "bg-accent text-white shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {v === "performance" ? "Performance" : "API Usage & Costs"}
            </button>
          ))}
        </div>
      </div>

      {/* ── KPI cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <KpiCard key={kpi.label} {...kpi} delay={i * 0.07} />
        ))}
      </div>

      {/* ── Chart sections ── */}
      {view === "performance" ? (
        <>
          {/* Global performance line chart */}
          <div className="bg-surface-2 border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-foreground">Global Performance</h3>
              <span className="text-[10px] text-muted font-mono px-2 py-1 bg-surface-3 rounded-md">6 weeks</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={PERIOD_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                <XAxis dataKey="date" tick={axisStyle} />
                <YAxis tick={axisStyle} tickFormatter={formatNumber} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="views"  name="Views"  stroke={CHART_COLORS.primary} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="likes"  name="Likes"  stroke={CHART_COLORS.pink}    strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="shares" name="Shares" stroke={CHART_COLORS.gold}    strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Radar + Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-surface-2 border border-border rounded-2xl p-6">
              <h3 className="text-sm font-bold text-foreground mb-5">Engagement by Niche</h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={NICHE_STATS}>
                  <PolarGrid stroke={CHART_COLORS.grid} />
                  <PolarAngleAxis dataKey="name" tick={{ fontSize: 9, fill: "#71717a" }} />
                  <PolarRadiusAxis tick={false} axisLine={false} />
                  <Radar
                    name="Engagement"
                    dataKey="engagement"
                    stroke={CHART_COLORS.primary}
                    fill={CHART_COLORS.primary}
                    fillOpacity={0.18}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-surface-2 border border-border rounded-2xl p-6">
              <h3 className="text-sm font-bold text-foreground mb-5">Views by Video</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={VIDEO_STATS} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
                  <XAxis type="number" tick={axisStyle} tickFormatter={formatNumber} />
                  <YAxis dataKey="title" type="category" tick={{ fontSize: 9, fill: "#71717a" }} width={140} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="views" name="Views" fill={CHART_COLORS.primary} radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top videos table */}
          <div className="bg-surface-2 border border-border rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground">Top Videos</h3>
              <span className="text-[10px] text-muted font-mono">{VIDEO_STATS.length} videos</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface-1">
                    {["Title", "Niche", "Views", "Likes", "Shares", "Date"].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[11px] text-muted font-semibold uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...VIDEO_STATS].sort((a, b) => b.views - a.views).map((v, i) => (
                    <motion.tr
                      key={v.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-border/50 hover:bg-surface-3 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-semibold max-w-[180px] truncate text-foreground">{v.title}</td>
                      <td className="px-5 py-3.5 text-muted">{v.niche}</td>
                      <td className="px-5 py-3.5 text-accent font-mono">{formatNumber(v.views)}</td>
                      <td className="px-5 py-3.5 text-pink-400 font-mono">{formatNumber(v.likes)}</td>
                      <td className="px-5 py-3.5 text-[#D4AF37] font-mono">{formatNumber(v.shares)}</td>
                      <td className="px-5 py-3.5 text-muted">{v.date}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* API usage area chart */}
          <div className="bg-surface-2 border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-foreground">API Usage</h3>
              <span className="text-[10px] text-muted font-mono px-2 py-1 bg-surface-3 rounded-md">7 days</span>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={API_USAGE_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                <XAxis dataKey="date" tick={axisStyle} />
                <YAxis tick={axisStyle} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="videoGenerations"  name="Video Gen" stroke={CHART_COLORS.primary} fill={CHART_COLORS.primary} fillOpacity={0.12} stackId="1" />
                <Area type="monotone" dataKey="photoGenerations"  name="Photo Gen" stroke={CHART_COLORS.blue}    fill={CHART_COLORS.blue}    fillOpacity={0.12} stackId="1" />
                <Area type="monotone" dataKey="ttsRequests"       name="TTS"       stroke={CHART_COLORS.gold}    fill={CHART_COLORS.gold}    fillOpacity={0.12} stackId="1" />
                <Area type="monotone" dataKey="lipSyncRequests"   name="Lip-Sync"  stroke={CHART_COLORS.success} fill={CHART_COLORS.success} fillOpacity={0.12} stackId="1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Cost + Pie */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-surface-2 border border-border rounded-2xl p-6">
              <h3 className="text-sm font-bold text-foreground mb-5">Daily Cost ($)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={API_USAGE_STATS}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                  <XAxis dataKey="date" tick={axisStyle} />
                  <YAxis tick={axisStyle} tickFormatter={(v) => `$${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="cost" name="Cost" fill={CHART_COLORS.gold} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-surface-2 border border-border rounded-2xl p-6">
              <h3 className="text-sm font-bold text-foreground mb-5">Usage Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }: { name?: string; percent?: number }) =>
                      `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={{ stroke: "#52525b" }}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* API daily breakdown table */}
          <div className="bg-surface-2 border border-border rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground">Daily Breakdown</h3>
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="text-muted">Total cost:</span>
                <span className="text-[#D4AF37] font-bold">${totalCost.toFixed(2)}</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface-1">
                    {["Date", "Video Gen", "Photo Gen", "TTS", "Lip-Sync", "Total", "Cost"].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[11px] text-muted font-semibold uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {API_USAGE_STATS.map((d, i) => (
                    <motion.tr
                      key={d.date}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-border/50 hover:bg-surface-3 transition-colors"
                    >
                      <td className="px-5 py-3.5 text-muted">{d.date}</td>
                      <td className="px-5 py-3.5 text-accent font-mono">{d.videoGenerations}</td>
                      <td className="px-5 py-3.5 text-blue-400 font-mono">{d.photoGenerations}</td>
                      <td className="px-5 py-3.5 text-[#D4AF37] font-mono">{d.ttsRequests}</td>
                      <td className="px-5 py-3.5 text-success font-mono">{d.lipSyncRequests}</td>
                      <td className="px-5 py-3.5 font-semibold font-mono text-foreground">
                        {d.videoGenerations + d.photoGenerations + d.ttsRequests + d.lipSyncRequests}
                      </td>
                      <td className="px-5 py-3.5 text-[#D4AF37] font-bold font-mono">${d.cost.toFixed(2)}</td>
                    </motion.tr>
                  ))}
                  {/* Totals row */}
                  <tr className="bg-surface-1 border-t border-border">
                    <td className="px-5 py-4 font-bold text-foreground">Total</td>
                    <td className="px-5 py-4 text-accent font-bold font-mono">{totalVideoGens}</td>
                    <td className="px-5 py-4 text-blue-400 font-bold font-mono">{totalPhotoGens}</td>
                    <td className="px-5 py-4 text-[#D4AF37] font-bold font-mono">{totalTTS}</td>
                    <td className="px-5 py-4 text-success font-bold font-mono">{totalLipSync}</td>
                    <td className="px-5 py-4 font-bold font-mono text-foreground">{totalGenerations}</td>
                    <td className="px-5 py-4 text-[#D4AF37] font-black font-mono">${totalCost.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <p className="text-center text-[10px] text-muted/50">* Simulated data for demo purposes</p>
    </div>
  );
}
