import type { VideoStat, NicheStat, PeriodStat, ApiUsageStat } from "@/types";

export const VIDEO_STATS: VideoStat[] = [
  { id: "v1", title: "Bitcoin Price Analysis Today", views: 224500, likes: 18930, shares: 4341, niche: "Crypto & Web3", date: "2026-04-01" },
  { id: "v2", title: "5-Minute Morning Workout", views: 198200, likes: 17654, shares: 3987, niche: "Fitness & Health", date: "2026-04-02" },
  { id: "v3", title: "Glass Skin Routine", views: 287300, likes: 25420, shares: 6567, niche: "Beauty & Skincare", date: "2026-04-03" },
  { id: "v4", title: "AI Tools You Need in 2026", views: 343200, likes: 31230, shares: 8210, niche: "Tech & Gadgets", date: "2026-04-04" },
  { id: "v5", title: "Your Morning Mindset", views: 176500, likes: 16543, shares: 3654, niche: "Motivation & Mindset", date: "2026-04-06" },
  { id: "v6", title: "Top 10 Games This Month", views: 411400, likes: 38900, shares: 9432, niche: "Gaming", date: "2026-04-07" },
  { id: "v7", title: "Hidden Gem Destination", views: 193400, likes: 18120, shares: 4098, niche: "Travel & Adventure", date: "2026-04-08" },
  { id: "v8", title: "Side Hustle Ideas", views: 356700, likes: 32340, shares: 7789, niche: "Business & Entrepreneurship", date: "2026-04-10" },
];

export const NICHE_STATS: NicheStat[] = [
  { name: "Crypto", engagement: 87, videos: 12, avgLikes: 18200 },
  { name: "Fitness", engagement: 92, videos: 18, avgLikes: 17100 },
  { name: "Beauty", engagement: 95, videos: 14, avgLikes: 25400 },
  { name: "Tech", engagement: 89, videos: 22, avgLikes: 31200 },
  { name: "News", engagement: 78, videos: 8, avgLikes: 12300 },
  { name: "Gaming", engagement: 96, videos: 26, avgLikes: 38900 },
  { name: "Food", engagement: 91, videos: 16, avgLikes: 21500 },
  { name: "Travel", engagement: 88, videos: 10, avgLikes: 18100 },
];

export const PERIOD_STATS: PeriodStat[] = [
  { date: "Mar 1", likes: 22400, shares: 5200, views: 245000 },
  { date: "Mar 8", likes: 28600, shares: 6100, views: 289000 },
  { date: "Mar 15", likes: 25200, shares: 5600, views: 262000 },
  { date: "Mar 22", likes: 34900, shares: 8200, views: 423000 },
  { date: "Mar 29", likes: 42300, shares: 10100, views: 567000 },
  { date: "Apr 5", likes: 48600, shares: 12400, views: 612000 },
  { date: "Apr 12", likes: 55200, shares: 15100, views: 787000 },
];

export const API_USAGE_STATS: ApiUsageStat[] = [
  { date: "Apr 6", videoGenerations: 12, photoGenerations: 8, ttsRequests: 15, lipSyncRequests: 6, cost: 4.80 },
  { date: "Apr 7", videoGenerations: 18, photoGenerations: 12, ttsRequests: 22, lipSyncRequests: 10, cost: 7.20 },
  { date: "Apr 8", videoGenerations: 8, photoGenerations: 5, ttsRequests: 10, lipSyncRequests: 4, cost: 3.10 },
  { date: "Apr 9", videoGenerations: 22, photoGenerations: 15, ttsRequests: 28, lipSyncRequests: 14, cost: 9.50 },
  { date: "Apr 10", videoGenerations: 15, photoGenerations: 10, ttsRequests: 18, lipSyncRequests: 8, cost: 5.90 },
  { date: "Apr 11", videoGenerations: 25, photoGenerations: 18, ttsRequests: 30, lipSyncRequests: 16, cost: 11.20 },
  { date: "Apr 12", videoGenerations: 20, photoGenerations: 14, ttsRequests: 24, lipSyncRequests: 12, cost: 8.40 },
];
