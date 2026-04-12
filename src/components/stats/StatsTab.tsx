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
  gold: "#D4AF37",
  success: "#34d399",
  error: "#f87171",
  blue: "#38bdf8",
  pink: "#ec4899",
  orange: "#fb923c",
  muted: "#27272a",
};

const PIE_COLORS = [CHART_COLORS.primary, CHART_COLORS.gold, CHART_COLORS.success, CHART_COLORS.blue, CHART_COLORS.pink, CHART_COLORS.orange];

type DashView = "performance" | "api";

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: { color: string; name: string; value: number }[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 text-xs shadow-xl">
      <p className="text-muted mb-1.5">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-bold">{typeof p.value === "number" && p.value < 100 ? `$${p.value.toFixed(2)}` : formatNumber(p.value)}</span>
        </p>
      ))}
    </div>
  );
};

export function StatsTab() {
  const [view, setView] = useState<DashView>("performance");

  const totalViews = VIDEO_STATS.reduce((s, v) => s + v.views, 0);
  const totalLikes = VIDEO_STATS.reduce((s, v) => s + v.likes, 0);
  const totalShares = VIDEO_STATS.reduce((s, v) => s + v.shares, 0);
  const avgEngagement = Math.round(NICHE_STATS.reduce((s, n) => s + n.engagement, 0) / NICHE_STATS.length);

  // API stats
  const totalVideoGens = API_USAGE_STATS.reduce((s, d) => s + d.videoGenerations, 0);
  const totalPhotoGens = API_USAGE_STATS.reduce((s, d) => s + d.photoGenerations, 0);
  const totalTTS = API_USAGE_STATS.reduce((s, d) => s + d.ttsRequests, 0);
  const totalLipSync = API_USAGE_STATS.reduce((s, d) => s + d.lipSyncRequests, 0);
  const totalCost = API_USAGE_STATS.reduce((s, d) => s + d.cost, 0);
  const totalGenerations = totalVideoGens + totalPhotoGens + totalTTS + totalLipSync;

  const pieData = [
    { name: "Video Gen", value: totalVideoGens },
    { name: "Photo Gen", value: totalPhotoGens },
    { name: "TTS", value: totalTTS },
    { name: "Lip-Sync", value: totalLipSync },
  ];

  const performanceKpis = [
    { label: "Total Views", value: formatNumber(totalViews), icon: "👁", color: "text-accent" },
    { label: "Total Likes", value: formatNumber(totalLikes), icon: "♥", color: "text-pink-400" },
    { label: "Shares", value: formatNumber(totalShares), icon: "↗", color: "text-[#D4AF37]" },
    { label: "Avg Engagement", value: `${avgEngagement}%`, icon: "📊", color: "text-success" },
  ];

  const apiKpis = [
    { label: "Total Generations", value: String(totalGenerations), icon: "⚡", color: "text-accent" },
    { label: "Video Generations", value: String(totalVideoGens), icon: "🎬", color: "text-blue-400" },
    { label: "TTS Requests", value: String(totalTTS), icon: "🎙️", color: "text-[#D4AF37]" },
    { label: "Total Cost", value: `$${totalCost.toFixed(2)}`, icon: "💰", color: "text-success" },
  ];

  const kpis = view === "performance" ? performanceKpis : apiKpis;

  return (
    <div className="space-y-8">
      {/* View toggle */}
      <div className="flex items-center justify-between">
        <h2 className="font-bold">Dashboard</h2>
        <div className="flex gap-1 p-1 bg-card rounded-lg">
          {(["performance", "api"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                view === v ? "bg-accent text-white" : "text-muted hover:text-foreground"
              }`}
            >
              {v === "performance" ? "Performance" : "API Usage & Costs"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card border border-border rounded-xl p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl">{kpi.icon}</span>
              <span className="text-[10px] text-muted font-mono">7d</span>
            </div>
            <p className={`text-2xl font-black ${kpi.color}`}>{kpi.value}</p>
            <p className="text-xs text-muted">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {view === "performance" ? (
        <>
          {/* Performance charts */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-sm font-bold mb-5">Global Performance (6 weeks)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={PERIOD_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.muted} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#71717a" }} />
                <YAxis tick={{ fontSize: 10, fill: "#71717a" }} tickFormatter={formatNumber} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="views" name="Views" stroke={CHART_COLORS.primary} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="likes" name="Likes" stroke={CHART_COLORS.pink} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="shares" name="Shares" stroke={CHART_COLORS.gold} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-sm font-bold mb-5">Engagement by Niche</h3>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={NICHE_STATS}>
                  <PolarGrid stroke={CHART_COLORS.muted} />
                  <PolarAngleAxis dataKey="name" tick={{ fontSize: 9, fill: "#71717a" }} />
                  <PolarRadiusAxis tick={false} axisLine={false} />
                  <Radar name="Engagement" dataKey="engagement" stroke={CHART_COLORS.primary} fill={CHART_COLORS.primary} fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-sm font-bold mb-5">Views by Video</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={VIDEO_STATS} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.muted} horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 9, fill: "#71717a" }} tickFormatter={formatNumber} />
                  <YAxis dataKey="title" type="category" tick={{ fontSize: 9, fill: "#71717a" }} width={140} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="views" name="Views" fill={CHART_COLORS.primary} radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top videos table */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h3 className="text-sm font-bold">Top Videos</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    {["Title", "Niche", "Views", "Likes", "Shares", "Date"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-muted font-medium">{h}</th>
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
                      className="border-b border-border/50 hover:bg-card-hover transition-colors"
                    >
                      <td className="px-4 py-3 font-medium max-w-[160px] truncate">{v.title}</td>
                      <td className="px-4 py-3 text-muted">{v.niche}</td>
                      <td className="px-4 py-3 text-accent">{formatNumber(v.views)}</td>
                      <td className="px-4 py-3 text-pink-400">{formatNumber(v.likes)}</td>
                      <td className="px-4 py-3 text-[#D4AF37]">{formatNumber(v.shares)}</td>
                      <td className="px-4 py-3 text-muted">{v.date}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* API Usage Charts */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="text-sm font-bold mb-5">API Usage (7 days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={API_USAGE_STATS}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.muted} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#71717a" }} />
                <YAxis tick={{ fontSize: 10, fill: "#71717a" }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="videoGenerations" name="Video Gen" stroke={CHART_COLORS.primary} fill={CHART_COLORS.primary} fillOpacity={0.15} stackId="1" />
                <Area type="monotone" dataKey="photoGenerations" name="Photo Gen" stroke={CHART_COLORS.blue} fill={CHART_COLORS.blue} fillOpacity={0.15} stackId="1" />
                <Area type="monotone" dataKey="ttsRequests" name="TTS" stroke={CHART_COLORS.gold} fill={CHART_COLORS.gold} fillOpacity={0.15} stackId="1" />
                <Area type="monotone" dataKey="lipSyncRequests" name="Lip-Sync" stroke={CHART_COLORS.success} fill={CHART_COLORS.success} fillOpacity={0.15} stackId="1" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cost chart */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-sm font-bold mb-5">Daily Cost ($)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={API_USAGE_STATS}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.muted} />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#71717a" }} />
                  <YAxis tick={{ fontSize: 10, fill: "#71717a" }} tickFormatter={(v) => `$${v}`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="cost" name="Cost" fill={CHART_COLORS.gold} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Usage distribution pie */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-sm font-bold mb-5">Usage Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`}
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

          {/* API usage table */}
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h3 className="text-sm font-bold">Daily Breakdown</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border">
                    {["Date", "Video Gen", "Photo Gen", "TTS", "Lip-Sync", "Total", "Cost"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-muted font-medium">{h}</th>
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
                      className="border-b border-border/50 hover:bg-card-hover transition-colors"
                    >
                      <td className="px-4 py-3 text-muted">{d.date}</td>
                      <td className="px-4 py-3 text-accent">{d.videoGenerations}</td>
                      <td className="px-4 py-3 text-blue-400">{d.photoGenerations}</td>
                      <td className="px-4 py-3 text-[#D4AF37]">{d.ttsRequests}</td>
                      <td className="px-4 py-3 text-success">{d.lipSyncRequests}</td>
                      <td className="px-4 py-3 font-medium">
                        {d.videoGenerations + d.photoGenerations + d.ttsRequests + d.lipSyncRequests}
                      </td>
                      <td className="px-4 py-3 text-[#D4AF37] font-bold">${d.cost.toFixed(2)}</td>
                    </motion.tr>
                  ))}
                  <tr className="bg-card-hover font-bold">
                    <td className="px-4 py-3">Total</td>
                    <td className="px-4 py-3 text-accent">{totalVideoGens}</td>
                    <td className="px-4 py-3 text-blue-400">{totalPhotoGens}</td>
                    <td className="px-4 py-3 text-[#D4AF37]">{totalTTS}</td>
                    <td className="px-4 py-3 text-success">{totalLipSync}</td>
                    <td className="px-4 py-3">{totalGenerations}</td>
                    <td className="px-4 py-3 text-[#D4AF37]">${totalCost.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <p className="text-center text-[10px] text-muted">* Simulated data for demo purposes</p>
    </div>
  );
}
