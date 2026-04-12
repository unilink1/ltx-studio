"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGeneration } from "@/hooks/useGeneration";
import { NicheSelector } from "./NicheSelector";
import { TemplateSelector } from "./TemplateSelector";
import { VideoControls } from "./VideoControls";
import { PhotoControls } from "./PhotoControls";
import { VoiceConfig as VoiceConfigPanel } from "./VoiceConfig";
import { LipSyncConfig as LipSyncConfigPanel } from "./LipSyncConfig";
import { VisualStyleSelector } from "./VisualStyleSelector";
import { VideoPreview } from "./VideoPreview";
import { Badge } from "@/components/ui/Badge";
import type {
  Niche, Template, VideoModel, VideoTask, AspectRatio,
  VoiceConfig, LipSyncConfig, VisualStyle,
} from "@/types";
import { VOICE_PRESETS } from "@/types";

type MediaTab = "video" | "photo" | "portrait";

/* ── Icônes légères ── */
const IconVideo = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>
);
const IconPhoto = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);
const IconPortrait = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);
const IconMic = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" />
  </svg>
);
const IconLipSync = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);
const IconUpload = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);
const IconSpinner = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" strokeLinecap="round" />
  </svg>
);
const IconSpark = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
  </svg>
);

const MEDIA_TABS = [
  { id: "video"    as const, label: "Video",    icon: <IconVideo /> },
  { id: "photo"    as const, label: "Photo",    icon: <IconPhoto /> },
  { id: "portrait" as const, label: "Portrait", icon: <IconPortrait /> },
];

export function StudioTab() {
  const [mediaTab, setMediaTab] = useState<MediaTab>("video");

  // Niche & template
  const [selectedNiche, setSelectedNiche] = useState<Niche | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  // Prompts
  const [prompt, setPrompt] = useState("");
  const [photoPrompt, setPhotoPrompt] = useState("");

  // Text overlay
  const [overlayTitle, setOverlayTitle] = useState("");
  const [overlaySubtitle, setOverlaySubtitle] = useState("");

  // Image upload
  const [imageUrl, setImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Video settings
  const [videoModel, setVideoModel] = useState<VideoModel>("pro");
  const [videoTask, setVideoTask] = useState<VideoTask>("text_to_video");
  const [resolution, setResolution] = useState("1080p");
  const [duration, setDuration] = useState(9);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [fps, setFps] = useState(25);
  const [cameraMotion, setCameraMotion] = useState("none");
  const [generateAudio, setGenerateAudio] = useState(true);

  // Photo settings
  const [photoModel, setPhotoModel] = useState("flux-schnell");
  const [photoWidth, setPhotoWidth] = useState(1080);
  const [photoHeight, setPhotoHeight] = useState(1920);
  const [photoCount, setPhotoCount] = useState(1);

  // Voice / TTS
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [voiceConfig, setVoiceConfig] = useState<VoiceConfig>(VOICE_PRESETS[0]);
  const [voiceText, setVoiceText] = useState("");

  // Lip-sync
  const [lipSyncEnabled, setLipSyncEnabled] = useState(false);
  const [lipSyncConfig, setLipSyncConfig] = useState<LipSyncConfig>({
    model: "sadtalker",
    expressionScale: 1.0,
    poseStyle: 0,
    faceEnhance: true,
  });

  // Visual style
  const [selectedStyle, setSelectedStyle] = useState<VisualStyle | null>(null);

  const { progress, error, results, isGenerating, generateVideo, generatePhoto, clearResults } =
    useGeneration();

  const handleNicheSelect = useCallback((niche: Niche) => {
    setSelectedNiche(niche);
    setSelectedTemplate(null);
    const currentPrompt = mediaTab === "photo" ? photoPrompt : prompt;
    if (!currentPrompt.trim()) {
      if (mediaTab === "photo") setPhotoPrompt(niche.defaultPrompt);
      else setPrompt(niche.defaultPrompt);
    }
  }, [mediaTab, prompt, photoPrompt]);

  const handleTemplateSelect = useCallback((tpl: Template) => {
    setSelectedTemplate(tpl);
    setPrompt(tpl.prompt);
    setDuration(tpl.duration);
    setAspectRatio(tpl.format);
    if (tpl.voiceText) {
      setVoiceText(tpl.voiceText);
      setVoiceEnabled(true);
    }
  }, []);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);
      setImageUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (mediaTab === "portrait") {
      if (voiceEnabled && voiceText.trim()) {
        try {
          const ttsRes = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: voiceText,
              voiceId: voiceConfig.voiceId,
              provider: voiceConfig.provider,
              pitch: voiceConfig.pitch,
              speed: voiceConfig.speed,
            }),
          });
          const ttsData = await ttsRes.json();

          if (ttsData.audio) {
            const lipsyncRes = await fetch("/api/lipsync", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                portrait_image: imageUrl,
                audio_url: ttsData.audio,
                model: lipSyncConfig.model,
                expression_scale: lipSyncConfig.expressionScale,
                pose_style: lipSyncConfig.poseStyle,
                face_enhance: lipSyncConfig.faceEnhance,
              }),
            });
            const lipsyncData = await lipsyncRes.json();
            if (lipsyncData.error) throw new Error(lipsyncData.error);
          }
        } catch {
          // Fall through to regular generation
        }
      }

      await generateVideo({
        prompt: prompt || "Portrait talking head video, natural expression",
        task: "image_to_video",
        resolution,
        duration,
        aspect_ratio: aspectRatio,
        fps,
        camera_motion: "static",
        generate_audio: generateAudio,
        model: videoModel,
        image_url: imageUrl,
        nicheId: selectedNiche?.id,
        templateId: selectedTemplate?.id,
      });
    } else if (mediaTab === "video") {
      const finalPrompt = selectedStyle
        ? `${prompt}, ${selectedStyle.promptSuffix}`
        : prompt;
      await generateVideo({
        prompt: finalPrompt,
        task: videoTask as "text_to_video" | "image_to_video",
        resolution,
        duration,
        aspect_ratio: aspectRatio,
        fps,
        camera_motion: cameraMotion,
        generate_audio: generateAudio,
        model: videoModel,
        image_url: videoTask === "image_to_video" ? imageUrl : undefined,
        nicheId: selectedNiche?.id,
        templateId: selectedTemplate?.id,
      });
    } else {
      await generatePhoto({
        prompt: photoPrompt,
        model: photoModel,
        width: photoWidth,
        height: photoHeight,
        num_outputs: photoCount,
        image_url: imageUrl || undefined,
        nicheId: selectedNiche?.id,
      });
    }
  }, [
    mediaTab, prompt, photoPrompt, videoTask, resolution, duration, aspectRatio, fps,
    cameraMotion, generateAudio, videoModel, imageUrl, photoModel, photoWidth, photoHeight,
    photoCount, selectedNiche, selectedTemplate, generateVideo, generatePhoto,
    voiceEnabled, voiceText, voiceConfig, lipSyncConfig, selectedStyle,
  ]);

  const currentPrompt = mediaTab === "photo" ? photoPrompt : prompt;
  const showImageUpload =
    mediaTab === "portrait" ||
    (mediaTab === "video" && videoTask === "image_to_video") ||
    mediaTab === "photo";

  const canGenerate = mediaTab === "portrait"
    ? imagePreview !== null
    : currentPrompt.trim().length > 0;

  const generateLabel =
    mediaTab === "portrait" ? "Generate Lip-Sync Video" :
    mediaTab === "video"    ? "Generate Video" :
                              "Generate Photo";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start">

      {/* ════════════════ LEFT PANEL — Controls ════════════════ */}
      <div className="space-y-4">

        {/* ── Page title ── */}
        <div className="mb-6">
          <h1 className="text-xl font-black tracking-tight">
            <span className="gradient-text">AI Generation</span>
            <span className="text-foreground"> Studio</span>
          </h1>
          <p className="text-xs text-muted mt-1">Configure and generate cinematic AI videos & photos</p>
        </div>

        {/* ── Media type tabs ── */}
        <div className="flex gap-1 p-1 bg-surface-2 rounded-2xl border border-border">
          {MEDIA_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setMediaTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                mediaTab === t.id
                  ? "bg-gradient-to-r from-accent to-accent-dim text-white shadow-md shadow-accent/20"
                  : "text-muted hover:text-foreground hover:bg-surface-3"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Portrait pipeline info ── */}
        {mediaTab === "portrait" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-3.5 bg-accent/5 border border-accent/25 rounded-xl"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded-md bg-accent/20 flex items-center justify-center">
                <IconLipSync />
              </div>
              <p className="text-xs font-bold text-accent">Portrait Lip-Sync Pipeline</p>
            </div>
            <p className="text-[10px] text-muted leading-relaxed">
              Upload a portrait image + enter text. The pipeline generates TTS audio,
              then animates the portrait with lip-sync via SadTalker or OmniHuman.
            </p>
          </motion.div>
        )}

        {/* ── Niche selector ── */}
        <div className="panel-section">
          <NicheSelector selected={selectedNiche?.id ?? null} onSelect={handleNicheSelect} />
        </div>

        {/* ── Template selector ── */}
        <AnimatePresence>
          {selectedNiche && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="panel-section">
                <TemplateSelector
                  nicheId={selectedNiche.id}
                  selectedId={selectedTemplate?.id ?? null}
                  onSelect={handleTemplateSelect}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Visual Style ── */}
        {mediaTab !== "photo" && (
          <div className="panel-section">
            <VisualStyleSelector
              selected={selectedStyle?.id ?? null}
              onSelect={setSelectedStyle}
            />
          </div>
        )}

        {/* ── Prompt textarea ── */}
        {mediaTab !== "portrait" && (
          <div className="panel-section space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Prompt</label>
              {selectedNiche && (
                <span className="text-[10px] text-muted flex items-center gap-1">
                  <span>{selectedNiche.icon}</span>
                  <span>{selectedNiche.name}</span>
                </span>
              )}
            </div>
            <textarea
              value={currentPrompt}
              onChange={(e) =>
                mediaTab === "video" ? setPrompt(e.target.value) : setPhotoPrompt(e.target.value)
              }
              placeholder={
                mediaTab === "video"
                  ? "Describe the cinematic video you want to generate..."
                  : "Describe the image you want to generate..."
              }
              className="input-cinema h-28 resize-none"
            />
            {selectedNiche && (
              <div className="flex flex-wrap gap-1.5">
                {selectedNiche.hashtags.slice(0, 4).map((h) => (
                  <Badge key={h} variant="accent">{h}</Badge>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Image upload ── */}
        {showImageUpload && (
          <div className="panel-section space-y-2">
            <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
              {mediaTab === "portrait" ? "Portrait Image (required)" : `Source Image ${mediaTab === "photo" ? "(optional)" : ""}`}
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
                imagePreview
                  ? "border-accent/30 bg-accent/5"
                  : "border-border hover:border-accent/50 hover:bg-accent/3"
              }`}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-h-44 mx-auto rounded-xl object-contain shadow-lg"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-muted">
                  <div className="w-10 h-10 rounded-xl bg-surface-3 border border-border flex items-center justify-center">
                    <IconUpload />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground/80">Click to upload</p>
                    <p className="text-xs text-muted mt-0.5">PNG, JPG, WebP</p>
                  </div>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            {imagePreview && (
              <button
                onClick={() => { setImagePreview(null); setImageUrl(""); }}
                className="text-xs text-error hover:text-error/80 transition-colors flex items-center gap-1"
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                Remove image
              </button>
            )}
          </div>
        )}

        {/* ── TTS Voice ── */}
        {(mediaTab === "portrait" || mediaTab === "video") && (
          <div className="space-y-2">
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                voiceEnabled
                  ? "bg-accent/10 border-accent/40 text-accent shadow-[0_0_16px_rgba(167,139,250,.1)]"
                  : "bg-surface-2 border-border text-muted hover:border-accent/30 hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="text-accent"><IconMic /></span>
                <span>TTS Voice</span>
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                voiceEnabled ? "bg-accent/20 text-accent" : "bg-surface-3 text-muted"
              }`}>
                {voiceEnabled ? "ON" : "OFF"}
              </span>
            </button>
            <AnimatePresence>
              {voiceEnabled && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <VoiceConfigPanel
                    voice={voiceConfig}
                    onChange={setVoiceConfig}
                    text={voiceText}
                    onTextChange={setVoiceText}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ── Lip-Sync Settings ── */}
        {mediaTab === "portrait" && (
          <div className="space-y-2">
            <button
              onClick={() => setLipSyncEnabled(!lipSyncEnabled)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                lipSyncEnabled
                  ? "bg-success/10 border-success/40 text-success"
                  : "bg-surface-2 border-border text-muted hover:border-success/30 hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={lipSyncEnabled ? "text-success" : "text-muted"}>
                  <IconLipSync />
                </span>
                <span>Lip-Sync Settings</span>
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                lipSyncEnabled ? "bg-success/20 text-success" : "bg-surface-3 text-muted"
              }`}>
                {lipSyncEnabled ? "ON" : "OFF"}
              </span>
            </button>
            <AnimatePresence>
              {lipSyncEnabled && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <LipSyncConfigPanel config={lipSyncConfig} onChange={setLipSyncConfig} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ── Media Controls ── */}
        <div className="panel-section">
          {mediaTab === "video" ? (
            <VideoControls
              videoModel={videoModel} setVideoModel={setVideoModel}
              videoTask={videoTask} setVideoTask={setVideoTask}
              resolution={resolution} setResolution={setResolution}
              duration={duration} setDuration={setDuration}
              aspectRatio={aspectRatio} setAspectRatio={setAspectRatio}
              fps={fps} setFps={setFps}
              cameraMotion={cameraMotion} setCameraMotion={setCameraMotion}
              generateAudio={generateAudio} setGenerateAudio={setGenerateAudio}
            />
          ) : mediaTab === "photo" ? (
            <PhotoControls
              photoModel={photoModel} setPhotoModel={setPhotoModel}
              photoWidth={photoWidth} setPhotoWidth={setPhotoWidth}
              photoHeight={photoHeight} setPhotoHeight={setPhotoHeight}
              photoCount={photoCount} setPhotoCount={setPhotoCount}
            />
          ) : null}
        </div>

        {/* ── Quick Text Overlay ── */}
        <div className="panel-section space-y-3">
          <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">
            Quick Text Overlay
          </label>
          <input
            type="text"
            value={overlayTitle}
            onChange={(e) => setOverlayTitle(e.target.value)}
            placeholder="Title overlay..."
            className="input-cinema"
          />
          <input
            type="text"
            value={overlaySubtitle}
            onChange={(e) => setOverlaySubtitle(e.target.value)}
            placeholder="Subtitle overlay..."
            className="input-cinema"
          />
        </div>

        {/* ── Generate button ── */}
        <motion.button
          whileHover={!isGenerating && canGenerate ? { scale: 1.01, y: -1 } : {}}
          whileTap={!isGenerating && canGenerate ? { scale: 0.99 } : {}}
          onClick={handleGenerate}
          disabled={isGenerating || !canGenerate}
          className={`w-full py-4 rounded-2xl font-black text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2.5 ${
            isGenerating || !canGenerate
              ? "bg-surface-2 border border-border text-muted cursor-not-allowed"
              : "btn-primary"
          } ${isGenerating ? "animate-pulse-glow" : ""}`}
        >
          {isGenerating ? (
            <>
              <IconSpinner />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <IconSpark />
              <span>{generateLabel}</span>
            </>
          )}
        </motion.button>

        {/* ── Progress ── */}
        {progress && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-4 py-3.5 bg-accent/5 border border-accent/25 rounded-xl space-y-2.5"
          >
            <div className="flex items-center gap-2.5">
              <IconSpinner />
              <span className="text-sm text-accent font-medium">{progress}</span>
            </div>
            <div className="progress-cinema">
              <div className="progress-cinema-fill" style={{ width: "65%" }} />
            </div>
          </motion.div>
        )}

        {/* ── Error ── */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4 py-3 bg-error/5 border border-error/25 rounded-xl text-sm text-error"
          >
            {error}
          </motion.div>
        )}
      </div>

      {/* ════════════════ RIGHT PANEL — Preview + Results ════════════════ */}
      <div className="space-y-8">

        {/* ── Preview ── */}
        <div className="panel-section">
          <VideoPreview
            imagePreview={imagePreview}
            overlayTitle={overlayTitle}
            overlaySubtitle={overlaySubtitle}
            aspectRatio={aspectRatio}
            voiceText={voiceEnabled ? voiceText : ""}
            voice={voiceEnabled ? voiceConfig : null}
            visualStyle={selectedStyle}
            prompt={currentPrompt}
          />
        </div>

        {/* ── Results ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-foreground">Results</h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-2 border border-border text-muted font-mono">
                {results.length}
              </span>
            </div>
            {results.length > 0 && (
              <button
                onClick={clearResults}
                className="text-xs text-muted hover:text-error transition-colors"
              >
                Clear all
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 border border-dashed border-border rounded-2xl bg-surface-1/30">
              <div className="w-10 h-10 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-4 opacity-50">
                <IconVideo />
              </div>
              <p className="text-sm text-muted font-medium">Results will appear here</p>
              <p className="text-xs text-muted/60 mt-1">Select a niche, configure and generate</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((result, i) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                  className="group relative bg-surface-2 rounded-2xl overflow-hidden border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-[0_0_24px_rgba(167,139,250,.12)]"
                >
                  {result.type === "video" ? (
                    <video
                      src={result.url}
                      controls
                      className={`w-full object-cover ${
                        result.aspectRatio === "9:16" ? "aspect-[9/16] max-h-80" : "aspect-video"
                      }`}
                    />
                  ) : (
                    <img
                      src={result.url}
                      alt={result.prompt}
                      loading="lazy"
                      className="w-full aspect-square object-cover"
                    />
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p className="text-[10px] text-white/60 line-clamp-2 mb-3 italic">
                        {result.prompt}
                      </p>
                      <div className="flex gap-2">
                        <a
                          href={result.url}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 glass rounded-xl text-[11px] text-white text-center hover:bg-white/15 transition-colors font-semibold"
                        >
                          Download
                        </a>
                        <button
                          onClick={() => navigator.clipboard.writeText(result.url)}
                          className="px-3 py-2 glass rounded-xl text-[11px] text-white hover:bg-white/15 transition-colors"
                        >
                          Copy URL
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <Badge variant={result.type === "video" ? "accent" : "success"}>
                      {result.type === "video" ? "VIDEO" : "PHOTO"}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
