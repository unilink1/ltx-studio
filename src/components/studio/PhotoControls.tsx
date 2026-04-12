"use client";

import { Select } from "@/components/ui/Select";

interface PhotoControlsProps {
  photoModel: string;
  setPhotoModel: (v: string) => void;
  photoWidth: number;
  setPhotoWidth: (v: number) => void;
  photoHeight: number;
  setPhotoHeight: (v: number) => void;
  photoCount: number;
  setPhotoCount: (v: number) => void;
}

export function PhotoControls({
  photoModel, setPhotoModel,
  photoWidth, setPhotoWidth,
  photoHeight, setPhotoHeight,
  photoCount, setPhotoCount,
}: PhotoControlsProps) {
  return (
    <div className="space-y-4">
      <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">Photo Settings</p>

      <Select
        label="Model"
        value={photoModel}
        onChange={setPhotoModel}
        options={[
          { value: "flux-schnell",    label: "FLUX Schnell — Fast" },
          { value: "flux-dev",        label: "FLUX Dev — Quality" },
          { value: "flux-pro",        label: "FLUX 1.1 Pro — Premium" },
          { value: "sdxl-lightning",  label: "SDXL Lightning — Ultra fast" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Width</label>
          <input
            type="number"
            value={photoWidth}
            onChange={(e) => setPhotoWidth(Number(e.target.value))}
            min={256} max={2048} step={64}
            className="input-cinema"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Height</label>
          <input
            type="number"
            value={photoHeight}
            onChange={(e) => setPhotoHeight(Number(e.target.value))}
            min={256} max={2048} step={64}
            className="input-cinema"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
            Image Count
          </label>
          <span className="text-[10px] font-mono text-accent">{photoCount}</span>
        </div>
        <input
          type="range" min={1} max={4} value={photoCount}
          onChange={(e) => setPhotoCount(Number(e.target.value))}
          className="w-full accent-[#a78bfa]"
        />
        <div className="flex justify-between text-[9px] text-muted font-mono px-0.5">
          <span>1</span><span>2</span><span>3</span><span>4</span>
        </div>
      </div>
    </div>
  );
}
