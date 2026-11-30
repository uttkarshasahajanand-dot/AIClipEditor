/** What each platform expects, used to warn in the (simulated) composer. Nothing here talks to a real platform. */
export type PlatformId = "instagram" | "tiktok" | "youtube" | "facebook" | "linkedin" | "x";

export type PlatformInfo = {
  id: PlatformId;
  name: string;
  short: string;
  captionMax: number;
  hasTitle: boolean;
  titleMax: number;
  bestAspect: string;
  maxSeconds: number;
  handle: string;
  tint: string;
};

export const PLATFORMS: Record<PlatformId, PlatformInfo> = {
  instagram: { id: "instagram", name: "Instagram Reels", short: "Instagram", captionMax: 2200, hasTitle: false, titleMax: 0, bestAspect: "9:16", maxSeconds: 90, handle: "@makerhour.studio", tint: "#D6C3A0" },
  tiktok: { id: "tiktok", name: "TikTok", short: "TikTok", captionMax: 2200, hasTitle: false, titleMax: 0, bestAspect: "9:16", maxSeconds: 600, handle: "@makerhour", tint: "#D6C3A0" },
  youtube: { id: "youtube", name: "YouTube Shorts", short: "YouTube", captionMax: 5000, hasTitle: true, titleMax: 100, bestAspect: "9:16", maxSeconds: 180, handle: "Maker Hour", tint: "#B9A57F" },
  facebook: { id: "facebook", name: "Facebook Reels", short: "Facebook", captionMax: 2200, hasTitle: false, titleMax: 0, bestAspect: "9:16", maxSeconds: 90, handle: "Maker Hour Page", tint: "#8F8268" },
  linkedin: { id: "linkedin", name: "LinkedIn", short: "LinkedIn", captionMax: 3000, hasTitle: true, titleMax: 200, bestAspect: "1:1", maxSeconds: 600, handle: "Maker Hour Studio", tint: "#E9E1CF" },
  x: { id: "x", name: "X", short: "X", captionMax: 280, hasTitle: false, titleMax: 0, bestAspect: "16:9", maxSeconds: 140, handle: "@makerhour", tint: "#8A8A8A" },
};

export const PLATFORM_LIST = Object.values(PLATFORMS);

export type PostStatus = "scheduled" | "publishing" | "published" | "failed" | "cancelled";

/** Every label says Demo where the status could be mistaken for a real outcome. */
export const STATUS_LABEL: Record<PostStatus, string> = {
  scheduled: "Scheduled (Demo)",
  publishing: "Publishing (Demo)",
  published: "Published (Demo)",
  failed: "Failed (Demo)",
  cancelled: "Cancelled",
};
