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
      <Select
        label="Modèle"
        value={photoModel}
        onChange={setPhotoModel}
        options={[
          { value: "flux-schnell", label: "FLUX Schnell (rapide)" },
          { value: "flux-dev", label: "FLUX Dev (qualité)" },
          { value: "flux-pro", label: "FLUX 1.1 Pro (premium)" },
          { value: "sdxl-lightning", label: "SDXL Lightning (ultra rapide)" },
        ]}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted">Largeur</label>
          <input
            type="number"
            value={photoWidth}
            onChange={(e) => setPhotoWidth(Number(e.target.value))}
            min={256}
            max={2048}
            step={64}
            className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted">Hauteur</label>
          <input
            type="number"
            value={photoHeight}
            onChange={(e) => setPhotoHeight(Number(e.target.value))}
            min={256}
            max={2048}
            step={64}
            className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted">
          Nombre d&apos;images: {photoCount}
        </label>
        <input
          type="range"
          min={1}
          max={4}
          value={photoCount}
          onChange={(e) => setPhotoCount(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </div>
    </div>
  );
}
