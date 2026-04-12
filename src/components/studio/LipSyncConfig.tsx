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
    <div className="space-y-4 p-4 bg-card border border-border rounded-xl">
      <div className="flex items-center gap-2">
        <span className="text-base">🗣️</span>
        <span className="text-sm font-medium">Lip-Sync Animation</span>
      </div>

      <Select
        label="Model"
        value={config.model}
        onChange={(v) => onChange({ ...config, model: v as LipSyncConfigType["model"] })}
        options={[
          { value: "sadtalker", label: "SadTalker (Fast, expressive)" },
          { value: "omnihuman", label: "OmniHuman-1 (Premium quality)" },
        ]}
      />

      {config.model === "sadtalker" && (
        <>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted">
              Expression Scale: {config.expressionScale.toFixed(1)}
            </label>
            <input
              type="range"
              min={0}
              max={2}
              step={0.1}
              value={config.expressionScale}
              onChange={(e) => onChange({ ...config, expressionScale: Number(e.target.value) })}
              className="w-full accent-accent"
            />
            <p className="text-[10px] text-muted">Higher = more expressive facial movements</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted">
              Pose Style: {config.poseStyle}
            </label>
            <input
              type="range"
              min={0}
              max={46}
              step={1}
              value={config.poseStyle}
              onChange={(e) => onChange({ ...config, poseStyle: Number(e.target.value) })}
              className="w-full accent-accent"
            />
          </div>
        </>
      )}

      <Toggle
        label="Face Enhancement"
        value={config.faceEnhance}
        onChange={(v) => onChange({ ...config, faceEnhance: v })}
      />

      <div className="px-3 py-2 bg-accent/5 border border-accent/20 rounded-lg">
        <p className="text-[10px] text-accent">
          {config.model === "sadtalker"
            ? "SadTalker: Portrait image + audio -> talking head video. Fast processing."
            : "OmniHuman-1: Premium lip-sync with natural body movements. Uses Replicate API."}
        </p>
      </div>
    </div>
  );
}
