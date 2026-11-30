export type NavIconKey =
  | "clipping"
  | "clipAnything"
  | "captions"
  | "reframe"
  | "reframeAnything"
  | "broll"
  | "audio"
  | "voiceover"
  | "editor"
  | "brand"
  | "team"
  | "workflow"
  | "schedule"
  | "integration"
  | "xml"
  | "thumbnail"
  | "dubbing"
  | "api"
  | "mcp"
  | "gallery";

export type MenuLink = {
  label: string;
  description?: string;
  /** Section on this page. Links without one are placeholders and do not navigate. */
  href?: string;
  chip?: string;
  icon?: NavIconKey;
};

export type MenuCard = {
  title: string;
  href: string;
  scene: "vlogger" | "studioDuo" | "presenter" | "sofaTrio";
};

export type MenuTile = {
  title: string;
  subtitle: string;
  /** Section on this page; without one the tile is a placeholder. */
  href?: string;
  tone: "blue" | "orange";
};

/**
 * The four kinds of panel on the reference:
 * - "icons": a 3-column block of icon links with descriptions, a divider and a side list (Features)
 * - "grid": a 3-column block of text links with descriptions, a divider and two tall picture cards (Solutions)
 * - "pairs": a 2-column block of plain links, a divider and two picture cards (Resources)
 * - tiles: two banner tiles, centered under their own menu button (Labs)
 */
export type NavMenu =
  | {
      layout: "icons";
      /** Widths in px of the main block and the side block. */
      columns: [number, number];
      mainTitle: string;
      links: MenuLink[];
      sideTitle: string;
      sideLinks: MenuLink[];
    }
  | { layout: "grid"; columns: [number, number]; links: MenuLink[]; cards: MenuCard[] }
  | { layout: "pairs"; columns: [number, number]; links: MenuLink[]; cards: MenuCard[] }
  | { layout: "tiles"; tiles: MenuTile[] }
  /** A short list of single-page tools: one column of icon links, centered under its own button. */
  | { layout: "tools"; title: string; links: MenuLink[] };

/** True when a link points at the page currently open. Links to a #section are never "current". */
export function isCurrentPage(href: string | undefined, path: string): boolean {
  return !!href && !href.includes("#") && href === path;
}

/** True when any link in a menu points at the open page. */
export function menuHasCurrent(menu: NavMenu, path: string): boolean {
  if (menu.layout === "icons") return [...menu.links, ...menu.sideLinks].some((l) => isCurrentPage(l.href, path));
  if (menu.layout === "tiles") return menu.tiles.some((t) => isCurrentPage(t.href, path));
  if (menu.layout === "tools") return menu.links.some((l) => isCurrentPage(l.href, path));
  return menu.links.some((l) => isCurrentPage(l.href, path));
}

export type NavItem =
  | { label: string; href: string; menu?: undefined }
  | { label: string; href?: undefined; menu: NavMenu };

/**
 * The same six main items, in the same order, as the reference: Features,
 * Solutions, Resources, Pricing, For business and Labs. Menu contents use
 * ClipForge's own products and page sections.
 */
export const navItems: NavItem[] = [
  {
    label: "Features",
    menu: {
      layout: "icons",
      columns: [750, 250],
      mainTitle: "Features",
      links: [
        { label: "AI Producer", description: "Turn your raw footage into a polished, ready to post video", href: "/features/ai-producer", icon: "clipAnything", chip: "New" },
        { label: "Animated captions", description: "The fastest way to add animated captions", href: "/features/captions", icon: "captions" },
        { label: "AI Reframe", description: "Resize any video for every platform in 1 click", href: "/features/ai-reframe", icon: "reframe", chip: "Updated" },
        { label: "ClipAnything", description: "Turn any kind of video into short clips with a prompt", href: "/features/clipanything", icon: "clipAnything" },
        { label: "Social scheduler", description: "Schedule posts to all your platforms in one place", href: "/features/calendar", icon: "schedule" },
        { label: "Brand templates", description: "Easily create and add brand templates in 1 click", href: "/features/brand-templates", icon: "brand" },
        { label: "AI B-Roll", description: "Get relevant AI B-Roll in 1 click", href: "/features/ai-b-roll", icon: "broll" },
        { label: "Export to XML", description: "Edit in Adobe Premiere Pro or DaVinci Resolve at ease", href: "/features/export-to-xml", icon: "xml" },
        { label: "Team workspace", description: "Maximize your team's productivity with AI", href: "/features/team-workspace", icon: "team" },
        { label: "Editor", description: "All-in-one AI editor. No editing skills required", href: "/features/ai-video-editor", icon: "editor", chip: "Updated" },
        { label: "Thumbnail generator", description: "Drop a link & get a YouTube thumbnail in 1 click", href: "/features/thumbnail-generator", icon: "thumbnail", chip: "New" },
        { label: "Enhance audio", description: "Pro-level audio with no additional equipment", href: "/features/enhance-audio", icon: "audio", chip: "New" },
        { label: "AI video dubbing", description: "The easiest way to dub your video in your own voice", href: "/features/ai-dubbing", icon: "dubbing", chip: "New" },
      ],
      sideTitle: "Agentic workflows",
      sideLinks: [
        { label: "API", description: "The video API every AI agent can call", href: "/api", icon: "api" },
        { label: "MCP", description: "Video MCP any AI agent workflow can use", href: "/mcp", icon: "mcp", chip: "New" },
        { label: "Inspiration gallery", description: "See what you can build with ClipForge MCP", href: "/mcp/inspiration", icon: "gallery" },
      ],
    },
  },
  {
    label: "Solutions",
    menu: {
      layout: "grid",
      columns: [750, 412],
      links: [
        { label: "Creators", description: "Grow your channels with a steady flow of short-form clips", href: "/solutions/creators" },
        { label: "Media & entertainment", description: "Streamline your video creation workflow and reach more viewers", href: "/solutions/media-entertainment" },
        { label: "Marketers", description: "Make every marketer a pro video editor", href: "/solutions/marketers" },
        { label: "Podcasters", description: "Turn every episode into a week of clips", href: "/solutions/podcasters" },
        { label: "Agencies", description: "Scale your business and cut editing time", href: "/solutions/agencies" },
        { label: "Livestreamers", description: "Drive more traffic to your livestreams through shorts", href: "/solutions/livestreamers" },
        { label: "Advertisers", description: "Create ad creatives at scale", href: "/solutions/advertisers" },
        { label: "Church", description: "Share messages digitally and reach more people", href: "/solutions/church" },
        { label: "E-commerce", description: "Show products in short vertical video", href: "/solutions/ecommerce" },
        { label: "Real estate", description: "Turn listings into shorts that bring in leads", href: "/solutions/real-estate" },
      ],
      cards: [
        { title: "Media & Entertainment", href: "/solutions/media-entertainment", scene: "studioDuo" },
        { title: "Creators", href: "/solutions/creators", scene: "vlogger" },
      ],
    },
  },
  {
    label: "Resources",
    menu: {
      layout: "pairs",
      columns: [269, 376],
      links: [
        { label: "Customer stories", href: "/resources/customer-stories" },
        { label: "Learning center", href: "/resources/learning-center" },
        { label: "Changelog", href: "/resources/changelog" },
        { label: "Blog", href: "/resources/blog" },
        { label: "Help center", href: "/resources/help/docs/getting-started" },
      ],
      cards: [
        { title: "Scale your creative output without scaling overhead", href: "/#teams", scene: "presenter" },
        { title: "A partner to your growth", href: "/#growth", scene: "sofaTrio" },
      ],
    },
  },
  { label: "Pricing", href: "/pricing" },
  { label: "For business", href: "/business" },
  {
    label: "Labs",
    menu: {
      layout: "tiles",
      tiles: [
        { title: "ClipForge Labs", subtitle: "TRY WHAT'S NEXT", href: "/resources/labs", tone: "blue" },
        { title: "AI Editor", subtitle: "EDIT MY VIDEO", href: "/#ai-editor", tone: "orange" },
      ],
    },
  },
];
