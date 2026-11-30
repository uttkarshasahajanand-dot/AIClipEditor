/**
 * ClipForge changelog entries. These are the build notes of this front-end preview
 * (the pages and demos added over time), not a history of a shipped product.
 */
export type Block =
  | { t: "p"; text: string }
  | { t: "bullets"; items: string[] }
  | { t: "steps"; title: string; items: string[] }
  | { t: "window"; title: string; rows: string[] }
  | { t: "poster"; name: string; caption: string }
  | { t: "note"; text: string };

export type Entry = { id: string; date: string; badge: "New" | "Improved"; category: string; title: string; blocks: Block[]; likes: number };

export const CATEGORIES = ["New", "Improved"] as const;

export const ENTRIES: Entry[] = [
  { id: "resources-pages", date: "2026-11-27", badge: "New", category: "Website", title: "Resources: customer stories, learning center, changelog, blog and help center", likes: 14, blocks: [
    { t: "p", text: "The Resources menu now opens five real pages, each laid out like its own kind of site: a story wall, a tutorial library, this changelog, a light blog and a documentation center." },
    { t: "bullets", items: ["📚 Learning center: 36 tutorial cards with a search box and a category sidebar.", "📝 Blog: a featured post, search, tags and article pages with a table of contents.", "❓ Help center: a documentation sidebar, a table of contents that follows you and search with Ctrl or Cmd K."] },
    { t: "window", title: "Help center", rows: ["Getting Started", "Introduction to ClipForge", "Things you should set up first"] },
    { t: "note", text: "Customer stories are invented samples: ClipForge has no customers yet." },
  ] },
  { id: "api-mcp", date: "2026-11-20", badge: "New", category: "Website", title: "API, MCP and an inspiration gallery of copy-ready prompts", likes: 9, blocks: [
    { t: "p", text: "Three preview pages show where ClipForge is heading for developers and AI agents. None of them connect to a service yet." },
    { t: "bullets", items: ["🧑‍💻 /api: code samples in cURL, TypeScript and Python with a copy button.", "🔌 /mcp: install steps for six AI clients and prompts you can copy.", "🖼️ /mcp/inspiration: 13 workflow ideas with search and category filters."] },
    { t: "note", text: "All hosts in the samples are placeholders on a reserved .example domain." },
  ] },
  { id: "enhance-audio", date: "2026-11-12", badge: "New", category: "Audio", title: "Hear the difference: an Original and Enhanced audio demo", likes: 21, blocks: [
    { t: "p", text: "The new Enhance audio page lets you switch between a noisy sample and a clean one while the same clip plays." },
    { t: "bullets", items: ["🎧 Two real audio files, kept in step with the video.", "〰️ A waveform drawn from the actual audio.", "✂️ A cleanup editor where you can remove or restore flagged filler words and pauses."] },
    { t: "poster", name: "ap-portrait", caption: "The enhance audio preview" },
    { t: "note", text: "The Enhanced sound is the clean source of a synthetic voice: no AI model processed it." },
  ] },
  { id: "team-workspace", date: "2026-11-05", badge: "New", category: "Teams", title: "Team workspace: invite teammates, organise folders, share a brand template", likes: 11, blocks: [
    { t: "p", text: "A simulated team workspace you can click through: create a team, invite people with roles, move projects between folders and apply one template to several videos." },
    { t: "steps", title: "Try the invite flow", items: ["Name a team and press Create a team.", "Press Invite teammates and add an email with a role.", "Send the invite: it appears as pending in the list."] },
  ] },
  { id: "brand-templates", date: "2026-10-28", badge: "New", category: "Brand", title: "Brand templates: logo, font, colors and captions in one click", likes: 17, blocks: [
    { t: "p", text: "Set up a look once and see it on every clip: a template editor with tabs for logo, font, intro and outro cards and brand words." },
    { t: "bullets", items: ["🎨 Pick caption colors and fonts and see three clips change at once.", "🔤 Upload your own font file and use it right away.", "📌 Save presets and apply them to all clips."] },
  ] },
  { id: "ai-reframe", date: "2026-10-20", badge: "Improved", category: "Reframe", title: "AI Reframe: a before-and-after you can drag", likes: 8, blocks: [
    { t: "p", text: "The reframe page now has a draggable crop frame, ten genres of sample footage and layout previews." },
    { t: "bullets", items: ["▯ Switch between 9:16, 1:1 and 16:9.", "🎯 A scripted subject-tracking path on sample clips.", "🖱️ Drag and resize the frame yourself."] },
  ] },
  { id: "export-xml", date: "2026-10-12", badge: "New", category: "Export", title: "Export to XML: a real, downloadable demo project", likes: 6, blocks: [
    { t: "p", text: "Download a small XML or SRT file from the demo and open it in a video editor to see how an exported project looks." },
    { t: "window", title: "project.xml", rows: ["<xmeml version=\"4\">", "  <sequence>", "    <name>ClipForge demo</name>"] },
  ] },
  { id: "calendar", date: "2026-10-03", badge: "New", category: "Publish", title: "A social calendar you can schedule on", likes: 12, blocks: [
    { t: "p", text: "A working calendar for the demo: drag posts between days, write a caption and get hashtag ideas from a built-in script." },
    { t: "note", text: "Nothing is published and no account is connected." },
  ] },
  { id: "thumbnail", date: "2026-09-25", badge: "New", category: "Tools", title: "YouTube Thumbnail Maker", likes: 19, blocks: [
    { t: "p", text: "The first free tool: turn a link into thumbnail designs. The Tools menu now has its own dropdown." },
    { t: "poster", name: "podcast", caption: "Thumbnail maker preview" },
  ] },
  { id: "captions", date: "2026-09-15", badge: "Improved", category: "Captions", title: "Animated captions with six looks", likes: 10, blocks: [
    { t: "p", text: "Captions follow the clip word by word in yellow, pill, orange, box, pink and custom looks." },
    { t: "bullets", items: ["✏️ Edit the text and see it change in the clip.", "🌍 Language rows with a sample translation.", "🎛️ Custom colors and size."] },
  ] },
  { id: "navigation", date: "2026-09-01", badge: "Improved", category: "Website", title: "A new Features menu and a Tools dropdown", likes: 5, blocks: [
    { t: "p", text: "The navbar now groups every feature page in one menu, with a separate Tools dropdown and an accordion on phones." },
    { t: "steps", title: "Find the new menus", items: ["Hover Features to see every feature page.", "Open Tools for free tools.", "On a phone, tap the menu and open a group."] },
  ] },
];

export const fmtDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export function entryText(e: Entry) {
  return [e.title, e.category, ...e.blocks.map((b) => (b.t === "p" || b.t === "note" ? b.text : b.t === "bullets" ? b.items.join(" ") : b.t === "steps" ? `${b.title} ${b.items.join(" ")}` : b.t === "window" ? `${b.title} ${b.rows.join(" ")}` : b.caption))].join(" ").toLowerCase();
}
