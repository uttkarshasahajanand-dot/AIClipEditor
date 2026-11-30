/**
 * Workflow cards for /mcp/inspiration and the "What people are building" row on
 * /mcp. Titles follow the reference's wording; the body text, authors and
 * prompts are original to ClipForge. ClipForge has no MCP server yet, so these
 * are prompts to copy as ideas, and the authors are invented samples.
 */
export const CATEGORIES = ["Creator & social", "E-commerce", "Music", "Fitness", "Productivity"] as const;
export type Category = (typeof CATEGORIES)[number];

export type ArtKind = "pair" | "phone" | "strip" | "chat" | "lang";

export type Workflow = {
  slug: string;
  title: string;
  category: Category;
  description: string;
  tags: string[];
  author: { name: string; role: string; color: string };
  art: { kind: ArtKind; clips: string[]; chips: string[] };
  what: string;
  why: string;
  needs: string[];
  steps: string[];
  prompt: string;
  tips: string[];
};

const A = {
  mara: { name: "Mara Quinn", role: "Sample author · creator workflows", color: "#f59e0b" },
  theo: { name: "Theo Banks", role: "Sample author · music and audio", color: "#38bdf8" },
  ines: { name: "Ines Vale", role: "Sample author · commerce", color: "#34d399" },
  jonas: { name: "Jonas Reed", role: "Sample author · fitness", color: "#f472b6" },
  priya: { name: "Priya Nair", role: "Sample author · team productivity", color: "#a78bfa" },
};

export const WORKFLOWS: Workflow[] = [
  {
    slug: "turn-any-longform-video-into-an-email-newsletter",
    title: "Turn any longform video into an email newsletter, using the ClipForge and newsletter MCPs",
    category: "Creator & social",
    description: "Your agent clips the best moments, pulls the transcript and drafts an issue around them, ready to review in your newsletter tool.",
    tags: ["newsletter", "transcript", "repurpose", "long video"],
    author: A.mara,
    art: { kind: "pair", clips: [], chips: ["ClipForge", "Newsletter"] },
    what: "A long recording becomes a short issue: three clips, the quotes behind them and a summary. The agent does the sorting so you only edit the final draft.",
    why: "Video holds more ideas than anyone has time to write up. Starting from the moments an audience already reacted to makes the draft sharper than starting from a blank page.",
    needs: ["A ClipForge MCP connection (planned: not available yet)", "A newsletter tool with its own MCP or an export you can paste", "The video link or file", "Claude, Cursor or any MCP-enabled agent"],
    steps: ["Hand the agent the video link and your newsletter's usual format.", "It finds the three strongest moments and clips them with captions.", "It pulls the transcript around each moment and picks the best quote.", "It drafts an issue: a short intro, the clips, the quotes and a closing line.", "You review the draft in your newsletter tool and send it yourself."],
    prompt: "Take this video [link]. Find the 3 strongest moments and clip each one with captions. For each, quote the best line from the transcript. Then draft a newsletter issue with a 2-sentence intro, the three clips with their quotes, and a one-line sign-off, in the tone of my last issue.",
    tips: ["Give the agent one previous issue to copy the voice from.", "Ask for a subject line with three options.", "Keep the clips under 45 seconds so they play inline."],
  },
  {
    slug: "add-captions-to-multiple-videos-in-bulk",
    title: "Add captions to multiple videos in bulk, straight from your computer",
    category: "Creator & social",
    description: "Point the agent at a folder of videos and get every one captioned in your brand style, with a report of what changed.",
    tags: ["captions", "bulk", "brand template", "batch"],
    author: A.mara,
    art: { kind: "phone", clips: ["ap-portrait"], chips: ["WATCH YOUR", "BUSINESS", "GROW AND"] },
    what: "Instead of captioning one video at a time, the agent walks a folder, captions each file with your saved template and lists the results.",
    why: "Bulk work is where automation pays back fastest: the rules are the same every time and checking a list is quicker than redoing each file.",
    needs: ["A ClipForge MCP connection (planned)", "A folder of videos on your computer", "A saved brand template", "An agent that can read local files"],
    steps: ["Tell the agent which folder to process.", "It lists the videos and checks each one's length and language.", "It captions every video with your brand template.", "It flags any file where captions look unsure.", "You review the flagged ones and approve the rest."],
    prompt: "Look in ~/Videos/to-caption. For every video there, add captions using my default brand template and save the result next to the original with '-captioned' in the name. Give me a table of file, length and any caption confidence warnings.",
    tips: ["Run a folder of three first to check the template.", "Ask for the flagged-file list first, before exporting.", "Keep originals: always write new files."],
  },
  {
    slug: "count-down-to-your-release-with-studio-session-clips",
    title: "Count down to your release with studio session clips",
    category: "Music",
    description: "Turn hours of studio footage into a daily countdown of short clips, each labelled with how many days are left.",
    tags: ["music", "countdown", "release", "studio"],
    author: A.theo,
    art: { kind: "strip", clips: ["studio-vlog", "ap-talk", "wall-vlog"], chips: ["2 days", "Tomorrow", "Out now"] },
    what: "The agent scans your session recordings, picks one good moment per day and labels each clip with the countdown, so a release feels like an event.",
    why: "Fans follow a story. A daily clip that ends on a date gives each post a reason to exist without you planning every one by hand.",
    needs: ["A ClipForge MCP connection (planned)", "Your session recordings", "Your release date", "A scheduling tool or the ClipForge scheduler (planned)"],
    steps: ["Give the agent the recordings and the release date.", "It picks one moment per day, counting back from the release.", "It captions each clip and adds the day label.", "It reframes everything to vertical.", "It queues one clip per day for your approval."],
    prompt: "My single comes out on [date]. Here are 8 hours of studio session recordings [folder]. Pick one standout 20-second moment per day for the 7 days before release, add captions, add a 'N days' label to each, reframe to 9:16 and queue them as drafts, one per day.",
    tips: ["Save the best moment for release day.", "Ask for a mix of playing and talking moments.", "Keep labels on screen for the first two seconds only."],
  },
  {
    slug: "turn-a-live-shopping-replay-into-one-clip-per-product",
    title: "Turn a live shopping replay into one clip per product",
    category: "E-commerce",
    description: "Split a long selling session into a clean clip for each product you showed, with names and prices on screen.",
    tags: ["live shopping", "products", "replay", "labels"],
    author: A.ines,
    art: { kind: "strip", clips: ["laughing", "ap-portrait", "ap-desk"], chips: ["Serum", "Night Cream", "SPF 50"] },
    what: "The agent reads the replay's transcript, finds where each product is introduced and cuts one clip per product with a label.",
    why: "A two-hour replay is hard to share, but a 30-second clip of one product is easy to post and easy to link to from a product page.",
    needs: ["A ClipForge MCP connection (planned)", "The replay link or file", "Your product list with names", "Your store's product links"],
    steps: ["Give the agent the replay and the product list.", "It finds each point where a product is first shown.", "It cuts a clip per product, ending when you move on.", "It adds the product name as an on-screen label.", "It lists each clip next to its product link."],
    prompt: "Here is my live shopping replay [link] and my product list [names]. Cut one clip per product, from when I first show it until I move to the next. Add the product name as a label, caption it, reframe to 9:16, and give me a table of product, clip and timestamp.",
    tips: ["Say the product names aloud on the stream to help matching.", "Cap clips at 45 seconds.", "Check prices on screen are still current."],
  },
  {
    slug: "polish-every-loom-before-it-goes-to-a-customer",
    title: "Polish every Loom before it goes to a customer",
    category: "Productivity",
    description: "Trim the dead air, cut the fillers and add captions to a screen recording before you send it.",
    tags: ["screen recording", "filler words", "customer", "polish"],
    author: A.priya,
    art: { kind: "chat", clips: ["ed-interview", "ap-desk"], chips: ["4:12 → 3:31", "Can you resend?"] },
    what: "The agent shortens a recorded walkthrough by cutting pauses and fillers, then captions it so it works on mute.",
    why: "A shorter, cleaner video gets watched to the end. The cut is mechanical, so there is no reason to do it by hand.",
    needs: ["A ClipForge MCP connection (planned)", "The recording link or file", "Your preferred caption style"],
    steps: ["Give the agent the recording.", "It marks pauses, fillers and restarts.", "It removes them, keeping a short pause between ideas.", "It adds captions and checks names are spelled right.", "It returns the new link with the time saved."],
    prompt: "Clean up this recording [link] for a customer. Remove filler words, long pauses and restarts, keep natural pauses under half a second, add captions, and tell me the before and after length.",
    tips: ["Give the agent customer and product names to spell correctly.", "Keep the first ten seconds intact.", "Ask for a short summary line you can paste into the email."],
  },
  {
    slug: "turn-one-product-video-into-three-language-markets",
    title: "Turn one product video into three language markets",
    category: "E-commerce",
    description: "Dub and caption a single product video into three languages, each reframed for the market's favourite platform.",
    tags: ["dubbing", "translation", "markets", "captions"],
    author: A.ines,
    art: { kind: "lang", clips: ["ap-portrait"], chips: ["Hey, it's Vivi", "Hola, es Vivi", "Salut, c'est Vivi"] },
    what: "One master video becomes three localized versions: translated captions, a dubbed voice where you want one and a format per market.",
    why: "Localizing is slow when each language is its own project. Treating it as one job with three outputs keeps the versions consistent.",
    needs: ["A ClipForge MCP connection (planned)", "The master video", "Your three target languages and platforms"],
    steps: ["Give the agent the video and the three languages.", "It translates the transcript and checks product names.", "It dubs or captions each version as you chose.", "It reframes each for the market's main platform.", "It returns three clips with their language labels."],
    prompt: "Localize this product video [link] into Spanish, French and Japanese. Keep the product name untranslated, dub the voice, add captions in each language, reframe to 9:16, and label the files with the language code.",
    tips: ["Have a native speaker review the first version.", "Keep brand words in a vocabulary list.", "Do one language first to check the voice."],
  },
  {
    slug: "make-every-clip-match-your-album-art",
    title: "Make every clip match your album art",
    category: "Music",
    description: "Pull colors and fonts from your cover art and apply them to every clip's captions and frame.",
    tags: ["brand", "colors", "fonts", "album art"],
    author: A.theo,
    art: { kind: "phone", clips: ["studio-vlog"], chips: ["GOOD SIGNAL", "ref_style"] },
    what: "The agent reads your cover art, builds a brand template from its palette and type, and applies it to every clip you have.",
    why: "A consistent look is what makes a release recognisable. Deriving it from the art means you never pick colors by eye again.",
    needs: ["A ClipForge MCP connection (planned)", "Your album art image", "A set of clips or a project"],
    steps: ["Give the agent the cover art and your clips.", "It extracts a palette and picks matching fonts.", "It saves them as a brand template.", "It applies the template to every clip.", "It shows before and after for three clips."],
    prompt: "Here is my album art [image]. Build a brand template from its colors and a matching font, name it 'Album', and apply it to every clip in my 'Release' project. Show me before and after for three clips.",
    tips: ["Pick one accent color for captions.", "Keep text high contrast.", "Save the template so future clips match."],
  },
  {
    slug: "label-every-exercise-in-your-workout-clips",
    title: "Label every exercise in your workout clips",
    category: "Fitness",
    description: "Add a name and a rep count to each exercise as it appears in your workout videos.",
    tags: ["fitness", "labels", "exercises", "workout"],
    author: A.jonas,
    art: { kind: "strip", clips: ["ap-desk", "ap-talk", "wall-vlog"], chips: ["Squat", "Deadlift", "Plank"] },
    what: "The agent recognises when you start each exercise from your spoken cues and adds a label with the name and reps.",
    why: "Viewers follow along better when each move is named on screen, and labels make clips searchable.",
    needs: ["A ClipForge MCP connection (planned)", "Your workout recordings", "Your exercise list or spoken cues"],
    steps: ["Give the agent the recordings and your exercise list.", "It finds each exercise from the transcript.", "It adds a name label at the start of each.", "It adds a rep count where you say it aloud.", "It exports one clip per exercise."],
    prompt: "Here is my workout video [link]. Find each exercise from what I say, add a label with the exercise name for its first 3 seconds, add the rep count if I say it, and export one clip per exercise.",
    tips: ["Say the exercise name when you start.", "Count reps out loud.", "Use short labels that fit on a phone."],
  },
  {
    slug: "ship-a-clean-sponsor-safe-cut-of-every-clip",
    title: "Ship a clean, sponsor-safe cut of every clip",
    category: "Productivity",
    description: "Bleep or cut profanity and flagged phrases so every clip is safe to show to a sponsor.",
    tags: ["sponsor", "profanity", "brand safe", "review"],
    author: A.priya,
    art: { kind: "chat", clips: ["podcast", "wall-pod2"], chips: ["Brand safe", "Export all"] },
    what: "The agent scans clips for words you flag, bleeps or removes them and gives you a report of what changed.",
    why: "Sponsors often have a short list of words to avoid. Checking it automatically is quicker and more consistent than listening to every clip.",
    needs: ["A ClipForge MCP connection (planned)", "Your clips", "Your list of flagged words"],
    steps: ["Give the agent your flag list and clips.", "It finds every match in the transcripts.", "It bleeps or cuts each one as you chose.", "It rechecks the result.", "It exports the clean set with a change report."],
    prompt: "Scan every clip in 'Season 2' for these words: [list]. Bleep any match, recheck the transcript afterwards, export the clean versions and give me a report of clip, word and timestamp.",
    tips: ["Bleep rather than cut when timing matters.", "Include common misspellings in the list.", "Keep the report with the sponsor deliverable."],
  },
  {
    slug: "cut-an-outdated-price-out-of-every-clip",
    title: "Cut an outdated price out of every clip you've made",
    category: "E-commerce",
    description: "Find every clip where an old price is spoken or shown and either trim it or flag it for a re-record.",
    tags: ["pricing", "search", "cleanup", "catalog"],
    author: A.ines,
    art: { kind: "strip", clips: ["ap-portrait", "laughing"], chips: ["Old price", "Updated"] },
    what: "The agent searches transcripts across your clips for the old price, trims short mentions and lists the ones that need a new take.",
    why: "Prices change faster than videos. A search across everything you have made finds the clips that would mislead a customer.",
    needs: ["A ClipForge MCP connection (planned)", "Your library of clips", "The old and new prices"],
    steps: ["Give the agent the old price and the library.", "It searches every transcript for the number.", "It trims clips where the mention is short.", "It lists clips that need a re-record.", "It republishes the fixed ones for your approval."],
    prompt: "Search every clip I have for mentions of the price '$49'. Where the mention is under 3 seconds, trim it out. For the rest, list the clip and timestamp so I can re-record. Do not publish anything until I approve.",
    tips: ["Search for spoken and written forms of the price.", "Check on-screen text separately.", "Keep a log of what was changed."],
  },
  {
    slug: "turn-your-best-clip-into-a-three-way-hook-test",
    title: "Turn your best clip into a three-way hook test",
    category: "Creator & social",
    description: "Make three versions of one clip with different opening hooks and compare which one holds viewers.",
    tags: ["hooks", "testing", "variants", "growth"],
    author: A.mara,
    art: { kind: "strip", clips: ["ap-portrait", "ap-talk", "laughing"], chips: ["Hook A", "Hook B", "Hook C"] },
    what: "From one winning clip the agent writes three different opening lines, renders three variants and queues them so you can compare results.",
    why: "The first two seconds decide whether anyone watches. Testing three hooks on the same content shows which opening works for your audience.",
    needs: ["A ClipForge MCP connection (planned)", "Your best clip", "A scheduling tool (planned) or manual posting"],
    steps: ["Give the agent the clip and what it is about.", "It proposes three opening hooks.", "It renders three variants with the hooks on screen.", "It queues them at similar times on different days.", "It reports views after a week."],
    prompt: "Take this clip [link]. Write three different opening hooks, one a question, one a bold claim, one a curiosity gap. Render three variants with each hook as text for the first 2 seconds, and queue them as drafts on three different days.",
    tips: ["Change only the hook between versions.", "Post at similar times of day.", "Wait for at least a few days of data."],
  },
  {
    slug: "clip-old-video-while-its-hot",
    title: "Catch the algorithm reviving an old video and clip it while it's hot",
    category: "Creator & social",
    description: "Spot an older video suddenly getting views and clip it into fresh shorts while the interest lasts.",
    tags: ["trends", "analytics", "old videos", "timing"],
    author: A.mara,
    art: { kind: "strip", clips: ["podcast", "wall-pod2", "studio-vlog"], chips: ["+340%", "Clip the surge"] },
    what: "The agent checks your channel analytics for a video with a sudden jump in views, finds the part people are watching and clips it.",
    why: "Interest is short-lived. Acting within a day or two catches the audience while they are looking.",
    needs: ["A ClipForge MCP connection (planned)", "Access to your channel analytics through another MCP or an export", "The video itself"],
    steps: ["Give the agent your analytics export.", "It finds videos whose views jumped against their baseline.", "It finds the most-watched section of each.", "It clips and captions that section.", "It drafts a post for you to approve."],
    prompt: "Here is my channel analytics export [file]. Find any video older than 90 days whose daily views are more than 3x its average this week. For each, find the most-watched section, clip it with captions, and draft a post. Do not publish.",
    tips: ["Check weekly rather than daily.", "Ask for the retention curve if you have it.", "Link back to the full video in the post."],
  },
  {
    slug: "clip-the-moments-your-live-chat-exploded",
    title: "Clip the moments your live chat exploded",
    category: "Creator & social",
    description: "Use your chat replay to find the minutes where reactions spiked and clip those moments from the stream.",
    tags: ["livestream", "chat", "highlights", "vod"],
    author: A.mara,
    art: { kind: "chat", clips: ["wall-vlog", "ap-talk"], chips: ["CLIP IT", "LOL"] },
    what: "The agent builds a timeline of chat activity, finds the spikes against your normal baseline and clips a window around each one.",
    why: "Chat reacts to context a video-only model can miss. A spike in messages is a timestamped vote from the people who were there.",
    needs: ["A ClipForge MCP connection (planned)", "The stream recording", "The chat replay or an exported chat log"],
    steps: ["Give the agent the recording and the chat log.", "It counts messages per ten seconds across the stream.", "It flags windows far above your baseline.", "It starts each clip a little before the spike, since chat reacts afterwards.", "It ranks the clips by how big the spike was."],
    prompt: "Here is last night's stream [link] and the chat log [file]. Build a messages-per-10-seconds timeline, find the 5 biggest spikes against the baseline, and clip a window starting 30 seconds before each. Caption and reframe them vertical and rank them by spike size.",
    tips: ["Start the clip before the spike, not at it.", "Count emote walls as messages.", "Quote the funniest chat line in the caption."],
  },
];

export const findWorkflow = (slug: string) => WORKFLOWS.find((w) => w.slug === slug);

/** Search and filter together: the query matches title, description, category, tags and author. */
export function filterWorkflows(list: Workflow[], category: Category | "All", query: string) {
  const q = query.trim().toLowerCase();
  return list.filter((w) => {
    if (category !== "All" && w.category !== category) return false;
    if (!q) return true;
    return [w.title, w.description, w.category, w.author.name, ...w.tags].some((f) => f.toLowerCase().includes(q));
  });
}
