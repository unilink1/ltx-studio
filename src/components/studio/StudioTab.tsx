"use client";

import { useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useGeneration } from "@/hooks/useGeneration";
import { NicheSelector } from "./NicheSelector";
import { TemplateSelector } from "./TemplateSelector";
import { VideoControls } from "./VideoControls";
import { PhotoControls } from "./PhotoControls";
import { TextOverlayEditor } from "./TextOverlayEditor";
import { Badge } from "@/components/ui/Badge";
import type { Niche, Template, VideoModel, VideoTask, AspectRatio } from "@/types";

type MediaTab = "video" | "photo";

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

  const { status, progress, error, results, isGenerating, generateVideo, generatePhoto, clearResults } =
    useGeneration();

  const handleNicheSelect = useCallback((niche: Niche) => {
    setSelectedNiche(niche);
    setSelectedTemplate(null);
    const currentPrompt = mediaTab === "video" ? prompt : photoPrompt;
    if (!currentPrompt.trim()) {
      if (mediaTab === "video") setPrompt(niche.defaultPrompt);
      else setPhotoPrompt(niche.defaultPrompt);
    }
  }, [mediaTab, prompt, photoPrompt]);

  const handleTemplateSelect = useCallback((tpl: Template) => {
    setSelectedTemplate(tpl);
    setPrompt(tpl.prompt);
    setDuration(tpl.duration);
    setAspectRatio(tpl.format);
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
    if (mediaTab === "video") {
      await generateVideo({
        prompt,
        task: videoTask,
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
  ]);

  const currentPrompt = mediaTab === "video" ? prompt : photoPrompt;
  const showImageUpload = (mediaTab === "video" && videoTask === "image_to_video") || mediaTab === "photo";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8">
      {/* Left Panel */}
      <div className="space-y-5">
        {/* Media tab switch */}
        <div className="flex gap-1 p-1 bg-card rounded-xl">
          {(["video", "photo"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setMediaTab(t)}
              className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                mediaTab === t
                  ? "bg-accent text-white shadow-lg shadow-accent/25"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {t === "video" ? "🎬 Vidéo" : "📸 Photo"}
            </button>
          ))}
        </div>

        {/* Niche selector */}
        <NicheSelector selected={selectedNiche?.id ?? null} onSelect={handleNicheSelect} />

        {/* Template selector */}
        {selectedNiche && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <TemplateSelector
              nicheId={selectedNiche.id}
              selectedId={selectedTemplate?.id ?? null}
              onSelect={handleTemplateSelect}
            />
          </motion.div>
        )}

        {/* Prompt */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted">Prompt</label>
            {selectedNiche && (
              <span className="text-[10px] text-muted">
                {selectedNiche.icon} {selectedNiche.name}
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
                ? "Décris la vidéo que tu veux générer..."
                : "Décris l'image que tu veux générer..."
            }
            className="w-full h-28 bg-card border border-border rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 placeholder:text-muted/50 transition-all"
          />
          {selectedNiche && (
            <div className="flex flex-wrap gap-1">
              {selectedNiche.hashtags.slice(0, 4).map((h) => (
                <Badge key={h} variant="accent">{h}</Badge>
              ))}
            </div>
          )}
        </div>

        {/* Image upload */}
        {showImageUpload && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted">
              Image source {mediaTab === "photo" && "(optionnel)"}
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-accent/50 transition-colors"
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="max-h-40 mx-auto rounded-lg object-contain" />
              ) : (
                <div className="text-muted text-sm">
                  <p className="font-medium">Cliquer pour uploader</p>
                  <p className="text-xs mt-1">PNG, JPG, WebP</p>
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            {imagePreview && (
              <button onClick={() => { setImagePreview(null); setImageUrl(""); }} className="text-xs text-error hover:underline">
                Supprimer l&apos;image
              </button>
            )}
          </div>
        )}

        {/* Controls */}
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
        ) : (
          <PhotoControls
            photoModel={photoModel} setPhotoModel={setPhotoModel}
            photoWidth={photoWidth} setPhotoWidth={setPhotoWidth}
            photoHeight={photoHeight} setPhotoHeight={setPhotoHeight}
            photoCount={photoCount} setPhotoCount={setPhotoCount}
          />
        )}

        {/* Text overlay */}
        <TextOverlayEditor
          title={overlayTitle} setTitle={setOverlayTitle}
          subtitle={overlaySubtitle} setSubtitle={setOverlaySubtitle}
        />

        {/* Generate button */}
        <motion.button
          whileHover={{ scale: isGenerating || !currentPrompt.trim() ? 1 : 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleGenerate}
          disabled={isGenerating || !currentPrompt.trim()}
          className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
            isGenerating || !currentPrompt.trim()
              ? "bg-card text-muted cursor-not-allowed"
              : "bg-gradient-to-r from-accent to-[#D4AF37] text-white shadow-lg shadow-accent/25 hover:shadow-accent/40"
          } ${isGenerating ? "animate-pulse-glow" : ""}`}
        >
          {isGenerating
            ? "⏳ Génération en cours..."
            : mediaTab === "video"
            ? "✨ Générer la vidéo"
            : "✨ Générer la photo"}
        </motion.button>

        {/* Progress */}
        {progress && (
          <div className="flex items-center gap-3 px-4 py-3 bg-accent/5 border border-accent/20 rounded-xl">
            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin shrink-0" />
            <span className="text-sm text-accent">{progress}</span>
          </div>
        )}

        {error && (
          <div className="px-4 py-3 bg-error/5 border border-error/20 rounded-xl text-sm text-error">
            {error}
          </div>
        )}
      </div>

      {/* Right Panel — Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium text-muted">Résultats ({results.length})</h2>
          {results.length > 0 && (
            <button onClick={clearResults} className="text-xs text-muted hover:text-error transition-colors">
              Tout effacer
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-80 border border-dashed border-border rounded-2xl">
            <div className="text-4xl mb-4">🎬</div>
            <p className="text-sm text-muted">Les résultats apparaîtront ici</p>
            <p className="text-xs text-muted/60 mt-1">Sélectionne une niche, un template et génère</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((result, i) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all"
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
                    className="w-full aspect-square object-cover"
                  />
                )}

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-xs text-white/70 line-clamp-2 mb-3">{result.prompt}</p>
                    <div className="flex gap-2">
                      <a
                        href={result.url}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-xs text-white text-center hover:bg-white/20 transition-colors"
                      >
                        ⬇ Télécharger
                      </a>
                      <button
                        onClick={() => navigator.clipboard.writeText(result.url)}
                        className="px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-xs text-white hover:bg-white/20 transition-colors"
                      >
                        🔗 URL
                      </button>
                    </div>
                  </div>
                </div>

                {/* Type badge */}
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
  );
}
