"use client";

import { Select } from "@/components/ui/Select";
import type { VoiceConfig as VoiceConfigType } from "@/types";
import { VOICE_PRESETS } from "@/types";

interface VoiceConfigProps {
  voice: VoiceConfigType;
  onChange: (v: VoiceConfigType) => void;
  text: string;
  onTextChange: (v: string) => void;
}

export function VoiceConfig({ voice, onChange, text, onTextChange }: VoiceConfigProps) {
  return (
    <div className="space-y-4 p-4 bg-card border border-border rounded-xl">
      <div className="flex items-center gap-2">
        <span className="text-base">🎙️</span>
        <span className="text-sm font-medium">Voice Configuration (TTS)</span>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted">Voice Text</label>
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Enter the text to be spoken..."
          rows={3}
          className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-accent/50 placeholder:text-muted/50"
        />
      </div>

      <Select
        label="Voice"
        value={voice.voiceId}
        onChange={(v) => {
          const preset = VOICE_PRESETS.find((p) => p.voiceId === v);
          if (preset) onChange({ ...preset, pitch: voice.pitch, speed: voice.speed });
        }}
        options={VOICE_PRESETS.map((p) => ({ value: p.voiceId, label: p.voiceName }))}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted">
            Pitch: {voice.pitch > 0 ? "+" : ""}{voice.pitch}
          </label>
          <input
            type="range"
            min={-20}
            max={20}
            step={1}
            value={voice.pitch}
            onChange={(e) => onChange({ ...voice, pitch: Number(e.target.value) })}
            className="w-full accent-accent"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted">
            Speed: {voice.speed.toFixed(1)}x
          </label>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.1}
            value={voice.speed}
            onChange={(e) => onChange({ ...voice, speed: Number(e.target.value) })}
            className="w-full accent-accent"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-[10px] text-muted">
        <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
        <span>Provider: {voice.provider === "elevenlabs" ? "ElevenLabs" : "Edge TTS"} | Lang: {voice.language}</span>
      </div>
    </div>
  );
}
