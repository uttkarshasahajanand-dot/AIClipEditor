/**
 * Blog posts. The reference blog is OpusClip's own writing; these are original
 * ClipForge posts about the preview. Authors are invented sample names.
 */
export type Section = { heading: string; paragraphs: string[]; quote?: string; list?: string[] };
export type Author = { name: string; role: string; color: string };
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  author: Author;
  tag: "Product" | "Case Study" | "Guides" | "Creators" | "Company";
  date: string;
  minutes: number;
  featured?: boolean;
  cover: { kind: "text" | "photo"; poster?: string; bg?: string; label?: string };
  intro: string;
  sections: Section[];
};

const sam: Author = { name: "Sam Rivera", role: "Founder at ClipForge (sample)", color: "#f59e0b" };
const mara: Author = { name: "Mara Quinn", role: "Creator workflows (sample)", color: "#34d399" };
const theo: Author = { name: "Theo Banks", role: "Audio and music (sample)", color: "#38bdf8" };
const ines: Author = { name: "Ines Vale", role: "Commerce (sample)", color: "#f472b6" };
const priya: Author = { name: "Priya Nair", role: "Team productivity (sample)", color: "#a78bfa" };

const s = (heading: string, ...paragraphs: string[]): Section => ({ heading, paragraphs });

export const POSTS: Post[] = [
  { slug: "introducing-clipforge-preview", title: "Introducing ClipForge: a preview of long video into short clips", excerpt: "What this preview shows, what is simulated, and where it is going.", author: sam, tag: "Product", date: "2026-11-02", minutes: 5, featured: true, cover: { kind: "photo", poster: "ap-portrait" },
    intro: "ClipForge is a front-end preview of a tool that turns one long recording into a week of short videos. Before anything else, a note on honesty: nothing on this site processes a video yet.",
    sections: [
      s("What you can try today", "Every feature page is an interactive demonstration on licensed sample footage: captions that follow the speaker, a reframe crop you can drag, an audio sample you can switch between noisy and clean, a team workspace you can click through.", "Each demo says what is scripted. If a number or a name is invented, the page labels it."),
      { ...s("Why a preview first", "Building the experience before the engine lets us test the ideas with people: is the flow clear, are the words right, does the layout hold on a phone?", "It also keeps us honest: a demo that cannot work yet is easier to spot when it says so."), quote: "A demo that cannot work yet is easier to spot when it says so." },
      s("Where it is going", "The plan is a real pipeline: submit a video, get clips, edit them with your brand template, schedule them. The order of that work is not decided, and nothing here is a promise of a date."),
    ] },
  { slug: "how-a-radio-network-could-turn-audio-into-a-short-video-feed", title: "How a radio network could turn hours of audio into a feed of short video", excerpt: "A sample case study: the shape of a workflow, with invented numbers.", author: mara, tag: "Case Study", date: "2026-11-24", minutes: 6, cover: { kind: "text", bg: "#f6efe6", label: "Case study" },
    intro: "This is a sample story. The network, the people and the numbers are invented to show how a case study reads, and no real result is claimed.",
    sections: [
      s("The starting point", "A radio network records dozens of hours of talk each week. Most of it is heard once, live. The team wants short video from it without hiring an editing desk."),
      s("The workflow", "Each show is submitted after it airs. The tool proposes the strongest moments, a producer approves them, a brand template adds captions and a logo, and the clips are scheduled across the week.", "The producer's job shifts from cutting to choosing."),
      { ...s("What would count as success", "The questions that matter are how many approved clips per show, how long approval takes and whether the clips find an audience that the live show did not."), list: ["Approved clips per show", "Minutes from upload to approved", "Share of views from new listeners"] },
    ] },
  { slug: "a-tv-host-picks-and-edits-shorts-in-one-pass", title: "A television host picks and edits shorts in one pass", excerpt: "A sample story about reviewing clips like a producer.", author: ines, tag: "Case Study", date: "2026-11-21", minutes: 4, cover: { kind: "photo", poster: "ap-desk" },
    intro: "Another invented sample: a host who reviews clips the way a producer reviews a rough cut.",
    sections: [
      s("Reviewing, not editing", "The host sees ranked clips with the reasons they were picked and approves, trims or rejects each one."),
      s("Keeping the voice", "Captions and layout come from a saved template, so the host only judges the content.", "Everything the host changes is saved for the next batch."),
    ] },
  { slug: "a-software-team-speeds-up-clip-selection", title: "A software team speeds up clip selection", excerpt: "A sample story about dropping in a link and getting clips back.", author: priya, tag: "Case Study", date: "2026-11-18", minutes: 4, cover: { kind: "text", bg: "#e9eefb", label: "Case study" },
    intro: "An invented sample: a marketing team that records webinars and wants highlights without a long review.",
    sections: [
      s("From link to clips", "The team pastes a webinar link and describes the moments they want: customer questions, product demos, announcements."),
      s("Fewer steps", "The point of the sample is the shape: fewer handoffs between recording, selection and posting.", "Real numbers would come from real use, and there is none yet."),
    ] },
  { slug: "how-creators-could-earn-more-views-from-clipping", title: "How creators could earn more views from clipping", excerpt: "What a clip needs: a hook, captions that read on mute, and the right length.", author: mara, tag: "Creators", date: "2026-11-15", minutes: 7, cover: { kind: "text", bg: "#fdecec", label: "Creators" },
    intro: "Clipping works when each short stands on its own. Three habits matter more than any tool.",
    sections: [
      { ...s("Open with the point", "Start a clip on the sentence that makes someone stay. If the first two seconds are throat clearing, cut them."), list: ["Start on the claim, not the setup", "Keep one idea per clip", "End on the payoff"] },
      s("Make it work on mute", "Most feeds start silent. Captions that follow the words keep people in the clip."),
      s("Measure by watch time", "Views matter, but how much of each clip people watch tells you what to make next."),
    ] },
  { slug: "from-zero-to-a-first-clip-in-ten-minutes", title: "From zero to a first clip in ten minutes", excerpt: "A beginner's walk-through of the flow the preview demonstrates.", author: sam, tag: "Guides", date: "2026-11-11", minutes: 5, cover: { kind: "photo", poster: "wall-vlog" },
    intro: "Here is the flow the preview demonstrates, step by step. Remember the processing is simulated.",
    sections: [
      { ...s("Steps", "Start from the home page input."), list: ["Paste a video link or choose a file", "Pick a clip length", "Review the clips that come back", "Apply a brand template", "Export or schedule"] },
      s("Then what", "Open the Learning center for a tutorial on each step."),
    ] },
  { slug: "a-podcast-intro-in-minutes", title: "A podcast intro in minutes", excerpt: "Build a cold open from the best ten seconds of an episode.", author: theo, tag: "Guides", date: "2026-11-08", minutes: 4, cover: { kind: "photo", poster: "podcast" },
    intro: "A cold open sells the episode in ten seconds. Here is how to find yours.",
    sections: [
      s("Find the line", "Search the transcript for the sentence a guest says with the most energy."),
      s("Cut it clean", "Remove the filler words and pauses, add a caption and a short title card."),
    ] },
  { slug: "why-captions-decide-whether-a-clip-gets-watched", title: "Why captions decide whether a clip gets watched", excerpt: "On mute, the words are the video.", author: theo, tag: "Guides", date: "2026-11-04", minutes: 5, cover: { kind: "text", bg: "#fff5d6", label: "Guides" },
    intro: "Open a feed with the sound off and most videos are text. Captions are not decoration.",
    sections: [
      { ...s("What good captions do", "They follow the speaker's timing, highlight the word being said and stay out of the way of faces."), quote: "On mute, the words are the video." },
      s("Style without noise", "One color for emphasis is enough. Save it in a brand template so every clip matches."),
    ] },
  { slug: "reframing-a-podcast-without-losing-the-speaker", title: "Reframing a podcast without losing the speaker", excerpt: "Turning a wide shot into a vertical one that still follows the conversation.", author: priya, tag: "Product", date: "2026-10-30", minutes: 4, cover: { kind: "photo", poster: "wall-pod2" },
    intro: "A two-person podcast is wide; a phone is tall. Reframing is choosing who to follow.",
    sections: [
      s("Follow the speaker", "The crop window should move toward whoever is talking, smoothly and not on every word."),
      s("Know when to split", "When both people are active, a split layout beats a jumpy crop."),
    ] },
  { slug: "clean-up-a-recording-in-one-pass", title: "Clean up a recording in one pass", excerpt: "Noise, fillers, pauses and restarts, in the order that works.", author: theo, tag: "Guides", date: "2026-10-26", minutes: 6, cover: { kind: "photo", poster: "studio-vlog" },
    intro: "Order matters. Fix the sound first, then the delivery.",
    sections: [
      { ...s("The order", "Reduce background noise, then remove fillers and pauses, then restarts."), list: ["Noise first", "Fillers and pauses second", "Restarts and bad takes last"] },
      s("Check by ear", "Always compare the original and the cleaned version before you export."),
    ] },
  { slug: "what-a-brand-template-should-remember", title: "What a brand template should remember", excerpt: "Font, colors, logo, intro and outro, and the words your captions must spell right.", author: ines, tag: "Product", date: "2026-10-22", minutes: 4, cover: { kind: "text", bg: "#e8f6ee", label: "Product" },
    intro: "A template is a set of decisions you never want to make twice.",
    sections: [
      { ...s("The short list", "Everything that makes a clip look like yours."), list: ["Caption font and colors", "Logo and position", "Intro and outro cards", "Brand vocabulary"] },
      s("Per platform", "Keep one template per platform so a square clip and a vertical one each look right."),
    ] },
  { slug: "team-folders-that-stay-tidy", title: "Team folders that stay tidy", excerpt: "Names, favorites and a place for work in progress.", author: priya, tag: "Product", date: "2026-10-18", minutes: 3, cover: { kind: "photo", poster: "ed-interview" },
    intro: "A shared workspace gets messy in a week unless folders have a purpose.",
    sections: [
      s("Three folders is enough", "Favorites, in progress and scheduled covers most teams."),
      s("Name by what it is", "Names like Final or New 2 age badly. Use the show and the date."),
    ] },
  { slug: "what-we-mean-by-honest-demos", title: "What we mean by honest demos", excerpt: "How every demo on this site says what is scripted.", author: sam, tag: "Company", date: "2026-10-14", minutes: 3, cover: { kind: "text", bg: "#f1f1f3", label: "Company" },
    intro: "Every demo here is a front-end simulation. We say so on the page, near the demo.",
    sections: [
      s("Our rule", "If it is scripted, we say it is scripted. If a number is invented, we label it. If a link goes nowhere real, the button says so."),
      s("Why it matters", "A preview you can trust is more useful than a polished one you cannot."),
    ] },
  { slug: "one-webinar-a-week-of-posts", title: "One webinar, a week of posts: a simple plan", excerpt: "How to pick five clips from a long recording and give each one a day and a platform.", author: priya, tag: "Guides", date: "2026-11-27", minutes: 6, cover: { kind: "photo", poster: "wall-teacher" },
    intro: "A webinar is usually watched live once and then forgotten. This is a plain plan for turning one into a week of short posts. The example runs in the preview on sample footage, and nothing is posted.",
    sections: [
      s("Pick five moments, not fifty", "Open the ranked list of clips and choose five that each make sense on their own. A good clip has a clear first sentence, one idea and a natural end.", "Skip anything that needs the slide before it to make sense."),
      s("Give each clip a job", "One clip announces the main point. One answers a question from the audience. One shows a demo. One is a short lesson, and one points people to the full recording.", "Writing the job down first makes the caption easier to write."),
      s("Match the platform to the shape", "Vertical clips suit Reels, Shorts and TikTok. A square cut sits well on LinkedIn and Facebook. Choose the shape per clip instead of using one crop for everything."),
      s("Space them across the week", "Place the five posts on different days, one a day, and keep the strongest for the middle of the week. The calendar in the demo shows how that looks, with the statuses clearly marked as simulated."),
    ] },
  { slug: "how-ai-picks-a-highlight", title: "How an AI clipper picks a highlight, and where it can get it wrong", excerpt: "What a ranked list of moments means, and why a human check still matters.", author: mara, tag: "Guides", date: "2026-11-29", minutes: 5, cover: { kind: "photo", poster: "ap-talk" },
    intro: "Clip finders read a long recording and rank moments. It helps to know what that ranking does and does not tell you. In this preview the ranking is simulated, so the scores you see are sample data.",
    sections: [
      s("What a score is", "A score ranks clips against each other. A higher number means the moment looks stronger than the ones below it, based on cues such as a clear opening line, a pause before an answer or a change in energy.", "It is a way to decide what to look at first, not a prediction of views."),
      s("Where it can slip", "A moment can score well and still lose its meaning once it is cut out. A joke that depends on a story told ten minutes earlier is one example. A claim that needs a caveat is another."),
      s("Keep a person in the loop", "Treat the list as a shortlist. Play each clip, check the start and the end, and fix the captions. The editor is built around that check, because a ranked list is faster to review than a full recording."),
    ] },
  { slug: "a-posting-schedule-you-can-keep", title: "A posting schedule you can actually keep", excerpt: "Three posts a week beats a burst of fifteen. Here is how to plan it from the clips you already have.", author: mara, tag: "Creators", date: "2026-11-28", minutes: 4, cover: { kind: "photo", poster: "studio-vlog" },
    intro: "Consistency is easier when the work is done ahead of time. This is a short guide to a schedule you can keep, built from one long recording at a time. The scheduling in the preview is simulated.",
    sections: [
      s("Start smaller than you think", "Pick a number you could hit in your busiest week. Three posts is realistic for most people, and it is easy to raise later."),
      s("Cut once, post for weeks", "If one recording gives you six clips and you post three a week, that is two weeks of content from one sitting. The calendar makes the gap between recordings visible before it becomes a gap in your feed."),
      s("Mix the kinds of clip", "Alternate a quote, a short lesson and a story so your feed does not feel repetitive. Reordering is a drag on the calendar in the demo."),
    ] },
];

export const TAGS = ["All", "Product", "Case Study", "Guides", "Creators", "Company"] as const;
export const findPost = (slug: string) => POSTS.find((p) => p.slug === slug);
export const fmtPostDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
export const postText = (p: Post) => [p.title, p.excerpt, p.tag, p.author.name, p.intro, ...p.sections.flatMap((x) => [x.heading, ...x.paragraphs, ...(x.list ?? [])])].join(" ").toLowerCase();
