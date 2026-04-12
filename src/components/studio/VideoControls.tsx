"use client";

import { Select } from "@/components/ui/Select";
import { Toggle } from "@/components/ui/Toggle";
import type { VideoModel, VideoTask, AspectRatio } from "@/types";

interface VideoControlsProps {
  videoModel: VideoModel;
  setVideoModel: (v: VideoModel) => void;
  videoTask: VideoTask;
  setVideoTask: (v: VideoTask) => void;
  resolution: string;
  setResolution: (v: string) => void;
  duration: number;
  setDuration: (v: number) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (v: AspectRatio) => void;
  fps: number;
  setFps: (v: number) => void;
  cameraMotion: string;
  setCameraMotion: (v: string) => void;
  generateAudio: boolean;
  setGenerateAudio: (v: boolean) => void;
}

export function VideoControls({
  videoModel, setVideoModel,
  videoTask, setVideoTask,
  resolution, setResolution,
  duration, setDuration,
  aspectRatio, setAspectRatio,
  fps, setFps,
  cameraMotion, setCameraMotion,
  generateAudio, setGenerateAudio,
}: VideoControlsProps) {
  return (
    <div className="space-y-4">
      <p className="text-[11px] font-semibold text-muted uppercase tracking-wide">Video Settings</p>

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Model"
          value={videoModel}
          onChange={(v) => setVideoModel(v as VideoModel)}
          options={[
            { value: "pro",  label: "LTX Pro" },
            { value: "fast", label: "LTX Fast" },
          ]}
        />
        <Select
          label="Task"
          value={videoTask}
          onChange={(v) => setVideoTask(v as VideoTask)}
          options={[
            { value: "text_to_video",  label: "Text → Video" },
            { value: "image_to_video", label: "Image → Video" },
          ]}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Resolution"
          value={resolution}
          onChange={setResolution}
          options={[
            { value: "1080p", label: "1080p HD" },
            { value: "2k",    label: "2K" },
            { value: "4k",    label: "4K UHD" },
          ]}
        />
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-muted uppercase tracking-wide">Duration</label>
            <span className="text-[10px] font-mono text-accent">{duration}s</span>
          </div>
          <input
            type="range" min={6} max={20} step={2} value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full accent-[#a78bfa] mt-3"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Format"
          value={aspectRatio}
          onChange={(v) => setAspectRatio(v as AspectRatio)}
          options={[
            { value: "9:16", label: "9:16 TikTok" },
            { value: "1:1",  label: "1:1 Instagram" },
            { value: "16:9", label: "16:9 YouTube" },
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

      <Select
        label="Camera Motion"
        value={cameraMotion}
        onChange={setCameraMotion}
        options={[
          { value: "none",        label: "None" },
          { value: "static",      label: "Static" },
          { value: "dolly_in",    label: "Dolly In" },
          { value: "dolly_out",   label: "Dolly Out" },
          { value: "dolly_left",  label: "Dolly Left" },
          { value: "dolly_right", label: "Dolly Right" },
          { value: "jib_up",      label: "Jib Up" },
          { value: "jib_down",    label: "Jib Down" },
          { value: "focus_shift", label: "Focus Shift" },
        ]}
      />

      <Toggle label="Generate Audio" value={generateAudio} onChange={setGenerateAudio} />
    </div>
  );
}
