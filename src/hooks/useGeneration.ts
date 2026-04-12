"use client";

import { useState, useCallback, useRef } from "react";
import type { GenerationResult, GenerationStatus } from "@/types";
import { saveResultsToGallery } from "@/lib/storage";
import { generateId } from "@/lib/utils";

interface VideoParams {
  prompt: string;
  task: "text_to_video" | "image_to_video";
  resolution: string;
  duration: number;
  aspect_ratio: string;
  fps: number;
  camera_motion: string;
  generate_audio: boolean;
  model: "pro" | "fast";
  image_url?: string;
  nicheId?: string;
  templateId?: string;
}

interface PhotoParams {
  prompt: string;
  model: string;
  width: number;
  height: number;
  num_outputs: number;
  image_url?: string;
  nicheId?: string;
}

export function useGeneration() {
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [results, setResults] = useState<GenerationResult[]>([]);
  const abortRef = useRef(false);

  const pollPrediction = useCallback(
    async (
      id: string,
      type: "video" | "photo",
      prompt: string,
      meta?: { nicheId?: string; templateId?: string; aspectRatio?: string }
    ) => {
      abortRef.current = false;
      let attempts = 0;
      const maxAttempts = 300;

      while (attempts < maxAttempts) {
        if (abortRef.current) return;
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
                id: generateId(),
                type,
                url,
                prompt,
                timestamp: Date.now(),
                nicheId: meta?.nicheId,
                templateId: meta?.templateId,
                aspectRatio: meta?.aspectRatio as GenerationResult["aspectRatio"],
                likes: 0,
                views: 0,
              }));

            setResults((prev) => [...newResults, ...prev]);
            saveResultsToGallery(newResults);
            setStatus("succeeded");
            setProgress("");
            return;
          }

          if (data.status === "failed") {
            setError(data.error || "La génération a échoué");
            setStatus("failed");
            setProgress("");
            return;
          }

          const elapsed = attempts * 2;
          setProgress(
            `Génération en cours... ${elapsed}s ${
              data.status === "processing" ? "(traitement)" : "(file d'attente)"
            }`
          );
        } catch {
          // Network error — keep polling
        }
      }

      setError("Timeout — la génération a pris trop de temps");
      setStatus("failed");
    },
    []
  );

  const generateVideo = useCallback(
    async (params: VideoParams) => {
      setError("");
      setStatus("generating");
      setProgress("Envoi de la requête...");

      try {
        const res = await fetch("/api/generate-video", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setProgress("Génération en cours...");
        pollPrediction(data.id, "video", params.prompt, {
          nicheId: params.nicheId,
          templateId: params.templateId,
          aspectRatio: params.aspect_ratio,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Erreur inconnue";
        setError(message);
        setStatus("failed");
        setProgress("");
      }
    },
    [pollPrediction]
  );

  const generatePhoto = useCallback(
    async (params: PhotoParams) => {
      setError("");
      setStatus("generating");
      setProgress("Envoi de la requête...");

      try {
        const res = await fetch("/api/generate-photo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(params),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setProgress("Génération en cours...");
        pollPrediction(data.id, "photo", params.prompt, {
          nicheId: params.nicheId,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Erreur inconnue";
        setError(message);
        setStatus("failed");
        setProgress("");
      }
    },
    [pollPrediction]
  );

  const clearResults = useCallback(() => setResults([]), []);

  return {
    status,
    progress,
    error,
    results,
    isGenerating: status === "generating",
    generateVideo,
    generatePhoto,
    clearResults,
    setResults,
  };
}
