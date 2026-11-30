/**
 * The local documentation library behind the help center and the learning center.
 * ClipForge is a front-end preview: each article describes how the planned feature
 * is meant to work and links to the preview page that shows it. Nothing here
 * describes a shipped product.
 */
export type Doc = {
  slug: string;
  title: string;
  group: string;
  /** Learning-center category, when the article is also a tutorial card. */
  learn?: string;
  summary: string;
  steps?: string[];
  tip?: string;
  link?: { href: string; label: string };
  art?: { icon: string; chips: string[] };
};

export const HELP_GROUPS = [
  "Getting Started", "ClipAnything", "Submit Your Videos", "Customize Your Clips", "Edit Your Clips", "Manage Your Clips", "Publish Your Projects", "Export to XML", "Team Workspace", "Other Questions",
] as const;

const d = (slug: string, title: string, group: string, learn: string | undefined, summary: string, steps: string, tip: string, href?: string, icon = "▶", chips = ""): Doc => ({
  slug, title, group, learn, summary, steps: steps ? steps.split("|") : undefined, tip: tip || undefined,
  link: href ? { href, label: href === "/" ? "ClipForge home" : "See the preview page" } : undefined,
  art: { icon, chips: chips ? chips.split("|") : [] },
});

export const DOCS: Doc[] = [
  d("getting-started", "Introduction to ClipForge", "Getting Started", undefined, "ClipForge AI is a preview of a video clipping tool that turns long videos into short clips and polishes them with captions, reframing and B-roll.", "", ""),
  d("things-you-should-set-up-first", "Things you should set up first", "Getting Started", undefined, "Before the first project, plan to add a brand template, connect your social accounts and set up a team. None of these exist in the preview yet.", "Create a brand template|Connect your social accounts|Invite your team", "Start with the brand template: every clip you make later can reuse it.", "/features/brand-templates"),
  d("use-clipanything", "How to use ClipAnything to clip a video", "ClipAnything", "Upload & clip", "ClipAnything is meant to find moments in any kind of video, including footage with little speech, from visual, audio and sentiment cues.", "Submit a video link or file|Choose ClipAnything as the clipping model|Describe the moment you want, or leave it blank|Review the clips it returns", "Short, specific prompts work better than long ones.", "/features/clipanything", "✂", "ClipAnything|Any video"),
  d("use-prompts-to-clip", "How to use a prompt to clip any video moments", "ClipAnything", "Upload & clip", "Describe a moment in plain language and the tool would cut the matching sections.", "Open the prompt box on the upload screen|Write the moment you want|Submit and wait for the clips|Refine the prompt and run again", "Name who is speaking and what they talk about.", "/features/clipanything", "✎", "Include specific moments"),
  d("upload-your-video", "Upload your video", "Submit Your Videos", "Upload & clip", "Paste a link or choose a file to start a project. The preview's input only simulates this step.", "Paste a video link or choose a file|Pick a clip length and a language|Press Get clips|Wait for the project to finish", "Long recordings give the tool more to choose from.", "/", "↑", "Drop a link|Get clips in 1 click"),
  d("copilot-customize-output", "Use co-pilot to customize output", "Submit Your Videos", "Upload & clip", "Tell the tool how long clips should be and which topics matter before it runs.", "Open the customization panel|Set the clip length|Add topic keywords|Run the project", "Set a range if you only want part of a long video.", undefined, "⚙", "Clip length: 30s|Specific moments"),
  d("auto-import-youtube", "Auto import videos from YouTube", "Submit Your Videos", "Upload & clip", "Connect a channel so new uploads would arrive in your workspace on their own.", "Connect your YouTube channel|Choose which videos to import|Turn auto import on|New videos appear as projects", "Imported videos never change your channel.", undefined, "⟳", "Auto import"),
  d("edit-without-clipping", "Edit your video without clipping", "Edit Your Clips", "Quick start", "Use the editor on a whole video without cutting it into clips first.", "Choose Edit instead of Clip|Open the video in the editor|Apply captions, reframing or B-roll|Export the full video", "Turn on only the steps you need.", "/features/ai-video-editor", "▭", "Auto-edit"),
  d("captions-only", "Add animated captions to your video only", "Edit Your Clips", "Quick start", "Add styled, animated captions to a video and leave everything else alone.", "Open the Captions tool|Pick a caption style|Check the transcript|Export", "Fix names in the transcript before you export.", "/features/captions", "CC", "Captions"),
  d("reframe-only", "Reframe your video only", "Edit Your Clips", "Quick start", "Convert a video to 9:16, 1:1 or 16:9 while the subject stays in frame.", "Open Reframe|Choose an aspect ratio|Check the tracking box|Export", "Use manual reframe if the subject moves a lot.", "/features/ai-reframe", "⛶", "9:16|1:1|16:9"),
  d("broll-only", "Add B-Roll to your video only", "Edit Your Clips", "Quick start", "Add generated or uploaded B-roll over a talking video.", "Open the B-Roll tool|Choose auto or upload your own|Place the clips on the timeline|Export", "Keep B-roll under three seconds so the speaker stays in focus.", "/features/ai-b-roll", "▣", "B-Roll"),
  d("voiceover-only", "Add voice-over to your video only", "Edit Your Clips", "Quick start", "Generate a voice for a script or dub a video into another language.", "Open Voice-over or Dubbing|Choose a language and voice|Preview it|Export", "Review translated names before publishing.", "/features/ai-dubbing", "♪", "Dubbing"),
  d("create-brand-templates", "Create brand templates", "Customize Your Clips", "Brand & customization", "A brand template stores your font, colors, logo, captions and intro and outro cards so every clip matches.", "Open Brand templates|Choose a font and colors|Add your logo|Save as a template", "Save one template per platform.", "/features/brand-templates", "◧", "Brand templates"),
  d("upload-custom-font", "Upload custom font", "Customize Your Clips", "Brand & customization", "Use your own typeface for captions and titles.", "Open the font picker|Upload a .ttf, .otf or .woff file|Choose it for captions|Save to your template", "Use a bold weight for captions.", "/features/brand-templates", "Aa", "Brand Sans|Upload font"),
  d("customize-aspect-ratio", "Customize aspect ratio", "Customize Your Clips", "Brand & customization", "Choose the shape of your clips for each platform.", "Open the aspect ratio menu|Pick 9:16, 1:1 or 16:9|Check the crop|Save as default", "Vertical works for most feeds.", "/features/ai-reframe", "▯", "9:16|16:9"),
  d("upload-logo-and-overlay", "Upload logo and overlay", "Customize Your Clips", "Brand & customization", "Place a logo or a graphic overlay on every clip.", "Open Graphic overlay|Choose a PNG or JPG|Pick a corner|Save to your template", "Use a transparent PNG.", "/features/brand-templates", "▢", "YOUR LOGO"),
  d("create-asset-library", "Create asset library", "Customize Your Clips", "Brand & customization", "Keep logos, fonts, music and clips in one place for reuse.", "Open the Asset Library|Upload files|Tag them|Use them from the editor", "Name files clearly.", undefined, "▤", "Logo.png|background.png"),
  d("create-brand-vocabulary", "Create brand vocabulary", "Customize Your Clips", "Brand & customization", "List the names and terms that captions must spell correctly.", "Open Brand vocabulary|Add your brand words|Save|Captions will use them", "Add product and people names.", "/features/brand-templates", "“”", "ClipForge|ReframeAnything"),
  d("text-based-editing", "Text-based editing", "Edit Your Clips", "Editing", "Edit a video by editing its transcript: delete words to cut them.", "Open the transcript|Select words|Delete or retype them|The video follows", "Undo with Ctrl or Cmd Z.", "/features/enhance-audio", "¶", "Transcript"),
  d("timeline-based-editing", "Timeline-based editing", "Edit Your Clips", "Editing", "Trim, split and rearrange clips on a timeline.", "Open the timeline|Drag the ends to trim|Drag clips to reorder|Preview", "Zoom in for frame-level cuts.", "/features/ai-video-editor", "▭▭", "Timeline"),
  d("add-a-section", "Add a section to your video", "Edit Your Clips", "Editing", "Add another part of the source video to a clip.", "Select words in the transcript|Choose Add a section|Place it|Preview", "Sections keep captions in sync.", undefined, "＋", "Add a section"),
  d("manual-reframe", "Manual reframe", "Edit Your Clips", "Editing", "Drag the crop window yourself where automatic reframing misses.", "Open Reframe|Choose Manual|Drag and resize the frame|Preview", "Place the speaker's eyes on the upper third.", "/features/ai-reframe", "▣", "Manual"),
  d("manual-subject-tracking", "Manual subject tracking", "Edit Your Clips", "Editing", "Choose which person or object the frame should follow.", "Open Reframe|Choose Tracker|Click the subject|Preview", "Pick the subject at the start of the clip.", "/features/ai-reframe", "◎", "Tracker"),
  d("adjust-layout", "Adjust layout", "Edit Your Clips", "Editing", "Switch between fill, fit, split and other layouts.", "Open Layout|Pick a layout|Adjust the split|Preview", "Use split for two speakers.", "/features/ai-reframe", "▥", "Fill|Fit|Split"),
  d("add-text-overlay", "Add text overlay to your video", "Edit Your Clips", "Editing", "Add titles, names and labels on screen.", "Open Text|Choose a style|Type the text|Set its time range", "Keep text short.", undefined, "T", "Text overlay"),
  d("add-broll", "Add B-Roll to your video", "Edit Your Clips", "Editing", "Cover a talking section with B-roll.", "Open B-Roll|Auto generate or upload|Trim to fit|Preview", "Match the topic of the sentence.", "/features/ai-b-roll", "▣", "B-Roll"),
  d("intro-outro-cards", "Upload intro/outro cards", "Edit Your Clips", "Editing", "Open and close every clip with your own cards.", "Open Intro/outro|Upload a card|Set duration|Save to your template", "Keep intros under two seconds.", "/features/brand-templates", "▶▌", "Intro card|Outro card"),
  d("add-music", "Add music to your video", "Edit Your Clips", "Editing", "Add a music track under the voice.", "Open Music|Choose a track or upload|Set the volume|Preview", "Keep music well under the voice.", undefined, "♫", "Music"),
  d("speech-enhancement", "Speech enhancement", "Edit Your Clips", "Editing", "Reduce background noise and make the voice clearer and louder.", "Open Speech enhancement|Use the defaults or adjust each setting|Preview Original and Enhanced|Apply", "Listen to both versions on headphones.", "/features/enhance-audio", "((•))", "Original|Enhanced"),
  d("remove-filler-words-and-pauses", "Remove filler words and pauses", "Edit Your Clips", "Editing", "Find fillers, long pauses and restarts and cut them in one pass.", "Open Speech cleanup|Review the flagged words|Remove all or one by one|Preview", "Keep short pauses for rhythm.", "/features/enhance-audio", "✂", "um|you know|0.6s"),
  d("add-transitions", "Add transitions to your video", "Edit Your Clips", "Editing", "Smooth the cut between two sections.", "Select a cut|Open Transitions|Choose one|Preview", "Use one transition style per video.", undefined, "⇄", "Transitions"),
  d("auto-beep-censored-words", "Auto beep censored words", "Edit Your Clips", "Editing", "Bleep words you choose to censor.", "Open Censor|Add your list|Choose bleep or silence|Preview", "Include common spellings.", undefined, "✱", "Bleep"),
  d("keyboard-shortcuts", "Keyboard shortcuts", "Edit Your Clips", "Editing", "Faster editing with keys.", "Space plays and pauses|Cmd or Ctrl Z undoes|S splits at the playhead|Delete removes the selection", "Keep the shortcut list open while you learn.", undefined, "⌘", "Space|S|Delete"),
  d("export-to-xml", "Export to XML", "Export to XML", "Export", "Hand a project to Premiere Pro or DaVinci Resolve as an XML file.", "Open a project|Choose Export to XML|Download the file|Import it in your editor", "Keep the media files next to the XML.", "/features/export-to-xml", "‹/›", "XML|SRT"),
  d("bulk-download", "Bulk download", "Manage Your Clips", "Export", "Download many clips at once.", "Select clips|Choose Download|Pick a quality|Wait for the archive", "Name clips before downloading.", undefined, "⇩", "Bulk download"),
  d("download-hd", "Download HD", "Manage Your Clips", "Export", "Download a clip in high definition.", "Open a clip|Choose Download|Pick HD|Save", "Check the export size first.", undefined, "HD", "HD"),
  d("connect-social-accounts", "Connect your social media accounts", "Publish Your Projects", "Publish", "Link the accounts you publish to.", "Open Social accounts|Choose a platform|Sign in|Allow posting", "Use a professional account where the platform requires one.", "/features/calendar", "⛓", "YouTube|Instagram|TikTok"),
  d("publish-and-schedule", "Publish and schedule your videos", "Publish Your Projects", "Publish", "Post now or pick a time.", "Select a clip|Write the caption|Choose accounts|Post or schedule", "Schedule at your audience's busiest hours.", "/features/calendar", "▦", "Schedule"),
  d("create-a-team", "Create a team", "Team Workspace", "Team workspace", "Set up a shared workspace.", "Name your team|Add an image|Create it|Invite people", "Choose roles carefully.", "/features/team-workspace", "👥", "Create a team"),
  d("join-a-team", "Join a team", "Team Workspace", "Team workspace", "Accept an invitation to a team.", "Open the invitation|Sign in|Accept|Open the shared workspace", "Ask an admin for a new invite if it expired.", "/features/team-workspace", "→", "Join"),
  d("share-a-project", "Share a project", "Team Workspace", "Team workspace", "Give a teammate access to a project.", "Open the project|Choose Share|Add a teammate|Set their role", "Use Viewer for review only.", "/features/team-workspace", "⇪", "Share"),
];

export const findDoc = (slug: string) => DOCS.find((x) => x.slug === slug);

export const LEARN_CATEGORIES = ["Upload & clip", "Quick start", "Brand & customization", "Editing", "Export", "Publish", "Team workspace"] as const;

/** Search across title, summary, steps, group and tip. */
export function searchDocs(q: string, limit = 8) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return DOCS.filter((x) => [x.title, x.summary, x.group, x.tip ?? "", ...(x.steps ?? [])].some((f) => f.toLowerCase().includes(s))).slice(0, limit);
}
