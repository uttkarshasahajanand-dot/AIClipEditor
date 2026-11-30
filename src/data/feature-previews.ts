/** Features in the navbar that do not have a full page yet. Each gets an honest preview page. */
export type FeaturePreview = {
  slug: string;
  name: string;
  tagline: string;
  /** What it is meant to do. Nothing here is a working product. */
  body: string;
  /** An existing page that is the closest real thing. */
  related: { label: string; href: string };
};

export const featurePreviews: FeaturePreview[] = [
  {
    slug: "thumbnail-generator",
    name: "Thumbnail generator",
    tagline: "Drop a link & get a YouTube thumbnail in 1 click",
    body: "Planned: paste a video link and get thumbnail options picked from the best frames. This tool is not built yet.",
    related: { label: "See ClipAnything", href: "/features/clipanything" },
  },
  {
    slug: "enhance-speech",
    name: "Enhance speech",
    tagline: "Pro-level audio with no additional equipment",
    body: "Planned: clean up background noise and lift vocals in one click. The audio tools shown in the editor preview are demonstrations only.",
    related: { label: "Open the AI Video Editor", href: "/features/ai-video-editor" },
  },
  {
    slug: "api",
    name: "API",
    tagline: "The video API every AI agent can call",
    body: "Planned: send a video in and get finished clips back from code. There is no API or key yet.",
    related: { label: "See the AI B-Roll page", href: "/features/ai-b-roll" },
  },
  {
    slug: "mcp",
    name: "MCP",
    tagline: "Video MCP any AI agent workflow can use",
    body: "Planned: give your AI assistant direct access to ClipForge editing tools. There is no MCP connector yet.",
    related: { label: "See AI Producer", href: "/features/ai-producer" },
  },
  {
    slug: "mcp-inspiration",
    name: "Inspiration gallery",
    tagline: "See what you can build with ClipForge MCP",
    body: "Planned: a gallery of workflows built on the ClipForge MCP connector, which does not exist yet.",
    related: { label: "Back to MCP", href: "/mcp" },
  },
];

/** Resources links in the navbar that have no page yet. */
export const resourcePreviews: FeaturePreview[] = [
  { slug: "blog", name: "Blog", tagline: "Guides and news from ClipForge AI", body: "There are no posts yet. This preview site does not have a blog.", related: { label: "Read customer stories", href: "/#growth" } },
  { slug: "learning-center", name: "Learning center", tagline: "Learn to get the most from ClipForge AI", body: "There are no lessons yet. The learning center is planned and not built.", related: { label: "See how it works", href: "/features/ai-video-editor" } },
  { slug: "help-center", name: "Help center", tagline: "Answers to common questions", body: "There is no help center or support channel yet. The FAQ on the homepage covers the basics for this preview.", related: { label: "Open the FAQ", href: "/#faq" } },
  { slug: "changelog", name: "Product change log", tagline: "What is new in ClipForge AI", body: "There is no public change log yet. This is a preview site.", related: { label: "See the new features", href: "/features/ai-producer" } },
  { slug: "labs", name: "ClipForge Labs", tagline: "Try what's next", body: "Labs is planned as a place to try early experiments. Nothing is available yet.", related: { label: "Try AI Producer", href: "/features/ai-producer" } },
];
