/**
 * Proposed ClipForge AI plans for the /pricing page.
 * ClipForge is a front-end demo: there is no billing, no payment and no enforced limits.
 * Every number here is a proposal used to show how the plans could work.
 */
export type Cycle = "monthly" | "yearly";
export type PlanId = "free" | "starter" | "pro" | "business" | "enterprise";

export type Plan = {
  id: PlanId;
  name: string;
  best: string;
  blurb: string;
  /** Price per month when billed monthly, and per month when billed yearly. Null means custom. */
  monthly: number | null;
  yearly: number | null;
  unit: string;
  /** Source hours of long video per month (per seat for Business). Null means custom. */
  hours: number | null;
  allowance: string;
  features: string[];
  cta: { label: string; href: string; note?: string };
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free", name: "Free", best: "Trying ClipForge", blurb: "Explore the workflow on a few videos.", monthly: 0, yearly: 0, unit: "forever", hours: 1, allowance: "1 source hour per month",
    features: ["Up to 6 clips per video", "9:16 and 1:1 clips", "Karaoke captions", "Trim and caption editor", "720p export with a ClipForge mark", "Projects kept for 7 days"],
    cta: { label: "Start free", href: "/register", note: "No card needed" },
  },
  {
    id: "starter", name: "Starter", best: "Creators posting weekly", blurb: "For creators who are starting to post on a schedule.", monthly: 12, yearly: 9, unit: "per month", hours: 5, allowance: "5 source hours per month",
    features: ["Up to 12 clips per video", "All four aspect ratios", "All caption styles and colours", "1080p export, no mark", "2 connected social accounts", "Schedule up to 15 posts"],
    cta: { label: "Choose Starter", href: "/register", note: "Opens a free demo account" },
  },
  {
    id: "pro", name: "Pro", best: "Serious solo creators", blurb: "For creators who publish every week and want to move faster.", monthly: 29, yearly: 22, unit: "per month", hours: 20, allowance: "20 source hours per month", featured: true,
    features: ["Everything in Starter", "Up to 25 clips per video", "4K export", "Custom caption fonts", "Saved framing presets", "6 accounts, unlimited scheduling", "Priority processing"],
    cta: { label: "Choose Pro", href: "/register", note: "Opens a free demo account" },
  },
  {
    id: "business", name: "Business", best: "Teams and agencies", blurb: "For teams that share a workspace and a content calendar.", monthly: 59, yearly: 49, unit: "per seat / month", hours: 40, allowance: "40 source hours per seat",
    features: ["Everything in Pro", "Shared workspace and roles", "5 shared brand kits", "15 connected accounts", "Team content calendar", "1 TB shared storage", "Priority chat support"],
    cta: { label: "Talk to us", href: "/contact", note: "For teams of three or more" },
  },
  {
    id: "enterprise", name: "Enterprise", best: "Larger organizations", blurb: "For organizations with custom volume, security and support needs.", monthly: null, yearly: null, unit: "custom", hours: null, allowance: "Source hours sized to your team",
    features: ["Custom volume and seats", "Single sign-on", "Security review", "Dedicated support contact", "Onboarding and training", "Invoiced billing"],
    cta: { label: "Contact sales", href: "/contact" },
  },
];

export const PAID = PLANS.filter((p) => p.monthly && p.monthly > 0);

/** Percentage saved by paying yearly, rounded. */
export const saving = (p: Plan) => (p.monthly && p.yearly ? Math.round(((p.monthly - p.yearly) / p.monthly) * 100) : 0);
export const MAX_SAVING = Math.max(...PLANS.map(saving));

export type Cell = boolean | string;
export type Row = { name: string; v: [Cell, Cell, Cell, Cell, Cell] };

export const TABLE: { group: string; rows: Row[] }[] = [
  {
    group: "Video creation",
    rows: [
      { name: "Source video per month", v: ["1 hour", "5 hours", "20 hours", "40 hours per seat", "Custom"] },
      { name: "Upload size per file", v: ["2 GB", "6 GB", "10 GB", "10 GB", "Custom"] },
      { name: "Highlight detection and ranking", v: [true, true, true, true, true] },
      { name: "Clips per video", v: ["6", "12", "25", "25", "Custom"] },
      { name: "Clip length options", v: ["Short", "Short and medium", "Short, medium, long", "Short, medium, long", "Custom"] },
      { name: "Clip selection", v: [true, true, true, true, true] },
    ],
  },
  {
    group: "Editing",
    rows: [
      { name: "Clip editor", v: [true, true, true, true, true] },
      { name: "Timeline trimming", v: [true, true, true, true, true] },
      { name: "Caption editing", v: [true, true, true, true, true] },
      { name: "Caption styles", v: ["Karaoke", "All styles", "All styles", "All styles", "All styles"] },
      { name: "Custom caption fonts", v: [false, false, true, true, true] },
      { name: "Aspect ratios", v: ["9:16 and 1:1", "All four", "All four", "All four", "All four"] },
      { name: "Reframing", v: ["Fill frame", "Fill or fit", "Fill or fit", "Fill or fit", "Fill or fit"] },
      { name: "Saved framing presets", v: [false, false, true, true, true] },
      { name: "Brand kits", v: [false, false, "1", "5 shared", "Custom"] },
    ],
  },
  {
    group: "Export",
    rows: [
      { name: "Export resolution", v: ["720p", "1080p", "4K", "4K", "4K"] },
      { name: "ClipForge mark on exports", v: ["Yes", "None", "None", "None", "None"] },
      { name: "Exports per month", v: ["10", "100", "Unlimited", "Unlimited", "Unlimited"] },
      { name: "Download clips", v: [true, true, true, true, true] },
    ],
  },
  {
    group: "Publishing",
    rows: [
      { name: "Connected social accounts", v: ["None", "2", "6", "15", "Custom"] },
      { name: "Platforms supported", v: ["Download only", "6 platforms", "6 platforms", "6 platforms", "6 platforms"] },
      { name: "Post composer with platform limits", v: [false, true, true, true, true] },
      { name: "Scheduling", v: [false, "15 queued posts", "Unlimited", "Unlimited", "Unlimited"] },
      { name: "Content calendar", v: ["Limited", true, true, "Team calendar", "Team calendar"] },
      { name: "Publishing history", v: ["Limited", true, true, true, true] },
    ],
  },
  {
    group: "Workflow",
    rows: [
      { name: "Projects kept for", v: ["7 days", "30 days", "90 days", "1 year", "Custom"] },
      { name: "Storage", v: ["5 GB", "50 GB", "200 GB", "1 TB shared", "Custom"] },
      { name: "Team seats", v: [false, false, "1", "3 or more", "Custom"] },
      { name: "Shared workspace and roles", v: [false, false, false, true, true] },
      { name: "Priority processing", v: [false, false, true, true, "Dedicated"] },
      { name: "Support", v: ["Community", "Email", "Chat", "Priority chat", "Dedicated contact"] },
      { name: "Single sign-on and security review", v: [false, false, false, false, true] },
    ],
  },
];
