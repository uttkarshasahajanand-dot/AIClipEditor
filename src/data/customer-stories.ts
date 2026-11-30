/**
 * Sample customer stories. ClipForge has no customers yet: every person, company,
 * quote and number here is invented for the layout and labelled "Sample" on the page.
 * The people in the clips are anonymous stock performers.
 */
export type Person = { name: string; role: string; clip: string };

export const ROW_CREATORS: Person[] = [
  { name: "Nora Whitfield", role: "Travel vlogger", clip: "wall-vlog" },
  { name: "Mateo Alvarez", role: "Interview podcast", clip: "ed-interview" },
  { name: "The Late Shift", role: "Comedy podcast", clip: "podcast" },
  { name: "Wonder Weekly", role: "Explainer channel", clip: "ap-talk" },
  { name: "Duo Strings", role: "Music duo", clip: "laughing" },
];
export const ROW_PROS: Person[] = [
  { name: "Dana Okafor", role: "Startup investor", clip: "wall-lecturer" },
  { name: "Ray Castellanos", role: "Sales coach", clip: "wall-coach" },
  { name: "The Money Hour", role: "Business show", clip: "talk-show" },
  { name: "Ines Brandt", role: "Media analyst", clip: "ap-desk" },
  { name: "Late Night Gear", role: "Tech podcast", clip: "ed-pod" },
];
export const ROW_BUSINESSES: Person[] = [
  { name: "Harbor Hockey", role: "Sports team", clip: "wall-teacher" },
  { name: "Brightly", role: "Marketing software", clip: "wall-webinar" },
  { name: "Canal Radio", role: "Broadcast network", clip: "wall-pod2" },
  { name: "Stride Sports", role: "Streaming network", clip: "studio-vlog" },
  { name: "Open Forge", role: "Developer platform", clip: "ap-portrait" },
];

export type Stat = { big: string; label: string; quote: string; name: string; role: string };
export const STATS: Stat[] = [
  { big: "6M", label: "views gained", quote: "One clip from a long recording reached millions of views for a client.", name: "Priya Anand", role: "Talent agency" },
  { big: "10,044%", label: "views increase", quote: "A day after posting, views were a hundred times higher than my usual.", name: "Abi Lowe", role: "Short-form creator" },
  { big: "70%", label: "revenue increase", quote: "Short clips from my webinars brought in noticeably more client calls.", name: "Elena Dray", role: "Attorney" },
  { big: "654%", label: "views increase", quote: "Growth this large is hard to believe, but the dashboard shows it.", name: "Jon Greer", role: "Consultant" },
  { big: "64%", label: "subscription increase", quote: "Subscribers climbed in weeks after we started posting clips every day.", name: "Rico Hale", role: "Home services channel" },
  { big: "140 hours", label: "watch time", quote: "A week of clips produced more watch time than a year of long videos.", name: "Tess Ritter", role: "Law podcast" },
  { big: "300%", label: "cost reduction", quote: "Our shorts team now costs a third of what it did.", name: "Sam Mireles", role: "Media studio" },
];

export type Success = { title: string; quote: string; name: string; role: string; clip: string; slug: string };
export const SUCCESS: Success[] = [
  { title: "How a radio network could turn hours of audio into a feed of short video", quote: "“We turned to automation to remove the bottlenecks between us and growth.”", name: "Alex Stern", role: "Head of digital, Canal Radio (sample)", clip: "wall-pod2", slug: "how-a-radio-network-could-turn-audio-into-a-short-video-feed" },
  { title: "A television host picks and edits shorts in one pass", quote: "“The scoring and the feedback is what I would tell a young producer.”", name: "Dom Pryce", role: "Host (sample)", clip: "talk-show", slug: "a-tv-host-picks-and-edits-shorts-in-one-pass" },
  { title: "A sales software team speeds up clip selection", quote: "“I can drop a link or a file and it does the rest.”", name: "Nolan Reyes", role: "Marketing lead, Brightly (sample)", clip: "wall-webinar", slug: "a-software-team-speeds-up-clip-selection" },
];
