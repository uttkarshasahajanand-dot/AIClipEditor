/** Where the homepage calls to action go: the existing AI Producer creation workflow. */
export const START_HREF = "/register";
export const LOGIN_HREF = "/login";

export const vid = (name: string) => `/homepage/videos/${name}.mp4`;
export const poster = (name: string) => `/homepage/posters/${name}.jpg`;

export type Moment = { at: number; score: number; title: string; tag: string };

/** The moments the hero and the demo "find". Positions are fractions of the source timeline. */
export const MOMENTS: Moment[] = [
  { at: 0.08, score: 91, title: "The hook nobody expected", tag: "Hook" },
  { at: 0.27, score: 87, title: "Why most launches fail", tag: "Insight" },
  { at: 0.46, score: 94, title: "The story behind the pivot", tag: "Story" },
  { at: 0.66, score: 82, title: "One rule for first drafts", tag: "Tip" },
  { at: 0.85, score: 89, title: "What we would do differently", tag: "Takeaway" },
];

export type DemoTab = { id: string; label: string; title: string; text: string; href: string };

export const DEMO_TABS: DemoTab[] = [
  { id: "clips", label: "AI Clips", title: "Finds the moments worth sharing", text: "ClipForge reads the transcript and the pacing, scores every moment and cuts the strongest ones into short clips.", href: "/features/clipanything" },
  { id: "captions", label: "Captions", title: "Captions that match your brand", text: "Pick a caption style and watch it change live. Words highlight as they are spoken.", href: "/features/captions" },
  { id: "reframe", label: "Reframe", title: "Landscape in, vertical out", text: "The frame follows whoever is talking, so a 16:9 recording becomes a clean 9:16 clip.", href: "/features/ai-reframe" },
  { id: "broll", label: "AI B-roll", title: "Cut to footage that fits the line", text: "Matching B-roll appears over the words that need it, then cuts back to the speaker.", href: "/features/ai-b-roll" },
  { id: "audio", label: "Audio", title: "Voices that sound like a studio", text: "Switch enhancement on and off and see the noise floor drop while the voice stays clear.", href: "/features/enhance-audio" },
  { id: "publish", label: "Publishing", title: "Ready for every platform", text: "Choose where the clip is going and ClipForge prepares the right ratio and safe zones.", href: "/features/calendar" },
];

export type Step = { n: string; title: string; text: string };

export const STEPS: Step[] = [
  { n: "01", title: "Upload your video", text: "Bring a long recording: a podcast, an interview, a webinar or a stream." },
  { n: "02", title: "ClipForge analyzes it", text: "Speech, pacing and visuals are read so the system understands what is happening." },
  { n: "03", title: "AI finds the best moments", text: "Every moment gets a score. The strongest hooks and stories rise to the top." },
  { n: "04", title: "Generate short clips", text: "Each moment is cut, reframed to vertical and captioned automatically." },
  { n: "05", title: "Edit captions and framing", text: "Adjust the words, the style, the crop and the music in a simple editor." },
  { n: "06", title: "Download or publish", text: "Export platform-ready files for every channel you post to." },
];

export type UseCase = { id: string; label: string; line: string; href: string; video: string; pos: string };

export const USE_CASES: UseCase[] = [
  { id: "creators", label: "Creators & YouTubers", line: "Turn one upload into a week of Shorts, Reels and TikToks.", href: "/solutions/creators", video: "scene-vlogger", pos: "50%" },
  { id: "podcasters", label: "Podcasters", line: "Pull the quotable minute out of every episode.", href: "/solutions/podcasters", video: "podcast", pos: "30%" },
  { id: "marketers", label: "Marketing teams", line: "Make every webinar and launch talk work harder.", href: "/solutions/marketers", video: "wall-webinar", pos: "50%" },
  { id: "agencies", label: "Agencies", line: "Deliver more client clips without hiring more editors.", href: "/solutions/agencies", video: "ed-interview", pos: "40%" },
  { id: "business", label: "Businesses", line: "Share expertise in short video, with your brand on it.", href: "/business", video: "scene-presenter", pos: "50%" },
  { id: "streamers", label: "Streamers", line: "Catch the highlight while the stream is still warm.", href: "/solutions/livestreamers", video: "gaming", pos: "50%" },
  { id: "coaches", label: "Coaches & educators", line: "Cut lessons into short ideas people finish watching.", href: "/solutions/creators", video: "wall-teacher", pos: "45%" },
];

export type Platform = { id: string; name: string; ratio: string; w: number; h: number; note: string };

export const PLATFORMS: Platform[] = [
  { id: "instagram", name: "Instagram Reels", ratio: "9:16", w: 9, h: 16, note: "Full-screen vertical with captions kept above the interface." },
  { id: "tiktok", name: "TikTok", ratio: "9:16", w: 9, h: 16, note: "Full-screen vertical with room for the caption and buttons." },
  { id: "youtube", name: "YouTube Shorts", ratio: "9:16", w: 9, h: 16, note: "Vertical clips with safe zones for the title and channel row." },
  { id: "facebook", name: "Facebook", ratio: "9:16 or 1:1", w: 4, h: 5, note: "Vertical for Reels, square for the feed." },
  { id: "linkedin", name: "LinkedIn", ratio: "1:1 or 9:16", w: 1, h: 1, note: "Square clips sit well in the feed; vertical works too." },
];

export type Faq = { q: string; a: string };

export const FAQ: Faq[] = [
  { q: "What is ClipForge AI?", a: "ClipForge AI turns long videos into short, captioned, vertical clips. It finds the strongest moments, reframes them for phones and gets them ready to share." },
  { q: "How does AI video clipping work?", a: "The video is transcribed and analyzed for pacing and visuals. Each moment gets a score, the best ones are cut into clips, and captions and framing are applied automatically." },
  { q: "What types of videos can I upload?", a: "ClipForge is designed for talking-led recordings: podcasts, interviews, webinars, lectures, streams and vlogs. Gameplay and sports layouts are part of the reframe preview." },
  { q: "Can I create vertical clips?", a: "Yes. Vertical 9:16 is the default, and 1:1 and 16:9 are available for platforms that prefer them. The frame follows the speaker." },
  { q: "Can I customize captions?", a: "Yes. You can pick a caption style, edit the words and adjust the look in the editor. The captions page shows the styles." },
  { q: "Can I download clips?", a: "Download is part of the workflow: every clip is meant to export as a platform-ready file. This site is a product preview, so file export is not connected yet." },
  { q: "Does ClipForge support social media?", a: "ClipForge prepares clips for Instagram, TikTok, YouTube Shorts, Facebook and LinkedIn. Direct publishing connections are not live yet; the scheduler is a preview." },
  { q: "Is ClipForge free?", a: "The pricing page sketches a free plan alongside paid ones. All prices there are labeled preview pricing, and nothing can be purchased yet." },
  { q: "What video formats are supported?", a: "MP4 and MOV are what we are designing for. The final list of formats and upload limits will be published at launch." },
];

export type NavCol = { title: string; links: { label: string; href: string }[] };

export const FOOTER_COLS: NavCol[] = [
  {
    title: "Product",
    links: [
      { label: "AI Clip Generator", href: "/products/ai-clip-generator" },
      { label: "Video Repurposing", href: "/products/video-repurposing" },
      { label: "AI Video Editor", href: "/products/ai-video-editor" },
      { label: "AI Captions", href: "/products/ai-captions" },
      { label: "AI Reframe", href: "/products/ai-reframe" },
      { label: "Connected Accounts", href: "/products/connected-accounts" },
      { label: "Social Publishing", href: "/products/social-publishing" },
      { label: "Content Calendar", href: "/products/content-calendar" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For business", href: "/business" },
      { label: "Creators", href: "/solutions/creators" },
      { label: "Podcasters", href: "/solutions/podcasters" },
      { label: "Livestreamers", href: "/solutions/livestreamers" },
      { label: "Marketers", href: "/solutions/marketers" },
      { label: "Agencies", href: "/solutions/agencies" },
      { label: "All solutions", href: "/solutions" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Learning center", href: "/resources/learning-center" },
      { label: "Blog", href: "/resources/blog" },
      { label: "Help center", href: "/resources/help/docs/getting-started" },
      { label: "Changelog", href: "/resources/changelog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
