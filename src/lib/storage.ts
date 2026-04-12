import type { GenerationResult, ScheduledPost, Carousel } from "@/types";

const KEYS = {
  GALLERY: "elles_sombres_gallery",
  CALENDAR: "elles_sombres_calendar",
  CAROUSELS: "elles_sombres_carousels",
} as const;

// ─── Gallery ──────────────────────────────────────────────────────────────────

export function getGallery(): GenerationResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.GALLERY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveToGallery(result: GenerationResult): void {
  if (typeof window === "undefined") return;
  const gallery = getGallery();
  const updated = [result, ...gallery];
  localStorage.setItem(KEYS.GALLERY, JSON.stringify(updated));
}

export function saveResultsToGallery(results: GenerationResult[]): void {
  if (typeof window === "undefined") return;
  const gallery = getGallery();
  const updated = [...results, ...gallery];
  localStorage.setItem(KEYS.GALLERY, JSON.stringify(updated));
}

export function deleteFromGallery(id: string): void {
  if (typeof window === "undefined") return;
  const gallery = getGallery().filter((r) => r.id !== id);
  localStorage.setItem(KEYS.GALLERY, JSON.stringify(gallery));
}

export function clearGallery(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.GALLERY);
}

// ─── Calendar ─────────────────────────────────────────────────────────────────

export function getScheduledPosts(): ScheduledPost[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.CALENDAR);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveScheduledPost(post: ScheduledPost): void {
  if (typeof window === "undefined") return;
  const posts = getScheduledPosts();
  const existing = posts.findIndex((p) => p.id === post.id);
  if (existing >= 0) {
    posts[existing] = post;
  } else {
    posts.push(post);
  }
  localStorage.setItem(KEYS.CALENDAR, JSON.stringify(posts));
}

export function deleteScheduledPost(id: string): void {
  if (typeof window === "undefined") return;
  const posts = getScheduledPosts().filter((p) => p.id !== id);
  localStorage.setItem(KEYS.CALENDAR, JSON.stringify(posts));
}

// ─── Carousels ────────────────────────────────────────────────────────────────

export function getCarousels(): Carousel[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.CAROUSELS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCarousel(carousel: Carousel): void {
  if (typeof window === "undefined") return;
  const carousels = getCarousels();
  const existing = carousels.findIndex((c) => c.id === carousel.id);
  if (existing >= 0) {
    carousels[existing] = carousel;
  } else {
    carousels.push(carousel);
  }
  localStorage.setItem(KEYS.CAROUSELS, JSON.stringify(carousels));
}

export function deleteCarousel(id: string): void {
  if (typeof window === "undefined") return;
  const carousels = getCarousels().filter((c) => c.id !== id);
  localStorage.setItem(KEYS.CAROUSELS, JSON.stringify(carousels));
}
