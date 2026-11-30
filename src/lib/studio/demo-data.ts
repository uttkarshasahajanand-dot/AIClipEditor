import { DEFAULT_STYLE, evenWords, type AspectKey, type CapLine } from "@/lib/captions";
import type { Accounts, Category, Clip, ClipAnalysis, Post, Project, TranscriptSeg } from "./types";
import type { PlatformId } from "./platforms";
import { hash, rng } from "./mock";

/**
 * The sample workspace the Studio demo opens with. Everything here is written by hand and is fictional: the brand
 * ("Maker Hour"), the people, the transcripts, the scores and the social numbers. The footage is licensed Mixkit stock
 * video that already ships in /public/homepage (see SOURCES.md there), standing in for the original recordings.
 * Nothing in this file is produced by AI and nothing is sent anywhere.
 */

const DAY = 86400000;
const HOUR = 3600000;
export const DEMO_THUMB = (key: string) => `/studio-demo/thumbs/${key}.jpg`;
export const DEMO_COVER = (id: string) => `/studio-demo/covers/${id}.jpg`;
const VIDEO = (name: string) => `/homepage/videos/${name}.mp4`;

/* ---------- demo social accounts ---------- */

export type DemoAccount = { name: string; handle: string; followers: number; posts: number; since: string; blurb: string };

/** Fictional channels. Follower counts are made up. The accounts are not real and nothing connects to them. */
export const DEMO_ACCOUNTS: Record<PlatformId, DemoAccount> = {
  instagram: { name: "Maker Hour", handle: "@makerhour.studio", followers: 48200, posts: 214, since: "Connected Oct 3", blurb: "Reels and carousels for the podcast" },
  tiktok: { name: "Maker Hour", handle: "@makerhour", followers: 126400, posts: 188, since: "Connected Oct 3", blurb: "Short clips, posted most days" },
  youtube: { name: "Maker Hour", handle: "Maker Hour", followers: 31700, posts: 96, since: "Connected Oct 5", blurb: "Shorts plus full episodes" },
  facebook: { name: "Maker Hour Page", handle: "Maker Hour Page", followers: 9300, posts: 64, since: "Not connected", blurb: "Community page, reels reposted weekly" },
  linkedin: { name: "Maker Hour Studio", handle: "Maker Hour Studio", followers: 12900, posts: 71, since: "Connected Oct 9", blurb: "Founder and creator audience" },
  x: { name: "Maker Hour", handle: "@makerhour", followers: 7400, posts: 342, since: "Not connected", blurb: "Quotes and short highlights" },
};

export const SEED_ACCOUNTS: Accounts = { instagram: true, tiktok: true, youtube: true, facebook: false, linkedin: true, x: false };

/* ---------- projects and clips ---------- */

type Spk = { name: string; role: string };
type ClipSpec = {
  key: string;
  video: string;
  /** Playable window inside the stock video file, in seconds. */
  at: [number, number];
  aspect: AspectKey;
  /** Where the clip starts in the original recording, in seconds. */
  src: number;
  title: string;
  cat: Category;
  score: number;
  hook: string;
  reason: string;
  /** [speaker index, text]. Spread evenly over the clip. */
  lines: [number, string][];
  caption: string;
  tags: string[];
  /** Seconds into the stock file used for the thumbnail. */
  thumbAt: number;
};
type ProjectSpec = {
  id: string;
  name: string;
  file: string;
  cover: { video: string; at: number };
  duration: number;
  res: string;
  size: string;
  daysAgo: number;
  speakers: Spk[];
  share: number[];
  summary: string;
  topics: [string, number][];
  sentiment: string;
  filler: [number, number, string][];
  clips: ClipSpec[];
};

const PROJECTS: ProjectSpec[] = [
  {
    id: "p-maker",
    name: "The Maker Hour, Ep. 42: Building in Public",
    file: "maker-hour-ep42.mp4",
    cover: { video: "podcast", at: 3 },
    duration: 3492,
    res: "1920 x 1080",
    size: "2.4 GB",
    daysAgo: 13,
    speakers: [{ name: "Maya Chen", role: "Host" }, { name: "Daniel Ortiz", role: "Guest, founder" }],
    share: [46, 54],
    summary: "Maya talks with Daniel about sharing a product while it is still rough: the first public update, the customer email that changed the roadmap, the weekly numbers he tracks and why he ships the ugly version first.",
    topics: [["Building in public", 38], ["Customer feedback", 26], ["Metrics", 20], ["Shipping fast", 16]],
    sentiment: "Warm and practical",
    filler: [
      [0, 0, "Welcome back to The Maker Hour. Today I am joined by Daniel Ortiz, who has been posting his startup's progress every week for two years."],
      [1, 95, "Thanks for having me. I should say up front that I started doing this mostly because I was too nervous to launch quietly."],
      [0, 540, "Let's start at the beginning. What did the very first public update look like?"],
      [1, 585, "It was three sentences and a blurry screenshot. Eleven people read it, and two of them were my parents."],
      [0, 1440, "How do you decide what is safe to share and what stays private?"],
      [1, 1488, "Revenue and roadmap are open. Individual customer names and anything legal stay closed."],
      [0, 2310, "We have a few minutes left, so let's talk about habits."],
      [1, 2350, "Every Friday I write the update before I check email. If I wait until Monday it never happens."],
      [0, 3320, "Daniel, thank you. Where can people follow along?"],
      [1, 3345, "Everything is on the newsletter and the weekly posts. Come say hi."],
    ],
    clips: [
      { key: "maker-1", video: "podcast", at: [0.5, 9.8], aspect: "9:16", src: 252, title: "Why building in public beats a big launch", cat: "Hook", score: 96, hook: "A big launch gets you one good day. Posting every week gets you a year of them.",
        reason: "Opens with a clear claim in the first three seconds, then backs it with a concrete contrast.",
        lines: [[1, "A big launch gets you one good day."], [0, "And posting every week?"], [1, "That gets you a year of good days, because people watch you get better."]],
        caption: "A big launch gets you one good day. Posting every week gets you a year of them. Full conversation with Daniel Ortiz is on the channel.", tags: ["#buildinpublic", "#startup", "#founders", "#podcastclips"], thumbAt: 2.4 },
      { key: "maker-2", video: "auto-edit", at: [0.4, 10.6], aspect: "9:16", src: 1060, title: "The first customer email that changed our roadmap", cat: "Story", score: 93, hook: "One email from a customer deleted three months of plans.",
        reason: "A complete mini story with a turn: expectation, surprise, decision. Strong emotional payoff.",
        lines: [[1, "We had three months of features planned."], [1, "Then a customer wrote one email asking for something boring."], [0, "And you built that instead."], [1, "We did, and retention doubled in six weeks."]],
        caption: "One email from a customer deleted three months of planning. Here is what Daniel built instead, and why retention doubled.", tags: ["#startupstory", "#customerfeedback", "#productmanagement"], thumbAt: 4.2 },
      { key: "maker-3", video: "ed-interview", at: [1, 13.6], aspect: "1:1", src: 1865, title: "Three numbers I check every Monday", cat: "Insight", score: 91, hook: "If I could only look at three numbers, these are the three.",
        reason: "Specific and scannable. Lists work well as shareable clips and the speaker states them clearly.",
        lines: [[1, "If I could only look at three numbers, these are the three."], [1, "Weekly active users, the share who come back, and time to first value."], [0, "Not revenue?"], [1, "Revenue follows those. It never leads them."]],
        caption: "Three numbers. Every Monday. That is the whole dashboard. What would your three be?", tags: ["#metrics", "#saas", "#startuptips"], thumbAt: 6 },
      { key: "maker-4", video: "scene-presenter", at: [0.5, 12.6], aspect: "9:16", src: 2790, title: "Ship the ugly version first", cat: "Tip", score: 88, hook: "Your first version should embarrass you a little.",
        reason: "A short, practical rule people can apply today, delivered in plain words with a clean ending.",
        lines: [[1, "Your first version should embarrass you a little."], [1, "If it does not, you waited too long."], [0, "So how ugly is too ugly?"], [1, "If it solves the problem once, ship it."]],
        caption: "Your first version should embarrass you a little. If it solves the problem once, ship it.", tags: ["#shipit", "#mvp", "#indiehackers"], thumbAt: 5.5 },
    ],
  },
  {
    id: "p-webinar",
    name: "Founder Q&A Webinar: Pricing Your First Product",
    file: "founder-qa-webinar.mp4",
    cover: { video: "scene-speaker", at: 4 },
    duration: 2496,
    res: "1920 x 1080",
    size: "1.7 GB",
    daysAgo: 10,
    speakers: [{ name: "Priya Nair", role: "Host" }, { name: "Sam Brooks", role: "Guest speaker" }],
    share: [34, 66],
    summary: "A live Q&A where Sam answers audience questions about pricing a first product: the mistake of pricing too low, a simple test for a first price and how to respond when a customer says it is too expensive.",
    topics: [["Pricing", 44], ["Customer objections", 24], ["Positioning", 18], ["Early revenue", 14]],
    sentiment: "Confident and direct",
    filler: [
      [0, 0, "Thanks everyone for joining. I am Priya, and today Sam Brooks is answering your pricing questions live."],
      [1, 42, "Happy to be here. I made nearly every pricing mistake there is, so there is a lot to talk about."],
      [0, 560, "First question from the chat: how do you pick a number when you have no data?"],
      [1, 590, "You pick a number that makes you slightly uncomfortable and you watch what happens for two weeks."],
      [0, 1100, "A viewer asks if discounts help early on."],
      [1, 1130, "Only with a deadline and a reason. A permanent discount is just a lower price."],
      [0, 2380, "That is all we have time for. Thank you, Sam."],
    ],
    clips: [
      { key: "webinar-1", video: "scene-speaker", at: [0.5, 13], aspect: "16:9", src: 380, title: "The pricing mistake that cost us a year", cat: "Story", score: 94, hook: "We charged nine dollars for something worth ninety, and it took us a year to notice.",
        reason: "A vivid number, a confession and a lesson, all in one breath. Strong retention across the whole clip.",
        lines: [[1, "We charged nine dollars for something worth ninety."], [1, "It took us a year to notice, because everyone said yes."], [0, "That is a trap."], [1, "Yes. Easy yeses mean you are too cheap."]],
        caption: "Easy yeses mean you are too cheap. Sam Brooks on the pricing mistake that cost his team a year.", tags: ["#pricing", "#startup", "#founder", "#saas"], thumbAt: 5 },
      { key: "webinar-2", video: "scene-sofa-trio", at: [0.5, 11.4], aspect: "16:9", src: 888, title: "Charge more before you feel ready", cat: "Hook", score: 92, hook: "You will never feel ready to charge more. Do it anyway.",
        reason: "A bold opening line and two followers who react, which gives the clip natural energy.",
        lines: [[1, "You will never feel ready to charge more."], [0, "So when do you do it?"], [1, "When three people in a row do not flinch at the price."]],
        caption: "You will never feel ready to charge more. Here is the signal to look for instead.", tags: ["#pricingstrategy", "#smallbusiness", "#founders"], thumbAt: 5.5 },
      { key: "webinar-3", video: "wall-teacher", at: [2, 16], aspect: "1:1", src: 1390, title: "A simple test for your first price", cat: "Tip", score: 89, hook: "Here is a ten-minute test for your first price.",
        reason: "Step-by-step and easy to remember. Tips with a clear count tend to be saved and shared.",
        lines: [[1, "Here is a ten-minute test for your first price."], [1, "Ask five customers what they would be sad to lose."], [0, "And then?"], [1, "Price it at about a tenth of the value they describe."]],
        caption: "A ten-minute test for your first price. Save this one for later.", tags: ["#pricingtest", "#startuptips", "#entrepreneur"], thumbAt: 8 },
      { key: "webinar-4", video: "reframe-card", at: [3, 15], aspect: "4:5", src: 2042, title: "What to say when a customer says it is too expensive", cat: "Takeaway", score: 85, hook: "Do not defend the price. Ask a better question.",
        reason: "Gives a script people can use right away. Calm delivery and a clear final line.",
        lines: [[1, "Do not defend the price."], [1, "Ask them what result would make it worth it."], [0, "And if they have no answer?"], [1, "Then it was never about the price."]],
        caption: "Do not defend the price. Ask a better question.", tags: ["#sales", "#objections", "#pricing"], thumbAt: 9 },
    ],
  },
  {
    id: "p-vlog",
    name: "Weekend Vlog: My Creator Desk Setup Tour",
    file: "desk-setup-tour.mp4",
    cover: { video: "scene-vlogger", at: 3 },
    duration: 1448,
    res: "3840 x 2160",
    size: "3.1 GB",
    daysAgo: 8,
    speakers: [{ name: "Leo Alvarez", role: "Creator" }],
    share: [100],
    summary: "A solo tour of Leo's desk: the cheap upgrade that fixed his posture, how he resets when he runs out of ideas and why he films outdoors every Sunday.",
    topics: [["Desk setup", 40], ["Creative habits", 34], ["Gear on a budget", 26]],
    sentiment: "Relaxed and upbeat",
    filler: [
      [0, 0, "Hey everyone, welcome to the new desk. I have been meaning to show you this for weeks."],
      [0, 210, "Let's start with the monitor arm, because it freed up half my desk."],
      [0, 770, "Okay, quick break from gear. People keep asking how I come up with ideas."],
      [0, 1280, "That is the tour. Thanks for watching, see you next Sunday."],
    ],
    clips: [
      { key: "vlog-1", video: "scene-vlogger", at: [0.5, 13.6], aspect: "9:16", src: 75, title: "The $40 desk upgrade that fixed my posture", cat: "Tip", score: 87, hook: "Forty dollars fixed the back pain that cost me hundreds.",
        reason: "A concrete price and a relatable problem. Speaks straight to camera with steady pacing.",
        lines: [[0, "Forty dollars fixed the back pain that cost me hundreds."], [0, "It is just a monitor arm."], [0, "Raise the screen to eye level and everything else follows."]],
        caption: "Forty dollars. One monitor arm. Zero back pain. Full desk tour is on the channel.", tags: ["#desksetup", "#creatorlife", "#wfh", "#budgetgear"], thumbAt: 5 },
      { key: "vlog-2", video: "scene-island", at: [0.5, 9.5], aspect: "9:16", src: 510, title: "Where I go when I am out of ideas", cat: "Story", score: 82, hook: "When I run dry, I leave the desk.",
        reason: "Scenic footage with a personal line. Good for a calm, shareable moment.",
        lines: [[0, "When I run dry, I leave the desk."], [0, "A short walk by the water works better than any brainstorm."], [0, "Ideas show up when I stop chasing them."]],
        caption: "When I run dry, I leave the desk. Ideas show up when I stop chasing them.", tags: ["#creativeblock", "#contentcreator", "#mindset"], thumbAt: 4 },
      { key: "vlog-3", video: "scene-dunes", at: [0.5, 13.2], aspect: "16:9", src: 902, title: "Why I film outdoors every Sunday", cat: "Emotional", score: 84, hook: "One day a week, the camera leaves the house.",
        reason: "A personal reflection with a clear emotional beat. Wide landscape works well on YouTube.",
        lines: [[0, "One day a week, the camera leaves the house."], [0, "It resets how I see my own work."], [0, "Then I come back to the desk and everything feels lighter."]],
        caption: "One day a week, the camera leaves the house. It changes how everything else feels.", tags: ["#sundayreset", "#vlog", "#creatorjourney"], thumbAt: 6 },
    ],
  },
  {
    id: "p-live",
    name: "Friday Night Live: Community Game Night Replay",
    file: "game-night-replay.mp4",
    cover: { video: "gaming", at: 4 },
    duration: 5780,
    res: "1920 x 1080",
    size: "5.8 GB",
    daysAgo: 5,
    speakers: [{ name: "Jordan Lee", role: "Streamer" }, { name: "Chat", role: "Audience" }],
    share: [88, 12],
    summary: "A ninety-minute community stream: a last-second win, a penalty-kick bet that went wrong and chat voting on the next challenge. High-energy and full of reactions.",
    topics: [["Gameplay highlights", 46], ["Chat interaction", 30], ["Funny moments", 24]],
    sentiment: "High energy",
    filler: [
      [0, 0, "Okay chat, we are live. Friday night, snacks ready, let's go."],
      [0, 600, "Somebody just said I cannot win from here. Watch me."],
      [0, 1900, "Chat, the bet is simple: if I miss this one, I do a dare of your choice."],
      [0, 4200, "Vote now. Challenge one or challenge two, you have thirty seconds."],
      [0, 5700, "That was a great night. Thank you all for hanging out."],
    ],
    clips: [
      { key: "live-1", video: "gaming", at: [0.5, 12.4], aspect: "9:16", src: 1334, title: "Clutch win with one second left", cat: "Funny", score: 95, hook: "One second left and chat was already writing my obituary.",
        reason: "High tension, a loud payoff and an instant reaction. Peak engagement in the final three seconds.",
        lines: [[0, "One second left and chat was already writing my obituary."], [0, "Come on, come on, come on."], [0, "Yes! Did you see that? Did you see that?"]],
        caption: "One second left and chat was already writing my obituary. Friday Night Live, every Friday.", tags: ["#clutch", "#gamingmoments", "#livestream", "#fyp"], thumbAt: 7 },
      { key: "live-2", video: "soccer", at: [0.4, 7.7], aspect: "9:16", src: 2883, title: "The penalty-kick bet that went wrong", cat: "Funny", score: 89, hook: "I bet chat I could make this kick. Chat knew better.",
        reason: "A clear setup, a miss and a good reaction. Short and easy to loop.",
        lines: [[0, "I bet chat I could make this kick."], [0, "Chat knew better."], [0, "Okay, what is the dare?"]],
        caption: "I bet chat I could make this kick. Chat knew better. Dare in the next post.", tags: ["#funny", "#bet", "#streamer"], thumbAt: 3.5 },
      { key: "live-3", video: "reframe-card", at: [4, 19], aspect: "16:9", src: 4360, title: "Chat votes on the next challenge", cat: "Insight", score: 80, hook: "Chat gets one vote and thirty seconds to ruin my weekend.",
        reason: "Shows the community side of the stream. Slower pacing, so it scores lower on hook strength.",
        lines: [[0, "Chat gets one vote and thirty seconds to ruin my weekend."], [0, "Challenge one wins by a landslide."], [0, "I hate all of you. Thank you."]],
        caption: "Chat gets one vote and thirty seconds to ruin my weekend.", tags: ["#community", "#livestream", "#chatvotes"], thumbAt: 11 },
    ],
  },
  {
    id: "p-sample",
    name: "Founder Interview (sample recording)",
    file: "founder-interview-demo.mp4",
    cover: { video: "ed-interview", at: 3 },
    duration: 1880,
    res: "1920 x 1080",
    size: "1.2 GB",
    daysAgo: 0,
    speakers: [{ name: "Noor Haddad", role: "Interviewer" }, { name: "Alex Rivera", role: "Founder" }],
    share: [40, 60],
    summary: "Noor interviews Alex about deleting half of a product, a hiring lesson learned the hard way, how the team decides what not to build and advice for first-time founders.",
    topics: [["Product focus", 36], ["Hiring", 24], ["Prioritisation", 22], ["Founder advice", 18]],
    sentiment: "Thoughtful",
    filler: [
      [0, 0, "Alex, you run a team of twelve. Let's talk about what you cut."],
      [1, 25, "We removed nearly half of our features in one release. It was the best decision we made all year."],
      [0, 600, "Hiring was next. What went wrong?"],
      [1, 640, "I hired for skills and forgot to check how people handle disagreement."],
      [0, 1700, "Last question. If you could say one thing to a first-time founder?"],
    ],
    clips: [
      { key: "sample-1", video: "ed-interview", at: [0.5, 13.9], aspect: "9:16", src: 198, title: "Why we deleted half the product", cat: "Hook", score: 94, hook: "We deleted half of our product and revenue went up.",
        reason: "A surprising claim in the first sentence, supported by a result. Clear, quotable and complete.",
        lines: [[1, "We deleted half of our product and revenue went up."], [0, "That sounds backwards."], [1, "Fewer features meant people finally understood what we did."], [1, "Clarity beat choice every time."]],
        caption: "We deleted half of our product and revenue went up. Alex Rivera on why clarity beats choice.", tags: ["#productstrategy", "#startup", "#lessons", "#founders"], thumbAt: 5 },
      { key: "sample-2", video: "podcast", at: [0.4, 9.9], aspect: "1:1", src: 705, title: "The hiring lesson I learned the hard way", cat: "Story", score: 90, hook: "I hired the most talented person I ever met, and it almost broke the team.",
        reason: "A short story with tension and a lesson. Honest delivery holds attention.",
        lines: [[1, "I hired the most talented person I had ever met."], [1, "It almost broke the team."], [0, "What happened?"], [1, "Talent without trust does not scale."]],
        caption: "Talent without trust does not scale. The hiring lesson Alex learned the hard way.", tags: ["#hiring", "#leadership", "#startupstory"], thumbAt: 7 },
      { key: "sample-3", video: "scene-speaker", at: [0.5, 13], aspect: "9:16", src: 1170, title: "How we decide what not to build", cat: "Insight", score: 87, hook: "Our roadmap has a list of things we promise not to build.",
        reason: "A contrarian idea that is easy to repeat. Slightly slower pacing mid-clip.",
        lines: [[1, "Our roadmap has a list of things we promise not to build."], [0, "Why write that down?"], [1, "Because saying no is the hardest part of the job."]],
        caption: "Our roadmap has a list of things we promise not to build. Saying no is the job.", tags: ["#roadmap", "#productmanagement", "#focus"], thumbAt: 8.5 },
      { key: "sample-4", video: "auto-edit", at: [0.4, 10.7], aspect: "4:5", src: 1632, title: "Advice for first-time founders", cat: "Takeaway", score: 85, hook: "Talk to ten customers before you write a line of code.",
        reason: "A clear closing idea that stands on its own, with a friendly sign-off.",
        lines: [[1, "Talk to ten customers before you write a line of code."], [1, "Then talk to ten more."], [0, "That is the whole plan?"], [1, "It is most of it."]],
        caption: "Talk to ten customers before you write a line of code. Then talk to ten more.", tags: ["#founderadvice", "#startups", "#customerdiscovery"], thumbAt: 2.5 },
    ],
  },
];

/** The sample project that the "Use the sample video" flow produces. It is not in the workspace until that flow finishes. */
export const SAMPLE_PROJECT_ID = "p-sample";
export const SAMPLE_FILE_NAME = "founder-interview-demo.mp4";
export const SAMPLE_PREVIEW = VIDEO("ed-interview");

const round1 = (n: number) => Math.round(n * 10) / 10;

function analysisFor(key: string, score: number): ClipAnalysis {
  const r = rng(hash(key));
  const j = () => Math.round((r() - 0.5) * 10);
  const cap = (n: number) => Math.max(60, Math.min(99, n));
  return { hook: cap(score + j()), pacing: cap(score - 2 + j()), clarity: cap(score + 1 + j()), emotion: cap(score - 4 + j()) };
}

/** Caption lines for the player: each transcript segment is split into short chunks spread across its time span. */
export function linesFromTranscript(segs: TranscriptSeg[], videoStart: number, clipLen: number): CapLine[] {
  const out: CapLine[] = [];
  segs.forEach((seg, i) => {
    const s = videoStart + seg.off;
    const e = videoStart + (segs[i + 1]?.off ?? clipLen) - 0.08;
    const words = seg.text.split(/\s+/).filter(Boolean);
    const chunks: string[] = [];
    for (let k = 0; k < words.length; k += 4) chunks.push(words.slice(k, k + 4).join(" "));
    const per = (e - s) / Math.max(1, chunks.length);
    chunks.forEach((text, k) => {
      const line: CapLine = { s: round1(s + per * k), e: round1(s + per * (k + 1) - 0.05), text };
      line.words = evenWords(line);
      out.push(line);
    });
  });
  return out;
}

function buildClip(p: ProjectSpec, c: ClipSpec, createdAt: number): Clip {
  const [start, end] = c.at;
  const len = end - start;
  const transcript: TranscriptSeg[] = c.lines.map(([sp, text], i) => ({ off: round1((len * i) / c.lines.length), speaker: p.speakers[sp].name, text }));
  return {
    id: `c-${c.key}`, title: c.title, src: VIDEO(c.video), poster: DEMO_THUMB(c.key), thumb: DEMO_THUMB(c.key), srcDuration: ffDuration(c.video),
    start, end, score: c.score, category: c.cat, hook: c.hook, reason: c.reason, aspect: c.aspect, layout: "fill", focusX: 0.5, captionsOn: true,
    style: { ...DEFAULT_STYLE }, lines: linesFromTranscript(transcript, start, len),
    orig: { start, end, aspect: c.aspect, layout: "fill", focusX: 0.5, title: c.title }, createdAt,
    projectId: p.id, srcStart: c.src, srcEnd: round1(c.src + len), transcript, analysis: analysisFor(c.key, c.score), copy: { caption: c.caption, hashtags: c.tags },
  };
}

/** Lengths of the bundled stock files (measured with ffprobe). */
const DURATIONS: Record<string, number> = {
  podcast: 10.26, "auto-edit": 11.09, "ed-interview": 14.44, "scene-presenter": 13.14, "scene-speaker": 13.48, "scene-sofa-trio": 11.88,
  "wall-teacher": 21.52, "reframe-card": 21.94, "scene-vlogger": 14.26, "scene-island": 10.01, "scene-dunes": 13.89, gaming: 12.89, soccer: 8.13,
};
const ffDuration = (v: string) => DURATIONS[v] ?? 10;

function buildProject(p: ProjectSpec, createdAt: number): { project: Project; clips: Clip[] } {
  const clips = p.clips.map((c, i) => buildClip(p, c, createdAt + (p.clips.length - i) * 90000));
  const fromClips: [number, number, string][] = clips.flatMap((c) => (c.transcript ?? []).map((t): [number, number, string] => [p.speakers.findIndex((s) => s.name === t.speaker), (c.srcStart ?? 0) + t.off, t.text]));
  const transcript: TranscriptSeg[] = [...p.filler, ...fromClips].sort((a, b) => a[1] - b[1]).map(([sp, t, text]) => ({ off: Math.round(t), speaker: p.speakers[Math.max(0, sp)].name, text }));
  const project: Project = {
    id: p.id, name: p.name, kind: "demo", file: p.file, cover: DEMO_COVER(p.id), duration: p.duration, resolution: p.res, sizeLabel: p.size, createdAt,
    summary: p.summary, sentiment: p.sentiment, topics: p.topics.map(([label, share]) => ({ label, share })),
    speakers: p.speakers.map((s, i) => ({ name: s.name, role: s.role, share: p.share[i] ?? 0 })), transcript, status: "ready",
  };
  return { project, clips };
}

/** Builds the analysed sample project for the "Use the sample video" flow. */
export function buildSampleProject(now: number) {
  const spec = PROJECTS.find((p) => p.id === SAMPLE_PROJECT_ID)!;
  return buildProject(spec, now);
}

/* ---------- posts: publishing history, scheduled posts, one failure, one cancellation ---------- */

type Seed = { clip: string; platform: PlatformId; day: number; hour: number; status: Post["status"]; m?: [number, number, number, number]; error?: string; title?: string };

const SEEDS: Seed[] = [
  { clip: "maker-1", platform: "tiktok", day: -12, hour: 12, status: "published", m: [125400, 11200, 540, 1930] },
  { clip: "maker-1", platform: "instagram", day: -12, hour: 18, status: "published", m: [48200, 3900, 212, 640] },
  { clip: "maker-2", platform: "youtube", day: -11, hour: 9, status: "published", m: [22400, 1600, 98, 140] },
  { clip: "maker-2", platform: "linkedin", day: -10, hour: 8, status: "published", m: [9800, 612, 47, 88] },
  { clip: "webinar-1", platform: "linkedin", day: -9, hour: 10, status: "published", m: [14600, 980, 73, 160] },
  { clip: "maker-3", platform: "instagram", day: -8, hour: 17, status: "published", m: [18300, 1450, 64, 210] },
  { clip: "webinar-1", platform: "tiktok", day: -7, hour: 13, status: "published", m: [86900, 7400, 310, 1100] },
  { clip: "webinar-2", platform: "youtube", day: -6, hour: 9, status: "published", m: [16100, 1120, 55, 97] },
  { clip: "vlog-1", platform: "instagram", day: -5, hour: 19, status: "published", m: [27800, 2300, 120, 330] },
  { clip: "vlog-1", platform: "tiktok", day: -5, hour: 20, status: "published", m: [64200, 5800, 244, 780] },
  { clip: "live-1", platform: "tiktok", day: -3, hour: 21, status: "published", m: [212500, 24800, 1320, 4100] },
  { clip: "live-2", platform: "instagram", day: -2, hour: 20, status: "published", m: [31400, 2650, 143, 405] },
  { clip: "maker-4", platform: "youtube", day: -2, hour: 11, status: "failed", error: "Demo failure: the simulated YouTube connection expired. Retry to see it succeed." },
  { clip: "webinar-3", platform: "linkedin", day: -1, hour: 9, status: "cancelled" },
  { clip: "maker-3", platform: "linkedin", day: 0, hour: 99, status: "scheduled" },
  { clip: "webinar-2", platform: "tiktok", day: 1, hour: 9, status: "scheduled" },
  { clip: "maker-4", platform: "instagram", day: 1, hour: 17, status: "scheduled" },
  { clip: "vlog-3", platform: "youtube", day: 2, hour: 12, status: "scheduled" },
  { clip: "webinar-3", platform: "instagram", day: 3, hour: 9, status: "scheduled" },
  { clip: "live-1", platform: "instagram", day: 4, hour: 18, status: "scheduled" },
  { clip: "vlog-2", platform: "tiktok", day: 6, hour: 10, status: "scheduled" },
  { clip: "webinar-4", platform: "linkedin", day: 8, hour: 9, status: "scheduled" },
];

function platformCopy(c: Clip, platform: PlatformId): { title: string; caption: string } {
  const base = c.copy?.caption ?? `${c.hook}.`;
  if (platform === "youtube" || platform === "linkedin") return { title: c.title, caption: base };
  if (platform === "tiktok") return { title: c.title, caption: base.split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".") };
  return { title: c.title, caption: base };
}

function buildPosts(clips: Clip[], now: number): Post[] {
  const sod = new Date(now);
  sod.setHours(0, 0, 0, 0);
  const todayStart = sod.getTime();
  return SEEDS.map((s, i) => {
    const c = clips.find((x) => x.id === `c-${s.clip}`)!;
    // hour 99 means "a few hours from now today", so there is always one post coming up soon.
    const at = s.hour === 99 ? now + 4 * HOUR : todayStart + s.day * DAY + s.hour * HOUR + (hash(s.clip + s.platform) % 4) * 15 * 60000;
    const copy = platformCopy(c, s.platform);
    const post: Post = {
      id: `post-${i + 1}`, clipId: c.id, clipTitle: c.title, platform: s.platform, status: s.status, title: copy.title, caption: copy.caption, hashtags: c.copy?.hashtags ?? [],
      thumbUrl: c.thumb ?? c.poster, at, finishAt: null, error: s.error ?? null, createdAt: Math.min(at, now) - (s.status === "scheduled" ? (2 + (i % 4)) * HOUR : 20 * 60000),
      snap: { src: c.src, poster: c.poster, thumb: c.thumb, aspect: c.aspect, start: c.start, end: c.end, layout: c.layout, focusX: c.focusX, duration: c.srcDuration },
      projectId: c.projectId,
    };
    if (s.m) post.metrics = { views: s.m[0], likes: s.m[1], comments: s.m[2], shares: s.m[3] };
    return post;
  });
}

/** The full first-run workspace: four analysed projects, their clips, a month of publishing activity and demo accounts. */
export function seedWorkspace(now = Date.now()) {
  const projects: Project[] = [];
  const clips: Clip[] = [];
  PROJECTS.filter((p) => p.id !== SAMPLE_PROJECT_ID).forEach((spec) => {
    const built = buildProject(spec, now - spec.daysAgo * DAY - 3 * HOUR);
    projects.push(built.project);
    clips.push(...built.clips);
  });
  projects.sort((a, b) => b.createdAt - a.createdAt);
  return { projects, clips, posts: buildPosts(clips, now), accounts: { ...SEED_ACCOUNTS } };
}
