import type { CSSProperties } from "react";

/**
 * The graphite palette shared with the Studio (/app): graphite surfaces, off-white ink, bone-white primary
 * buttons and one champagne accent. The landing components and the product pages read the --lp-* tokens
 * (and the Studio components inside them read --hm-*), so pointing them here restyles one page tree only.
 */
export const LANDING_THEME = {
  "--lp-bg": "#141414",
  "--lp-bg2": "#1A1A1A",
  "--lp-card": "#1F1F1F",
  "--lp-card2": "#262626",
  "--lp-line": "#2E2E2E",
  "--lp-ink": "#FAFAFA",
  "--lp-text2": "#C4C4C4",
  "--lp-muted": "#8A8A8A",
  "--lp-blue": "#ECE8E0",
  "--lp-blue2": "#D6C3A0",
  "--lp-sky": "#D6C3A0",
  "--lp-paper": "#ECE8E0",
  "--lp-paper-ink": "#141414",
  "--hm-bg": "#141414",
  "--hm-bg2": "#1A1A1A",
  "--hm-card": "#1F1F1F",
  "--hm-ink": "#FAFAFA",
  "--hm-lime": "#D6C3A0",
  "--hm-blue": "#D6C3A0",
} as CSSProperties;
