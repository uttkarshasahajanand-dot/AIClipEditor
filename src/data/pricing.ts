/**
 * Illustrative pricing for the /pricing preview. ClipForge has no plans, prices or billing:
 * every number here is a placeholder used to show the layout and the working controls.
 */
export type Cycle = "monthly" | "yearly";

export const PLAN = {
  starter: { monthly: 12, yearly: 8, credits: 150 },
  pro: { monthly: 29, yearly: 19, creditsPerPack: 300 },
};

export const STARTER_FEATURES = ["150 credits per month", "AI clipping with a virality score", "AI animated captions in 20+ languages", "Auto post to short-video platforms, or download", "A powerful editor", "1 brand kit", "Filler and silence removal", "Watermark removed"];
export const PRO_FEATURES = ["Credits that roll over for 2 months", "Team workspace with 2 seats", "2 brand kits", "6 social account connections", "Viral hook and motion graphics", "AI B-roll (image, video and stock)", "Input from 10+ sources", "Export to Adobe Premiere Pro and DaVinci Resolve", "Multiple aspect ratios (9:16, 1:1, 16:9)", "Social media scheduler", "On-demand credit top-ups", "Custom fonts and speech enhancement", "Limited API access and video dubbing"];
export const BUSINESS_FEATURES = ["Priority project processing", "Customized credits, team seats and connections", "Tailored business assets: brand kits, fonts and vocabulary", "Dedicated storage", "Single sign-on and security review", "Custom onboarding and support", "API, MCP and CMS integrations"];

export type Row = [name: string, from: 0 | 1 | 2 | 3, text?: [string, string, string, string]];
export const TABLE: { group: string; rows: Row[] }[] = [
  { group: "AI clipping", rows: [["Processing speed", 0, ["Regular", "Faster", "Faster still", "Dedicated queue"]], ["Video import sources", 0, ["Local video, 10GB", "Local video, 10GB", "Local video 30GB and public link", "Local, link and cloud servers"]], ["Auto video import", 2], ["AI copilot (clip length and timeframe)", 0], ["Topic search and prompt to clip", 1], ["Reprompt clipping to fine-tune", 2], ["Custom clip length", 0], ["Virality score", 1], ["Storage", 2, ["-", "-", "100GB fixed", "Customized"]], ["Auto hook", 0]] },
  { group: "AI captions", rows: [["Animated caption templates", 0, ["With watermark", "Included", "Included", "Included"]], ["Multi-language transcription", 0], ["Upload custom font", 2, ["-", "-", "Up to 2 fonts", "Unlimited"]], ["Speaker-based caption colors", 3], ["Auto censor curse words", 2], ["Auto emoji and keyword highlights", 0]] },
  { group: "AI reframe", rows: [["Various aspect ratios", 0, ["9:16", "9:16, 1:1, 16:9", "9:16, 1:1, 16:9", "9:16, 1:1, 16:9"]], ["Moving object tracking", 1], ["Genre-specific reframing model", 2], ["Dynamic layout switch", 0], ["Screenshare and gameplay layout", 0], ["Custom reframing", 1]] },
  { group: "AI video editing", rows: [["Text and timeline-based editing", 1], ["AI image and stock B-roll", 2], ["AI video B-roll", 2], ["AI voice-over", 2], ["Speech enhancement", 2], ["Speech cleanup (pauses and fillers)", 1], ["Speech cleanup (bad takes)", 2], ["Eye contact correction", 3], ["Transition effects", 1], ["Upload media assets", 1], ["Add music", 1], ["Add text overlay", 1], ["AI video upscaling", 3], ["Video dubbing", 2], ["AI sound effects", 3]] },
  { group: "Customization and branding", rows: [["Brand kit", 0, ["1 template", "1 template", "2 templates", "Custom"]], ["Intro and outro cards", 2], ["Brand vocabulary", 2], ["Custom media and asset library", 2], ["Rename clips and projects", 1]] },
  { group: "Export and publish", rows: [["Watermark-free export", 1], ["Export as MP4", 0, ["3-day limit, 1080p", "1080p", "1080p", "Up to 4K"]], ["Export in bulk", 2], ["Export to Adobe Premiere Pro and DaVinci Resolve", 2], ["Shareable links to projects", 0], ["Post to social media", 1], ["Social media scheduler", 2], ["Multiple profiles per platform", 3], ["Title, description and hashtag generator", 1], ["4K schedule and download", 3]] },
  { group: "Team collaboration", rows: [["Team workspace", 2], ["Member seats", 2, ["-", "-", "2", "Custom"]], ["Media storage", 0, ["3 days", "30 days", "90 days", "Custom"]], ["Auto-save projects", 1], ["Collections", 2], ["Sub-teams", 3], ["Member permissions", 3]] },
  { group: "Analytics", rows: [["Clip analytics", 2], ["Real-time trend analysis", 3]] },
  { group: "Security", rows: [["Email one-time-code login", 0], ["Single sign-on (SSO)", 3], ["Software license management", 3]] },
  { group: "Support", rows: [["Master service agreement", 3], ["Customer support", 0, ["Community", "Chat", "Chat", "Priority"]], ["Custom onboarding", 3], ["Invoice and ACH payment", 3]] },
  { group: "API and integration", rows: [["Video editing API", 2, ["-", "-", "Limited", "Full"]], ["Scheduler API", 3], ["MCP connector", 3], ["CMS integration", 3], ["Zapier integration", 3]] },
];

export const CREATORS: { time: string; name: string; role: string; clip: string }[] = [
  { time: "4 days", name: "Sample creator A", role: "Small creator", clip: "ap-portrait" },
  { time: "6 days", name: "Sample creator B", role: "Short-form creator", clip: "wall-vlog" },
  { time: "6 days", name: "Sample media group", role: "Media", clip: "studio-vlog" },
  { time: "9 days", name: "Sample creator C", role: "Small channel", clip: "ap-talk" },
  { time: "11 days", name: "Sample vlogger", role: "Vlogger", clip: "ed-pod" },
  { time: "11 days", name: "Sample podcast", role: "Podcaster", clip: "podcast" },
];
