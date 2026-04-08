"use client";

import { useState, useCallback, useRef } from "react";

type Tab = "video" | "photo";
type VideoTask = "text_to_video" | "image_to_video";
type Status = "idle" | "generating" | "succeeded" | "failed";

interface GenerationResult {
  id: string;
  type: "video" | "photo";
  url: string;
  prompt: string;
  timestamp: number;
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("video");

  // Video settings
  const [videoTask, setVideoTask] = useState<VideoTask>("text_to_video");
  const [videoModel, setVideoModel] = useState<"pro" | "fast">("pro");
  const [prompt, setPrompt] = useState("");
  const [resolution, setResolution] = useState("1080p");
  const [duration, setDuration] = useState(6);
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [fps, setFps] = useState(25);
  const [cameraMotion, setCameraMotion] = useState("none");
  const [generateAudio, setGenerateAudio] = useState(true);

  // Photo settings
  const [photoModel, setPhotoModel] = useState("flux-schnell");
  const [photoPrompt, setPhotoPrompt] = useState("");
  const [photoWidth, setPhotoWidth] = useState(1024);
  const [photoHeight, setPhotoHeight] = useState(1024);
  const [photoCount, setPhotoCount] = useState(1);

  // Shared
  const [imageUrl, setImageUrl] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState("");
  const [results, setResults] = useState<GenerationResult[]>([]);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        setImageUrl(dataUrl);
      };
      reader.readAsDataURL(file);
    },
    []
  );

  const pollPrediction = useCallback(
    async (id: string, type: "video" | "photo") => {
      const currentPrompt = type === "video" ? prompt : photoPrompt;
      let attempts = 0;
      const maxAttempts = 300; // 10 minutes max

      while (attempts < maxAttempts) {
        await new Promise((r) => setTimeout(r, 2000));
        attempts++;

        try {
          const res = await fetch(`/api/status/${id}`);
          const data = await res.json();

          if (data.status === "succeeded") {
            const output = data.output;
            const urls: string[] = Array.isArray(output) ? output : [output];

            const newResults: GenerationResult[] = urls
              .filter(Boolean)
              .map((url: string) => ({
                id: `${id}-${Math.random().toString(36).slice(2, 8)}`,
                type,
                url,
                prompt: currentPrompt,
                timestamp: Date.now(),
              }));

            setResults((prev) => [...newResults, ...prev]);
            setStatus("succeeded");
            setProgress("");
            return;
          }

          if (data.status === "failed") {
            setError(data.error || "La generation a echoue");
            setStatus("failed");
            setProgress("");
            return;
          }

          // Still processing
          const elapsed = attempts * 2;
          setProgress(
            `Generation en cours... ${elapsed}s ${data.status === "processing" ? "(traitement)" : "(file d'attente)"}`
          );
        } catch {
          // Network error, keep polling
        }
      }

      setError("Timeout — la generation a pris trop de temps");
      setStatus("failed");
    },
    [prompt, photoPrompt]
  );

  const handleGenerate = useCallback(async () => {
    setError("");
    setStatus("generating");
    setProgress("Envoi de la requete...");

    try {
      if (tab === "video") {
        const res = await fetch("/api/generate-video", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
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
          }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setProgress("Generation en cours...");
        pollPrediction(data.id, "video");
      } else {
        const res = await fetch("/api/generate-photo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: photoPrompt,
            model: photoModel,
            width: photoWidth,
            height: photoHeight,
            num_outputs: photoCount,
            image_url: imageUrl || undefined,
          }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setProgress("Generation en cours...");
        pollPrediction(data.id, "photo");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      setError(message);
      setStatus("failed");
      setProgress("");
    }
  }, [
    tab,
    prompt,
    videoTask,
    resolution,
    duration,
    aspectRatio,
    fps,
    cameraMotion,
    generateAudio,
    videoModel,
    imageUrl,
    photoPrompt,
    photoModel,
    photoWidth,
    photoHeight,
    photoCount,
    pollPrediction,
  ]);

  const isGenerating = status === "generating";
  const currentPrompt = tab === "video" ? prompt : photoPrompt;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-accent"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold tracking-tight">
              LTX Studio
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-mono">
              v2.3
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="w-2 h-2 rounded-full bg-success" />
            Replicate API
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8">
          {/* Left Panel — Controls */}
          <div className="space-y-6">
            {/* Tab Switch */}
            <div className="flex gap-1 p-1 bg-card rounded-xl">
              <button
                onClick={() => setTab("video")}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  tab === "video"
                    ? "bg-accent text-white shadow-lg shadow-accent/25"
                    : "text-muted hover:text-foreground"
                }`}
              >
                Video
              </button>
              <button
                onClick={() => setTab("photo")}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  tab === "photo"
                    ? "bg-accent text-white shadow-lg shadow-accent/25"
                    : "text-muted hover:text-foreground"
                }`}
              >
                Photo
              </button>
            </div>

            {/* Prompt */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted">Prompt</label>
              <textarea
                value={currentPrompt}
                onChange={(e) =>
                  tab === "video"
                    ? setPrompt(e.target.value)
                    : setPhotoPrompt(e.target.value)
                }
                placeholder={
                  tab === "video"
                    ? "Decris la video que tu veux generer..."
                    : "Decris l'image que tu veux generer..."
                }
                className="w-full h-28 bg-card border border-border rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 placeholder:text-muted/50 transition-all"
              />
            </div>

            {/* Image Upload */}
            {(tab === "video" && videoTask === "image_to_video") ||
            tab === "photo" ? (
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted">
                  Image source {tab === "photo" && "(optionnel)"}
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-accent/50 transition-colors"
                >
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-40 mx-auto rounded-lg object-contain"
                    />
                  ) : (
                    <div className="text-muted text-sm">
                      <p className="font-medium">Cliquer pour uploader</p>
                      <p className="text-xs mt-1">PNG, JPG, WebP</p>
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
                    onClick={() => {
                      setImagePreview(null);
                      setImageUrl("");
                    }}
                    className="text-xs text-error hover:underline"
                  >
                    Supprimer l&apos;image
                  </button>
                )}
              </div>
            ) : null}

            {/* Video Controls */}
            {tab === "video" && (
              <div className="space-y-4">
                {/* Model + Task */}
                <div className="grid grid-cols-2 gap-3">
                  <Select
                    label="Modele"
                    value={videoModel}
                    onChange={(v) => setVideoModel(v as "pro" | "fast")}
                    options={[
                      { value: "pro", label: "LTX Pro" },
                      { value: "fast", label: "LTX Fast" },
                    ]}
                  />
                  <Select
                    label="Tache"
                    value={videoTask}
                    onChange={(v) => setVideoTask(v as VideoTask)}
                    options={[
                      { value: "text_to_video", label: "Texte → Video" },
                      { value: "image_to_video", label: "Image → Video" },
                    ]}
                  />
                </div>

                {/* Resolution + Duration */}
                <div className="grid grid-cols-2 gap-3">
                  <Select
                    label="Resolution"
                    value={resolution}
                    onChange={setResolution}
                    options={[
                      { value: "1080p", label: "1080p" },
                      { value: "2k", label: "2K" },
                      { value: "4k", label: "4K" },
                    ]}
                  />
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted">
                      Duree: {duration}s
                    </label>
                    <input
                      type="range"
                      min={6}
                      max={20}
                      step={2}
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      className="w-full accent-accent"
                    />
                  </div>
                </div>

                {/* Aspect + FPS */}
                <div className="grid grid-cols-2 gap-3">
                  <Select
                    label="Format"
                    value={aspectRatio}
                    onChange={setAspectRatio}
                    options={[
                      { value: "16:9", label: "16:9 Paysage" },
                      { value: "9:16", label: "9:16 Portrait" },
                    ]}
                  />
                  <Select
                    label="FPS"
                    value={String(fps)}
                    onChange={(v) => setFps(Number(v))}
                    options={[
                      { value: "24", label: "24 fps" },
                      { value: "25", label: "25 fps" },
                      { value: "48", label: "48 fps" },
                      { value: "50", label: "50 fps" },
                    ]}
                  />
                </div>

                {/* Camera Motion */}
                <Select
                  label="Mouvement camera"
                  value={cameraMotion}
                  onChange={setCameraMotion}
                  options={[
                    { value: "none", label: "Aucun" },
                    { value: "static", label: "Statique" },
                    { value: "dolly_in", label: "Dolly In" },
                    { value: "dolly_out", label: "Dolly Out" },
                    { value: "dolly_left", label: "Dolly Left" },
                    { value: "dolly_right", label: "Dolly Right" },
                    { value: "jib_up", label: "Jib Up" },
                    { value: "jib_down", label: "Jib Down" },
                    { value: "focus_shift", label: "Focus Shift" },
                  ]}
                />

                {/* Audio toggle */}
                <div className="flex items-center justify-between px-4 py-3 bg-card rounded-xl">
                  <span className="text-sm">Generer audio</span>
                  <button
                    onClick={() => setGenerateAudio(!generateAudio)}
                    className={`w-10 h-6 rounded-full transition-colors ${
                      generateAudio ? "bg-accent" : "bg-border"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform mx-1 ${
                        generateAudio ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            )}

            {/* Photo Controls */}
            {tab === "photo" && (
              <div className="space-y-4">
                <Select
                  label="Modele"
                  value={photoModel}
                  onChange={setPhotoModel}
                  options={[
                    { value: "flux-schnell", label: "FLUX Schnell (rapide)" },
                    { value: "flux-dev", label: "FLUX Dev (qualite)" },
                    { value: "flux-pro", label: "FLUX 1.1 Pro (premium)" },
                    {
                      value: "sdxl-lightning",
                      label: "SDXL Lightning (ultra rapide)",
                    },
                  ]}
                />

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted">
                      Largeur
                    </label>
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
                    <label className="text-xs font-medium text-muted">
                      Hauteur
                    </label>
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
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !currentPrompt.trim()}
              className={`w-full py-3.5 rounded-xl font-medium text-sm transition-all ${
                isGenerating || !currentPrompt.trim()
                  ? "bg-card text-muted cursor-not-allowed"
                  : "bg-accent hover:bg-accent-hover text-white shadow-lg shadow-accent/25 hover:shadow-accent/40"
              } ${isGenerating ? "animate-pulse-glow" : ""}`}
            >
              {isGenerating
                ? "Generation en cours..."
                : tab === "video"
                  ? "Generer la video"
                  : "Generer la photo"}
            </button>

            {/* Status */}
            {progress && (
              <div className="flex items-center gap-3 px-4 py-3 bg-accent/5 border border-accent/20 rounded-xl">
                <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                <span className="text-sm text-accent">{progress}</span>
              </div>
            )}

            {error && (
              <div className="px-4 py-3 bg-error/5 border border-error/20 rounded-xl text-sm text-error">
                {error}
              </div>
            )}
          </div>

          {/* Right Panel — Gallery */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-muted">
                Resultats ({results.length})
              </h2>
              {results.length > 0 && (
                <button
                  onClick={() => setResults([])}
                  className="text-xs text-muted hover:text-error transition-colors"
                >
                  Tout effacer
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-80 border border-dashed border-border rounded-2xl">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-border mb-4"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="2"
                    ry="2"
                  />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                <p className="text-sm text-muted">
                  Les resultats apparaitront ici
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((result, i) => (
                  <div
                    key={result.id}
                    className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all animate-fade-in"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    {result.type === "video" ? (
                      <video
                        src={result.url}
                        controls
                        className="w-full aspect-video object-cover"
                      />
                    ) : (
                      <img
                        src={result.url}
                        alt={result.prompt}
                        className="w-full aspect-square object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-xs text-white/70 line-clamp-2 mb-3">
                          {result.prompt}
                        </p>
                        <div className="flex gap-2">
                          <a
                            href={result.url}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-xs text-white text-center hover:bg-white/20 transition-colors"
                          >
                            Telecharger
                          </a>
                          <button
                            onClick={() =>
                              navigator.clipboard.writeText(result.url)
                            }
                            className="px-3 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-xs text-white hover:bg-white/20 transition-colors"
                          >
                            Copier URL
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[10px] font-mono px-2 py-1 rounded-md backdrop-blur-sm ${
                          result.type === "video"
                            ? "bg-accent/20 text-accent"
                            : "bg-success/20 text-success"
                        }`}
                      >
                        {result.type === "video" ? "VIDEO" : "PHOTO"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Reusable Select component
function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent/50 appearance-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
