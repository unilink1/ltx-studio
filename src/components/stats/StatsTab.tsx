"use client";

import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import { motion } from "framer-motion";
import { VIDEO_STATS, NICHE_STATS, PERIOD_STATS } from "@/data/stats";
import { formatNumber } from "@/lib/utils";

const CHART_COLORS = {
  primary: "#a78bfa",
  gold: "#D4AF37",
  success: "#34d399",
  muted: "#27272a",
};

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
          {p.name}: <span className="font-bold">{formatNumber(p.value)}</span>
        </p>
      ))}
    </div>
  );
};

export function StatsTab() {
  const totalViews = VIDEO_STATS.reduce((s, v) => s + v.views, 0);
  const totalLikes = VIDEO_STATS.reduce((s, v) => s + v.likes, 0);
  const totalShares = VIDEO_STATS.reduce((s, v) => s + v.shares, 0);
  const avgEngagement = Math.round(NICHE_STATS.reduce((s, n) => s + n.engagement, 0) / NICHE_STATS.length);

  const kpis = [
    { label: "Vues totales", value: formatNumber(totalViews), icon: "👁", color: "text-accent" },
    { label: "Likes totaux", value: formatNumber(totalLikes), icon: "♥", color: "text-pink-400" },
    { label: "Partages", value: formatNumber(totalShares), icon: "↗", color: "text-[#D4AF37]" },
    { label: "Engagement moy.", value: `${avgEngagement}%`, icon: "📊", color: "text-success" },
  ];

  return (
    <div className="space-y-8">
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
              <span className="text-[10px] text-muted font-mono">30j</span>
            </div>
            <p className={`text-2xl font-black ${kpi.color}`}>{kpi.value}</p>
            <p className="text-xs text-muted">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Performance globale */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-bold mb-5">📈 Performance globale (6 semaines)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={PERIOD_STATS}>
            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.muted} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#71717a" }} />
            <YAxis tick={{ fontSize: 10, fill: "#71717a" }} tickFormatter={formatNumber} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="views" name="Vues" stroke={CHART_COLORS.primary} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="likes" name="Likes" stroke="#ec4899" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="shares" name="Partages" stroke={CHART_COLORS.gold} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Engagement par niche */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-bold mb-5">🎯 Engagement par niche</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={NICHE_STATS}>
              <PolarGrid stroke={CHART_COLORS.muted} />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 9, fill: "#71717a" }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar
                name="Engagement"
                dataKey="engagement"
                stroke={CHART_COLORS.primary}
                fill={CHART_COLORS.primary}
                fillOpacity={0.2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Vues par vidéo */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-bold mb-5">🎬 Vues par vidéo</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={VIDEO_STATS} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.muted} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 9, fill: "#71717a" }} tickFormatter={formatNumber} />
              <YAxis dataKey="title" type="category" tick={{ fontSize: 9, fill: "#71717a" }} width={120} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="views" name="Vues" fill={CHART_COLORS.primary} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top videos table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-sm font-bold">🏆 Top vidéos</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                {["Titre", "Niche", "Vues", "Likes", "Partages", "Date"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-muted font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VIDEO_STATS.sort((a, b) => b.views - a.views).map((v, i) => (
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

      <p className="text-center text-[10px] text-muted">* Données simulées pour le MVP</p>
    </div>
  );
}
