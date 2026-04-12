"use client";

import { Select } from "@/components/ui/Select";
import { Toggle } from "@/components/ui/Toggle";
import type { LipSyncConfig as LipSyncConfigType } from "@/types";

interface LipSyncConfigProps {
  config: LipSyncConfigType;
  onChange: (c: LipSyncConfigType) => void;
}

export function LipSyncConfig({ config, onChange }: LipSyncConfigProps) {
  return (
    <div className="space-y-4 p-4 bg-surface-1 border border-success/20 rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-success/15 border border-success/25 flex items-center justify-center">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="3" />
            <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="3" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">Lip-Sync Animation</p>
          <p className="text-[10px] text-muted">Portrait animation settings</p>
        </div>
      </div>

      {/* Model select */}
      <Select
        label="Model"
        value={config.model}
        onChange={(v) => onChange({ ...config, model: v as LipSyncConfigType["model"] })}
        options={[
          { value: "sadtalker",  label: "SadTalker — Fast & expressive" },
          { value: "omnihuman",  label: "OmniHuman-1 — Premium quality" },
        ]}
      />

      {config.model === "sadtalker" && (
        <>
          {/* Expression Scale */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                Expression Scale
              </label>
              <span className="text-[10px] font-mono text-success">
                {config.expressionScale.toFixed(1)}
              </span>
            </div>
            <input
              type="range" min={0} max={2} step={0.1} value={config.expressionScale}
              onChange={(e) => onChange({ ...config, expressionScale: Number(e.target.value) })}
              className="w-full accent-[#34d399]"
            />
            <p className="text-[10px] text-muted">Higher = more expressive facial movements</p>
          </div>

          {/* Pose Style */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
                Pose Style
              </label>
              <span className="text-[10px] font-mono text-success">{config.poseStyle}</span>
            </div>
            <input
              type="range" min={0} max={46} step={1} value={config.poseStyle}
              onChange={(e) => onChange({ ...config, poseStyle: Number(e.target.value) })}
              className="w-full accent-[#34d399]"
            />
          </div>
        </>
      )}

      {/* Face Enhancement */}
      <Toggle
        label="Face Enhancement"
        value={config.faceEnhance}
        onChange={(v) => onChange({ ...config, faceEnhance: v })}
      />

      {/* Info box */}
      <div className="px-3 py-2.5 bg-success/5 border border-success/20 rounded-xl">
        <p className="text-[10px] text-success leading-relaxed">
          {config.model === "sadtalker"
            ? "SadTalker: Portrait image + audio → talking head video. Fast processing via Replicate."
            : "OmniHuman-1: Premium lip-sync with natural body movements. Best quality output."}
        </p>
      </div>
    </div>
  );
}
