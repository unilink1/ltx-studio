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
  "9:16": "aspect-[9/16] max-h-[420px]",
  "1:1": "aspect-square max-h-[360px]",
  "16:9": "aspect-video max-h-[280px]",
};

const FORMAT_LABELS: Record<AspectRatio, string> = {
  "9:16": "TikTok / Reels",
  "1:1": "Instagram Post",
  "16:9": "YouTube",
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
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted">Real-Time Preview</p>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono">
          {FORMAT_LABELS[aspectRatio]}
        </span>
      </div>

      <div className={`relative mx-auto w-full ${ASPECT_CLASSES[aspectRatio]} bg-black rounded-2xl overflow-hidden border border-border`}>
        {/* Background */}
        {visualStyle ? (
          <div className={`absolute inset-0 bg-gradient-to-br ${visualStyle.gradient} opacity-60`} />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black" />
        )}

        {/* Portrait image */}
        {imagePreview && (
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            src={imagePreview}
            alt="Portrait preview"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Gradient overlay for text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

        {/* Format indicator */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-md">
          <span className="text-[10px] font-mono text-white/70">{aspectRatio}</span>
        </div>

        {/* Visual style badge */}
        {visualStyle && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-md">
            <span className="text-[10px] text-accent">{visualStyle.name}</span>
          </div>
        )}

        {/* Center content when no image */}
        {!imagePreview && !overlayTitle && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <div className="text-3xl mb-3 opacity-30">🎬</div>
            <p className="text-xs text-white/30">Preview will appear here</p>
            {prompt && (
              <p className="text-[10px] text-white/20 mt-2 line-clamp-3 max-w-[200px]">
                {prompt}
              </p>
            )}
          </div>
        )}

        {/* Text overlay */}
        {(overlayTitle || overlaySubtitle) && (
          <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
            {overlayTitle && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white font-bold text-sm leading-tight drop-shadow-lg"
              >
                {overlayTitle}
              </motion.p>
            )}
            {overlaySubtitle && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-white/60 text-xs mt-1 drop-shadow-md"
              >
                {overlaySubtitle}
              </motion.p>
            )}
          </div>
        )}

        {/* Voice indicator */}
        {voiceText && voice && (
          <div className="absolute bottom-16 left-3 right-3">
            <div className="flex items-center gap-2 px-2.5 py-1.5 bg-black/60 backdrop-blur-sm rounded-lg">
              <span className="text-xs">🎙️</span>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-white/80 truncate">{voice.voiceName}</p>
                <div className="flex gap-3 mt-0.5">
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div
                      key={i}
                      className="w-0.5 bg-accent rounded-full"
                      animate={{ height: [4, 12, 6, 14, 8, 10, 4][i % 7] }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.1,
                      }}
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
            <span className="text-[10px] px-2 py-0.5 bg-success/20 text-success rounded-full backdrop-blur-sm">
              Lip-sync ready
            </span>
          </div>
        )}
      </div>

      {/* Format quick switch */}
      {hasContent && (
        <div className="flex gap-2 justify-center">
          {(["9:16", "1:1", "16:9"] as AspectRatio[]).map((ratio) => (
            <div
              key={ratio}
              className={`text-[9px] px-2 py-1 rounded font-mono ${
                aspectRatio === ratio
                  ? "bg-accent/20 text-accent"
                  : "bg-card text-muted"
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
