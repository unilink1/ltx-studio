// ─── Generation Types ──────────────────────────────────────────────────────────

export type Tab =
  | "studio"
  | "gallery"
  | "templates"
  | "ebooks"
  | "stats"
  | "calendar";

export type VideoTask = "text_to_video" | "image_to_video";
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
}

// ─── Niche Types ───────────────────────────────────────────────────────────────

export interface Niche {
  id: string;
  name: string;
  description: string;
  color: string; // CSS gradient
  colorFrom: string;
  colorTo: string;
  icon: string; // emoji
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
  duration: number; // seconds
  format: AspectRatio;
  music: string;
  tags: string[];
}

// ─── Ebook Types ───────────────────────────────────────────────────────────────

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

// ─── Calendar Types ────────────────────────────────────────────────────────────

export type Platform = "tiktok" | "instagram" | "youtube";

export interface ScheduledPost {
  id: string;
  title: string;
  platform: Platform;
  date: string; // ISO date string
  time: string; // HH:MM
  nicheId?: string;
  status: "scheduled" | "published" | "draft";
  videoUrl?: string;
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
