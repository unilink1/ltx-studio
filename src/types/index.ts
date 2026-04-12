// ─── Generation Types ──────────────────────────────────────────────────────────

export type Tab =
  | "studio"
  | "gallery"
  | "templates"
  | "editor"
  | "stats"
  | "calendar";

export type VideoTask = "text_to_video" | "image_to_video" | "portrait_lipsync";
export type GenerationStatus = "idle" | "generating" | "succeeded" | "failed";
export type AspectRatio = "9:16" | "1:1" | "16:9";
export type VideoModel = "pro" | "fast";

export interface GenerationResult {
  id: string;
  type: "video" | "photo";
  url: string;
  prompt: string;
  timestamp: number;
  nicheId?: string;
  templateId?: string;
  aspectRatio?: AspectRatio;
  likes?: number;
  views?: number;
  format?: string;
  style?: string;
}

// ─── Voice / TTS Types ────────────────────────────────────────────────────────

export interface VoiceConfig {
  provider: "elevenlabs" | "openai" | "edge";
  voiceId: string;
  voiceName: string;
  pitch: number;    // -20 to +20
  speed: number;    // 0.5 to 2.0
  language: string;
}

export const VOICE_PRESETS: VoiceConfig[] = [
  { provider: "edge", voiceId: "fr-FR-DeniseNeural", voiceName: "Denise (FR, Femme)", pitch: 0, speed: 1.0, language: "fr" },
  { provider: "edge", voiceId: "fr-FR-HenriNeural", voiceName: "Henri (FR, Homme)", pitch: 0, speed: 1.0, language: "fr" },
  { provider: "edge", voiceId: "en-US-JennyNeural", voiceName: "Jenny (EN, Female)", pitch: 0, speed: 1.0, language: "en" },
  { provider: "edge", voiceId: "en-US-GuyNeural", voiceName: "Guy (EN, Male)", pitch: 0, speed: 1.0, language: "en" },
  { provider: "edge", voiceId: "es-ES-ElviraNeural", voiceName: "Elvira (ES, Mujer)", pitch: 0, speed: 1.0, language: "es" },
  { provider: "edge", voiceId: "de-DE-KatjaNeural", voiceName: "Katja (DE, Frau)", pitch: 0, speed: 1.0, language: "de" },
  { provider: "elevenlabs", voiceId: "21m00Tcm4TlvDq8ikWAM", voiceName: "Rachel (ElevenLabs)", pitch: 0, speed: 1.0, language: "en" },
  { provider: "elevenlabs", voiceId: "pNInz6obpgDQGcFmaJgB", voiceName: "Adam (ElevenLabs)", pitch: 0, speed: 1.0, language: "en" },
];

// ─── Lip-Sync Types ───────────────────────────────────────────────────────────

export type LipSyncModel = "sadtalker" | "omnihuman";

export interface LipSyncConfig {
  model: LipSyncModel;
  expressionScale: number;  // 0.0 to 2.0
  poseStyle: number;        // 0 to 46
  faceEnhance: boolean;
}

// ─── Visual Style Types ───────────────────────────────────────────────────────

export interface VisualStyle {
  id: string;
  name: string;
  description: string;
  gradient: string;
  promptSuffix: string;
}

export const VISUAL_STYLES: VisualStyle[] = [
  { id: "cinematic-dark", name: "Cinematic Dark", description: "Moody dark tones, dramatic lighting", gradient: "from-slate-900 to-black", promptSuffix: "cinematic dark mood, dramatic lighting, film grain" },
  { id: "neon-glow", name: "Neon Glow", description: "Vibrant neon colors, cyberpunk feel", gradient: "from-purple-900 to-pink-900", promptSuffix: "neon glow, cyberpunk aesthetic, vibrant colors" },
  { id: "minimal-clean", name: "Minimal Clean", description: "Clean white backgrounds, modern", gradient: "from-zinc-100 to-white", promptSuffix: "clean minimal background, modern aesthetic, professional" },
  { id: "warm-golden", name: "Warm Golden", description: "Warm golden hour light, luxurious", gradient: "from-amber-900 to-yellow-900", promptSuffix: "golden hour lighting, warm tones, luxurious feel" },
  { id: "tech-futuristic", name: "Tech Futuristic", description: "High-tech, holographic, sci-fi", gradient: "from-cyan-900 to-blue-900", promptSuffix: "futuristic holographic, high-tech, sci-fi atmosphere" },
  { id: "nature-organic", name: "Nature Organic", description: "Natural textures, earthy tones", gradient: "from-emerald-900 to-green-900", promptSuffix: "natural environment, organic textures, earthy tones" },
  { id: "retro-vintage", name: "Retro Vintage", description: "Vintage film aesthetic, retro vibes", gradient: "from-orange-900 to-red-900", promptSuffix: "vintage film aesthetic, retro color grading, nostalgic" },
  { id: "luxury-elegant", name: "Luxury Elegant", description: "Premium, high-end, sophisticated", gradient: "from-zinc-900 to-neutral-900", promptSuffix: "luxury aesthetic, elegant composition, premium quality" },
];

// ─── Ebook Types ──────────────────────────────────────────────────────────────

export interface Ebook {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  coverColor: string;
  buyUrl: string;
  downloads: number;
  pages: number;
  features: string[];
}

// ─── Niche Types ───────────────────────────────────────────────────────────────

export interface Niche {
  id: string;
  name: string;
  description: string;
  color: string;
  colorFrom: string;
  colorTo: string;
  icon: string;
  defaultPrompt: string;
  visualStyle: string;
  hashtags: string[];
}

// ─── Template Types ────────────────────────────────────────────────────────────

export interface Template {
  id: string;
  nicheId: string;
  title: string;
  prompt: string;
  visualStyle: string;
  duration: number;
  format: AspectRatio;
  music: string;
  tags: string[];
  voiceText?: string;
}

// ─── Text Overlay Types ───────────────────────────────────────────────────────

export interface TextOverlay {
  id: string;
  text: string;
  x: number;         // 0-100 percentage
  y: number;         // 0-100 percentage
  fontSize: number;   // px
  fontFamily: string;
  color: string;
  bgColor: string;
  bgOpacity: number;
  startTime: number;  // seconds
  endTime: number;    // seconds
  animation: "none" | "fade-in" | "slide-up" | "typewriter" | "scale";
}

export const FONT_FAMILIES = [
  "Inter", "Playfair Display", "Montserrat", "Oswald", "Roboto Mono",
  "Bebas Neue", "Space Grotesk", "DM Sans",
];

// ─── Stats Types ───────────────────────────────────────────────────────────────

export interface VideoStat {
  id: string;
  title: string;
  views: number;
  likes: number;
  shares: number;
  niche: string;
  date: string;
}

export interface NicheStat {
  name: string;
  engagement: number;
  videos: number;
  avgLikes: number;
}

export interface PeriodStat {
  date: string;
  likes: number;
  shares: number;
  views: number;
}

export interface ApiUsageStat {
  date: string;
  videoGenerations: number;
  photoGenerations: number;
  ttsRequests: number;
  lipSyncRequests: number;
  cost: number;
}

// ─── Calendar Types ────────────────────────────────────────────────────────────

export type Platform = "tiktok" | "instagram" | "youtube";

export interface ScheduledPost {
  id: string;
  title: string;
  platform: Platform;
  date: string;
  time: string;
  nicheId?: string;
  status: "scheduled" | "published" | "draft";
  videoUrl?: string;
  formats?: AspectRatio[];
}

// ─── Carousel Types ────────────────────────────────────────────────────────────

export interface CarouselSlide {
  id: string;
  text: string;
  subtext?: string;
  bgColor: string;
  textColor: string;
  fontSize: "sm" | "md" | "lg" | "xl";
}

export interface Carousel {
  id: string;
  title: string;
  slides: CarouselSlide[];
  createdAt: number;
}
