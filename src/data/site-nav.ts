/** The product and solution lists behind the navigation menus, the footer and the index pages. Plain data, so server and client code can both import it. */
export type Item = { label: string; text: string; href: string; icon: string; badge?: string };
export type Group = { label: string; items: Item[] };

/**
 * Products follow the one workflow ClipForge is built around: upload a long video and generate clips,
 * edit them, then connect accounts and publish or schedule. Every href is an existing route.
 */
export const STAGES: { n: string; label: string; items: Item[] }[] = [
  {
    n: "01", label: "Upload and generate",
    items: [
      { label: "AI Clip Generator", text: "Upload a long video and get a ranked set of short clips.", href: "/products/ai-clip-generator", icon: "film" },
      { label: "Video Repurposing", text: "Turn one recording into posts for every platform.", href: "/products/video-repurposing", icon: "retry" },
    ],
  },
  {
    n: "02", label: "Edit",
    items: [
      { label: "AI Video Editor", text: "Trim, rename and fine-tune every clip before it goes out.", href: "/products/ai-video-editor", icon: "scissors" },
      { label: "AI Captions", text: "Edit the words and choose karaoke, plain or one-word styles.", href: "/products/ai-captions", icon: "edit" },
      { label: "AI Reframe", text: "Vertical, square or landscape, with the subject kept in frame.", href: "/products/ai-reframe", icon: "grid" },
    ],
  },
  {
    n: "03", label: "Connect and publish",
    items: [
      { label: "Connected Accounts", text: "Link your social accounts and choose where clips can go.", href: "/products/connected-accounts", icon: "link" },
      { label: "Social Publishing", text: "Write each post, check platform limits and publish.", href: "/products/social-publishing", icon: "send" },
      { label: "Content Calendar", text: "Schedule posts and drag them between days.", href: "/products/content-calendar", icon: "calendar" },
    ],
  },
];

/** Every solution page, grouped. The Solutions index page and the footer show all of them. */
export const SOLUTION_GROUPS: Group[] = [
  { label: "Creators and publishers", items: [
    { label: "Creators", text: "Shorts, Reels and TikToks from every upload", href: "/solutions/creators", icon: "user" },
    { label: "Podcasters", text: "Turn each episode into a week of clips", href: "/solutions/podcasters", icon: "film" },
    { label: "Livestreamers", text: "Clip the highlight while the stream is fresh", href: "/solutions/livestreamers", icon: "play" },
    { label: "Media and entertainment", text: "Turn shows and broadcasts into short clips", href: "/solutions/media-entertainment", icon: "film" },
  ] },
  { label: "Teams", items: [
    { label: "Marketers", text: "Get more from every webinar and launch", href: "/solutions/marketers", icon: "send" },
    { label: "Agencies", text: "Deliver more client clips with less editing", href: "/solutions/agencies", icon: "grid" },
    { label: "Advertisers", text: "Cut ad creatives and variations from one shoot", href: "/solutions/advertisers", icon: "sparkles" },
  ] },
  { label: "Industries", items: [
    { label: "E-commerce", text: "Show products in short vertical video", href: "/solutions/ecommerce", icon: "grid" },
    { label: "Real estate", text: "Turn listings and tours into short clips", href: "/solutions/real-estate", icon: "film" },
    { label: "Church", text: "Share messages in short video", href: "/solutions/church", icon: "user" },
  ] },
];

/** The shorter list shown in the Solutions menu: the audiences closest to the core workflow, plus the For business page under Teams. */
export const NAV_SOLUTIONS: Group[] = [
  { label: "Creators", items: SOLUTION_GROUPS[0].items.slice(1, 3) },
  { label: "Teams", items: [{ label: "For business", text: "One workflow for a whole content team", href: "/business", icon: "sparkles" }, ...SOLUTION_GROUPS[1].items.slice(1, 2)] },
];
