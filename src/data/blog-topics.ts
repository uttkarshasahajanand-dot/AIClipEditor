/**
 * The topics the blog index filters by. Each post belongs to one topic. This sits beside the posts instead of inside
 * them, so the article pages and their tags are unchanged.
 */
export const TOPICS = ["Video Repurposing", "AI Video", "Social Media", "Content Creation", "Video Editing", "Creator Tips", "Product Updates"] as const;
export type Topic = (typeof TOPICS)[number];

const MAP: Record<string, Topic> = {
  "introducing-clipforge-preview": "Product Updates",
  "how-a-radio-network-could-turn-audio-into-a-short-video-feed": "Video Repurposing",
  "a-tv-host-picks-and-edits-shorts-in-one-pass": "Video Repurposing",
  "a-software-team-speeds-up-clip-selection": "AI Video",
  "how-ai-picks-a-highlight": "AI Video",
  "how-creators-could-earn-more-views-from-clipping": "Social Media",
  "one-webinar-a-week-of-posts": "Social Media",
  "from-zero-to-a-first-clip-in-ten-minutes": "Creator Tips",
  "a-posting-schedule-you-can-keep": "Creator Tips",
  "a-podcast-intro-in-minutes": "Content Creation",
  "clean-up-a-recording-in-one-pass": "Content Creation",
  "why-captions-decide-whether-a-clip-gets-watched": "Video Editing",
  "reframing-a-podcast-without-losing-the-speaker": "Video Editing",
  "what-a-brand-template-should-remember": "Product Updates",
  "team-folders-that-stay-tidy": "Product Updates",
  "what-we-mean-by-honest-demos": "Product Updates",
};

export const topicOf = (slug: string): Topic => MAP[slug] ?? "Product Updates";

/** The picture for each post: a licensed still that is already in /public. */
const IMG: Record<string, string> = {
  "introducing-clipforge-preview": "/resources/blog/posters/ap-portrait.jpg",
  "how-a-radio-network-could-turn-audio-into-a-short-video-feed": "/resources/blog/posters/wall-pod2.jpg",
  "a-tv-host-picks-and-edits-shorts-in-one-pass": "/resources/blog/posters/ap-desk.jpg",
  "a-software-team-speeds-up-clip-selection": "/homepage/posters/wall-webinar.jpg",
  "how-ai-picks-a-highlight": "/resources/blog/posters/ap-talk.jpg",
  "how-creators-could-earn-more-views-from-clipping": "/homepage/posters/scene-vlogger.jpg",
  "one-webinar-a-week-of-posts": "/resources/blog/posters/wall-teacher.jpg",
  "from-zero-to-a-first-clip-in-ten-minutes": "/resources/blog/posters/wall-vlog.jpg",
  "a-posting-schedule-you-can-keep": "/resources/blog/posters/studio-vlog.jpg",
  "a-podcast-intro-in-minutes": "/resources/blog/posters/podcast.jpg",
  "clean-up-a-recording-in-one-pass": "/homepage/posters/scene-speaker.jpg",
  "why-captions-decide-whether-a-clip-gets-watched": "/resources/blog/posters/laughing.jpg",
  "reframing-a-podcast-without-losing-the-speaker": "/homepage/posters/scene-sofa-trio.jpg",
  "what-a-brand-template-should-remember": "/homepage/posters/scene-presenter.jpg",
  "team-folders-that-stay-tidy": "/resources/blog/posters/ed-interview.jpg",
  "what-we-mean-by-honest-demos": "/homepage/posters/scene-lifestyle.jpg",
};
export const imageOf = (slug: string) => IMG[slug] ?? "/homepage/posters/scene-presenter.jpg";

/** The reads we would point a new visitor to first. These are editors' picks, not a popularity ranking. */
export const START_HERE = [
  "from-zero-to-a-first-clip-in-ten-minutes",
  "why-captions-decide-whether-a-clip-gets-watched",
  "one-webinar-a-week-of-posts",
  "a-posting-schedule-you-can-keep",
];
