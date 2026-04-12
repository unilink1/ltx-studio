"use client";

import { motion } from "framer-motion";
import type { AspectRatio, VoiceConfig, VisualStyle } from "@/types";

interface VideoPreviewProps {
  imagePreview: string | null;
  overlayTitle: string;
  overlaySubtitle: string;
  aspectRatio: AspectRatio;
  voiceText: string;
  voice: VoiceConfig | null;
  visualStyle: VisualStyle | null;
  prompt: string;
}

const ASPECT_CLASSES: Record<AspectRatio, string> = {
  "9:16": "aspect-[9/16] max-h-[440px]",
  "1:1":  "aspect-square max-h-[380px]",
  "16:9": "aspect-video max-h-[300px]",
};

const FORMAT_LABELS: Record<AspectRatio, string> = {
  "9:16": "TikTok / Reels",
  "1:1":  "Instagram Post",
  "16:9": "YouTube",
};

const FORMAT_ICONS: Record<AspectRatio, string> = {
  "9:16": "▲",
  "1:1":  "■",
  "16:9": "▬",
};

export function VideoPreview({
  imagePreview,
  overlayTitle,
  overlaySubtitle,
  aspectRatio,
  voiceText,
  voice,
  visualStyle,
  prompt,
}: VideoPreviewProps) {
  const hasContent = imagePreview || overlayTitle || overlaySubtitle || prompt;

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-soft" />
          <p className="text-xs font-semibold text-muted uppercase tracking-wide">Live Preview</p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
          <span className="text-[10px] text-accent">{FORMAT_ICONS[aspectRatio]}</span>
          <span className="text-[10px] text-accent font-semibold">{FORMAT_LABELS[aspectRatio]}</span>
        </div>
      </div>

      {/* Canvas */}
      <div
        className={`relative mx-auto w-full ${ASPECT_CLASSES[aspectRatio]} rounded-2xl overflow-hidden border border-border/60`}
        style={{ boxShadow: "0 8px 48px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.04)" }}
      >
        {/* Background */}
        {visualStyle ? (
          <div className={`absolute inset-0 bg-gradient-to-br ${visualStyle.gradient} opacity-70`} />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
        )}

        {/* Portrait image */}
        {imagePreview && (
          <motion.img
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            src={imagePreview}
            alt="Portrait preview"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Cinematic vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />

        {/* Format badge */}
        <div className="absolute top-3 right-3 px-2 py-1 glass rounded-lg">
          <span className="text-[9px] font-mono text-white/60 tracking-widest">{aspectRatio}</span>
        </div>

        {/* Visual style badge */}
        {visualStyle && (
          <div className="absolute top-3 left-3 px-2.5 py-1 glass rounded-lg">
            <span className="text-[9px] text-accent font-semibold">{visualStyle.name}</span>
          </div>
        )}

        {/* Empty state */}
        {!imagePreview && !overlayTitle && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <div className="w-12 h-12 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-4 animate-float">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(167,139,250,.4)" strokeWidth="1.5">
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" />
              </svg>
            </div>
            <p className="text-xs text-white/30 font-medium">Preview will appear here</p>
            {prompt && (
              <p className="text-[10px] text-white/20 mt-2 line-clamp-3 max-w-[200px] italic">
                {prompt}
              </p>
            )}
          </div>
        )}

        {/* Text overlays */}
        {(overlayTitle || overlaySubtitle) && (
          <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
            {overlayTitle && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white font-black text-sm leading-tight drop-shadow-2xl"
                style={{ textShadow: "0 2px 16px rgba(0,0,0,.8)" }}
              >
                {overlayTitle}
              </motion.p>
            )}
            {overlaySubtitle && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white/65 text-xs mt-1.5 drop-shadow-md"
              >
                {overlaySubtitle}
              </motion.p>
            )}
          </div>
        )}

        {/* Voice / waveform indicator */}
        {voiceText && voice && (
          <div className="absolute bottom-20 left-3 right-3">
            <div className="flex items-center gap-2.5 px-3 py-2 glass rounded-xl">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent shrink-0">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-white/80 font-medium truncate">{voice.voiceName}</p>
                {/* Waveform bars */}
                <div className="waveform mt-1">
                  {[0.3, 0.9, 0.5, 1.0, 0.7, 0.4, 0.8, 0.6].map((h, i) => (
                    <motion.div
                      key={i}
                      className="waveform-bar"
                      style={{ animationDelay: `${i * 0.08}s`, height: `${h * 16}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lip-sync indicator */}
        {imagePreview && voiceText && (
          <div className="absolute top-12 left-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-success/20 border border-success/30 rounded-full backdrop-blur-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              <span className="text-[9px] text-success font-semibold">Lip-sync ready</span>
            </div>
          </div>
        )}

        {/* Cinematic scan line effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px)",
          }}
        />
      </div>

      {/* Format quick-switch */}
      {hasContent && (
        <div className="flex gap-1.5 justify-center">
          {(["9:16", "1:1", "16:9"] as AspectRatio[]).map((ratio) => (
            <div
              key={ratio}
              className={`text-[9px] px-2.5 py-1 rounded-lg font-mono transition-all ${
                aspectRatio === ratio
                  ? "bg-accent/20 text-accent border border-accent/30"
                  : "bg-surface-2 text-muted border border-border"
              }`}
            >
              {ratio}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
