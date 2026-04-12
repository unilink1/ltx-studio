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
    <div className="space-y-4 p-4 bg-surface-1 border border-accent/20 rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-accent/15 border border-accent/25 flex items-center justify-center">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">Voice Configuration</p>
          <p className="text-[10px] text-muted">TTS Audio Generation</p>
        </div>
      </div>

      {/* Voice text */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
          Voice Text
        </label>
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Enter the text to be spoken..."
          rows={3}
          className="input-cinema resize-none"
        />
        <p className="text-[10px] text-muted text-right">{text.length} chars</p>
      </div>

      {/* Voice preset */}
      <Select
        label="Voice"
        value={voice.voiceId}
        onChange={(v) => {
          const preset = VOICE_PRESETS.find((p) => p.voiceId === v);
          if (preset) onChange({ ...preset, pitch: voice.pitch, speed: voice.speed });
        }}
        options={VOICE_PRESETS.map((p) => ({ value: p.voiceId, label: p.voiceName }))}
      />

      {/* Pitch & Speed */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Pitch</label>
            <span className="text-[10px] font-mono text-accent">
              {voice.pitch > 0 ? "+" : ""}{voice.pitch}
            </span>
          </div>
          <input
            type="range" min={-20} max={20} step={1} value={voice.pitch}
            onChange={(e) => onChange({ ...voice, pitch: Number(e.target.value) })}
            className="w-full accent-[#a78bfa]"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Speed</label>
            <span className="text-[10px] font-mono text-accent">{voice.speed.toFixed(1)}x</span>
          </div>
          <input
            type="range" min={0.5} max={2.0} step={0.1} value={voice.speed}
            onChange={(e) => onChange({ ...voice, speed: Number(e.target.value) })}
            className="w-full accent-[#a78bfa]"
          />
        </div>
      </div>

      {/* Provider info */}
      <div className="flex items-center gap-2 px-3 py-2 bg-surface-2 rounded-lg">
        <div className="w-1.5 h-1.5 rounded-full bg-accent/70" />
        <span className="text-[10px] text-muted">
          {voice.provider === "elevenlabs" ? "ElevenLabs" : "Edge TTS"} · {voice.language}
        </span>
      </div>
    </div>
  );
}
