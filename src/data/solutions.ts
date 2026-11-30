/**
 * Config for the ten /solutions pages. The structure (section order, tabs, figures) follows the
 * live OpusClip pages under /business/*; the words are ClipForge's. Quotes are labelled samples and
 * figures are labelled goals: ClipForge has no customers or measured results yet.
 */
export type Mini = { h: string; p: string };
export type Section =
  | { t: "strip" }
  | { t: "examples"; title: string; tabs: string[]; note?: string }
  | { t: "stats"; title?: string; items: [string, string][] }
  | { t: "quote"; quote: string; who: string }
  | { t: "feature"; eyebrow?: string; title: string; text?: string; minis?: Mini[]; bullets?: string[]; side: "left" | "right"; clips: string[]; chips?: string[]; link?: { href: string; label: string } }
  | { t: "workflow"; title: string; text: string; items: { h: string; p: string; clips: string[] }[] }
  | { t: "cards"; title: string; text?: string; cards: { kicker: string; h: string; p: string; clip: string }[] }
  | { t: "prompts"; title: string; text: string; prompts: string[] }
  | { t: "support"; title: string; items: Mini[] }
  | { t: "platform"; text: string }
  | { t: "faq" }
  | { t: "cta"; title: string; text: string; button: string; alt?: string };

export type Solution = {
  slug: string;
  name: string;
  meta: string;
  hero: { variant: "center" | "split"; eyebrow?: string; title: string; text?: string; clips: string[]; button?: string };
  sections: Section[];
};

const f = (title: string, text: string, side: "left" | "right", clips: string[], minis?: Mini[], chips?: string[]): Section => ({ t: "feature", title, text, side, clips, minis, chips });
const GOALS: [string, string][] = [["3x", "goal: short video output"], ["400%", "goal: cost reduction"], ["96%", "goal: faster to make shorts"]];

export const SOLUTIONS: Solution[] = [
  {
    slug: "creators", name: "Creators", meta: "Grow your channels with a steady flow of short-form clips from the videos you already have.",
    hero: { variant: "center", title: "The fastest way to your next million views without burnout", clips: ["wall-vlog", "ap-portrait", "gaming", "street-eating", "guitar", "surf"] },
    sections: [
      { t: "strip" },
      { t: "examples", title: "The only product that can clip any content for any creator", tabs: ["Vlogger", "Reaction creator", "Gamer", "Fitness creator", "Food review", "Beauty", "Video essay"], note: "Sample footage, not real creators." },
      { t: "feature", eyebrow: "ClipAnything", title: "The only AI model that clips videos by watching the whole video like a human video editor", text: "ClipAnything is planned to understand visuals, audio and sentiment frame by frame, so it can find the moments a transcript alone would miss.", side: "left", clips: ["gaming", "guitar", "surf"], chips: ["Visuals", "Audio", "Sentiment"], link: { href: "/features/clipanything", label: "Learn more" } },
      { t: "prompts", title: "Full creative control of the output using prompts", text: "Type what you want and the tool would clip it from any video your community loves.", prompts: ["Compile viral moments", "Find emotions", "Find a sound", "Find a scene", "Find a person", "Find a product"] },
      { t: "platform", text: "No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform." },
      { t: "cta", title: "Gain your next million views from any video without burnout", text: "Try the preview: nothing is uploaded or processed yet.", button: "Sign up: it's free" },
    ],
  },
  {
    slug: "media-entertainment", name: "Media & entertainment", meta: "Streamline your video creation workflow and reach more viewers.",
    hero: { variant: "split", title: "Reach more audiences through viral shorts in 1 click", text: "Turn long shows, interviews and archives into short clips ready for every feed.", clips: ["talk-show", "ed-pod", "concert"] },
    sections: [
      { t: "support", title: "Built for media teams", items: [{ h: "Shows and series", p: "Long episodes in, short clips out." }, { h: "Archives", p: "Search old footage with a prompt." }, { h: "Many formats", p: "9:16, 1:1 and 16:9 from one source." }] },
      { t: "quote", quote: "Short clips reach audiences our long shows cannot, at a fraction of the editing time.", who: "Head of audience development, sample media company" },
      { t: "workflow", title: "ClipForge automates your manual work", text: "Whatever video content you have, the tool is planned to turn it into shorts.", items: [{ h: "Turn any videos into short clips", p: "Pick the strongest moments from a long recording.", clips: ["talk-show", "wall-pod2"] }, { h: "Reframe videos to other formats", p: "Vertical, square or wide, following the speaker.", clips: ["concert", "basketball"] }, { h: "Auto captioning", p: "Animated captions you can edit word by word.", clips: ["ed-pod", "interview"] }, { h: "Create on-brand clips with templates", p: "Fonts, colors and logos saved once.", clips: ["wall-pod2", "talk-show"] }, { h: "Auto-generate rough cuts", p: "A first edit to refine instead of starting blank.", clips: ["interview", "ed-pod"] }] },
      f("ClipForge works with your current workflow", "Export to XML for Premiere Pro or DaVinci Resolve, and an API and MCP are planned for the rest of the pipeline.", "right", ["interview", "talk-show"], [{ h: "Export to XML", p: "Hand a project to your editor." }, { h: "API", p: "Planned for automation." }], ["XML", "API"]),
      { t: "stats", title: "What the full release aims for", items: [["3x", "goal: output"], ["400%", "goal: cost reduction"], ["4.4x", "goal: more exposure"]] },
      { t: "examples", title: "Clip any video from your archive by typing a prompt", tabs: ["Vlog", "Sports", "TV Show", "Documentary"], note: "Source video types. Sample footage." },
      { t: "support", title: "Support and protection for teams", items: [{ h: "Around the clock support", p: "Planned for business plans; no support channel exists in the preview." }, { h: "Onboarding", p: "Training for teams is planned." }, { h: "Security", p: "Details will be published before launch." }] },
      { t: "faq" },
      { t: "cta", title: "See how ClipForge could automate content creation and gain more views", text: "There is no demo booking yet: the preview shows the experience.", button: "Schedule a demo" },
    ],
  },
  {
    slug: "marketers", name: "Marketers", meta: "Make every marketer a pro video editor.",
    hero: { variant: "center", eyebrow: "#1 AI clipping tool (preview)", title: "Any marketer can make viral shorts at scale", text: "Create shorts in 1 click to grow your brand and social media, get more leads, and reach your marketing goals.", clips: [] },
    sections: [
      { t: "strip" },
      { t: "cards", title: "Marketing teams and what they make", cards: [{ kicker: "Content marketing", h: "A sample story: a developer brand grows its channel", p: "Sample story: invented company and numbers.", clip: "wall-webinar" }, { kicker: "Social marketing", h: "A sample story: a team doubles its daily video output", p: "Sample story: invented team and numbers.", clip: "ed-interview" }, { kicker: "B2B marketing", h: "A sample story: faster clip selection for webinars", p: "Sample story: invented company and numbers.", clip: "wall-lecturer" }] },
      { t: "examples", title: "Marketers use it to scale content marketing", tabs: ["Podcast", "Zoom recording", "Webinar", "Screenshare presentation", "Keynote speech", "Interviews", "Product demo", "Panel discussion"], note: "Sample footage." },
      f("1 marketer = the output of 10", "A small team with a tight budget can still reach these goals with one tool.", "left", ["wall-webinar", "podcast"], [{ h: "Gain views", p: "Clip your historic videos." }, { h: "Save time", p: "Skip the manual editing." }]),
      f("Turn every recording into a week of shorts", "Webinars, demos and keynotes already hold the moments; the tool finds them.", "right", ["wall-lecturer", "ed-interview"]),
      f("Reuse what you already have", "Pull clips from calls and decks, not just new shoots.", "left", ["ap-desk", "wall-teacher"]),
      { t: "feature", eyebrow: "Planned", title: "Create viral shorts with AI B-rolls", text: "B-roll and editing tools help your shorts stand out when everyone adds the same captions.", side: "right", clips: ["ap-desk", "podcast"], minis: [{ h: "Various aspect ratios", p: "Switch among 9:16, 1:1 and 16:9." }, { h: "Powerful editing", p: "Trim, extend, captions and overlays." }] },
      f("Post to 4+ channels in one click and get more leads", "Scheduling is shown in the calendar preview: nothing is published.", "left", ["ed-interview", "wall-webinar"], [{ h: "Create in 1 click", p: "Dozens of clips from one video." }, { h: "Social media scheduler", p: "Plan the week in one view." }]),
      f("Create more as a team", "Share brand templates and keep everyone on brand.", "right", ["wall-teacher", "wall-lecturer"], [{ h: "Brand templates", p: "Fonts, logos and colors saved once." }, { h: "Team management", p: "Roles and shared folders." }]),
      { t: "faq" },
      { t: "cta", title: "Achieve your content marketing goals with viral shorts", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
  {
    slug: "podcasters", name: "Podcasters", meta: "Turn every episode into a week of clips.",
    hero: { variant: "center", title: "The fastest way to your next million views from your podcast", text: "Create shareable clips with one click and reach a wider audience across social platforms.", clips: ["podcast", "wall-pod2", "ed-pod", "ed-interview", "studio-vlog", "ap-talk"] },
    sections: [
      { t: "strip" },
      { t: "cards", title: "No more burnout", text: "How fast an episode could become clips (sample timings, not results).", cards: [{ kicker: "Sample · 6 days", h: "Weekly interview show", p: "A long interview becomes a week of clips.", clip: "ed-interview" }, { kicker: "Sample · 11 days", h: "Business talk", p: "Highlights for each guest.", clip: "wall-pod2" }, { kicker: "Sample · 22 days", h: "Comedy podcast", p: "Short punchlines ready to share.", clip: "podcast" }, { kicker: "Sample · 28 days", h: "Studio vlog", p: "One recording, many clips.", clip: "studio-vlog" }] },
      { t: "quote", quote: "I produce more and better content faster, with more peace of mind.", who: "Podcast host, sample quote" },
      f("Clip and post everywhere in 1 click to boost engagement", "Turn your video podcasts into shareable clips and plan them across social media. Make the most of every minute.", "left", ["podcast", "wall-pod2"], [{ h: "Speaker-aware", p: "Reframing follows who is talking." }, { h: "Captions", p: "Animated, editable captions." }]),
      f("Powerful customization to build your podcast brand", "Animated captions, B-roll, intros and outros, logos and overlays.", "right", ["ed-pod", "studio-vlog"], [{ h: "Brand templates", p: "Saved once, used on every clip." }, { h: "Intros and outros", p: "Open and close each clip." }]),
      { t: "platform", text: "No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform." },
      { t: "quote", quote: "Clips grew our audience in a way long episodes never did.", who: "Podcast owner, sample quote" },
      { t: "faq" },
      { t: "cta", title: "Make the most of your video podcasts and grow faster", text: "The preview shows the flow: nothing is processed yet.", button: "Sign up: it's free" },
    ],
  },
  {
    slug: "agencies", name: "Agencies", meta: "Scale your business and cut editing time.",
    hero: { variant: "center", title: "Scale your business without extra hires", text: "Clip, customize and post content that keeps clients happy.", clips: [] },
    sections: [
      { t: "stats", title: "It is like adding a video editing team to your agency", items: [["10X", "goal: output"], ["140%+", "goal: revenue growth"], ["200%+", "goal: client growth"], ["$3000", "goal: monthly cost saved"]] },
      { t: "feature", eyebrow: "Workflow automation", title: "Create stunning videos in minutes", text: "Turn your clients' footage into professional clips in 1 click and scale your output.", side: "left", clips: ["wall-vlog", "ap-talk"], chips: ["Client A", "Client B"] },
      { t: "feature", eyebrow: "Customization", title: "Make your clients stand out on all platforms", text: "Create on-brand videos with logos, custom fonts, intro cards and B-roll, and plan them for every platform.", side: "right", clips: ["studio-vlog", "laughing"], chips: ["Logo", "Font", "Intro"] },
      { t: "feature", eyebrow: "Scalability", title: "Scale your business without burnout", text: "Add video services without extra hires and keep clients coming back.", side: "left", clips: ["ap-portrait", "wall-teacher"], chips: ["10 clients", "1 team"] },
      { t: "quote", quote: "We could manage video content across our whole client portfolio before the day was half over.", who: "Social media director, sample agency" },
      { t: "platform", text: "No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform." },
      { t: "faq" },
      { t: "cta", title: "Get more clients and maximize your ROI", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
  {
    slug: "livestreamers", name: "Livestreamers", meta: "Drive more traffic to your livestreams through shorts.",
    hero: { variant: "split", eyebrow: "#1 AI clipping tool (preview)", title: "Drive more traffic back to your livestreams through shorts", text: "No one has the patience to watch an hour-long livestream. Get more views and traffic back to your long-form streams through short clips.", clips: ["gaming", "wall-gaming", "concert"] },
    sections: [
      { t: "examples", title: "Built for every kind of livestream", tabs: ["Video podcast", "Streaming studio", "Interview", "Webinar", "Twitch", "Restream"], note: "Import types. Sample footage." },
      { t: "stats", items: GOALS },
      { t: "quote", quote: "It finds the gems in my streams that I can share on my other socials.", who: "Streamer, sample quote" },
      f("Create viral shorts with more than just captions and emojis", "", "left", ["gaming", "basketball"], [{ h: "AI B-roll", p: "Add relevant B-roll to your shorts automatically." }, { h: "Various aspect ratios", p: "Switch among 9:16, 1:1 and 16:9." }, { h: "Powerful editing", p: "Trim, extend and restyle captions." }, { h: "Brand templates", p: "Share templates across your team." }]),
      f("Post to 4+ channels in one click and get more views", "", "right", ["soccer", "concert"], [{ h: "Create in 1 click", p: "Dozens of shorts from one stream." }, { h: "Social media scheduler", p: "Autopost and schedule shorts." }, { h: "Analytics", p: "Planned, not available yet." }, { h: "Team workspace", p: "Collaborate on clips." }]),
      f("Get personalized analytics to enhance performance", "", "left", ["wall-gaming", "studio-vlog"], [{ h: "AI virality score", p: "Planned: a quality score with suggestions." }, { h: "Analytics", p: "Coming soon." }, { h: "Insights", p: "What to clip next." }, { h: "Feedback", p: "Improve each clip." }]),
      { t: "faq" },
      { t: "cta", title: "Get more views and grow faster with viral shorts", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
  {
    slug: "advertisers", name: "Advertisers", meta: "Create ad creatives at scale.",
    hero: { variant: "split", eyebrow: "#1 AI clipping tool (preview)", title: "Create high-performing ad creatives at scale", text: "Generate short video ads, scale A/B testing and aim to reduce cost per click.", clips: ["ap-portrait", "laughing", "street-eating"] },
    sections: [
      { t: "examples", title: "All kinds of ads, made with ClipForge", tabs: ["E-commerce", "Facebook ads", "TikTok ads", "YouTube ads", "A/B testing", "Mobile advertising", "Product placement", "TV commercial"], note: "Ad types. Sample footage." },
      { t: "stats", items: GOALS },
      f("Create quality ad variations at scale", "", "left", ["ap-portrait", "street-eating"], [{ h: "Create in 1 click", p: "Dozens of shorts from one long video for A/B tests." }, { h: "Various aspect ratios", p: "Toggle between 9:16, 1:1 and 16:9." }, { h: "Captions", p: "Style them to match the ad." }, { h: "Brand templates", p: "Keep every variation on brand." }]),
      f("Improve creative quality with powerful editing", "", "right", ["laughing", "guitar"], [{ h: "Powerful editing", p: "Trim, extend, restyle, add text and sound effects." }, { h: "Brand templates", p: "Shared fonts, logos and more." }, { h: "B-roll", p: "Add relevant footage." }, { h: "Layouts", p: "Fill, fit or split." }]),
      f("Reduce CPC and CPA with scaled social ads A/B testing", "", "left", ["ap-desk", "wall-vlog"], [{ h: "AI virality score", p: "Planned: a quality score for each ad." }, { h: "Analytics", p: "Coming soon." }, { h: "Variations", p: "Test hooks and endings." }, { h: "Export", p: "Download for your ad platform." }]),
      { t: "quote", quote: "It lets me generate ad variations quickly for testing.", who: "Creative strategist, sample quote" },
      { t: "faq" },
      { t: "cta", title: "Create quality ad creatives at scale", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
  {
    slug: "church", name: "Church", meta: "Share messages digitally and reach more people.",
    hero: { variant: "split", eyebrow: "#1 AI clipping tool (preview)", title: "Evangelize digitally to reach more people", text: "Expand your reach with short videos made from your sermons and services.", clips: ["wall-lecturer", "wall-teacher", "concert"] },
    sections: [
      { t: "examples", title: "Built for churches", tabs: ["Sermon", "Sunday service", "Fundraising", "Livestreaming"], note: "Sample footage, not real congregations." },
      { t: "stats", items: [["3x", "goal: short video output"], ["400%", "goal: cost reduction"], ["4x", "goal: wider reach"]] },
      { t: "quote", quote: "Many churches share far less than they could. Short videos help share a message digitally.", who: "Sample quote" },
      f("Create more shorts to evangelize digitally", "", "left", ["wall-lecturer", "hike"], [{ h: "AI B-roll", p: "Add relevant footage automatically." }, { h: "Various aspect ratios", p: "Switch among 9:16, 1:1 and 16:9." }, { h: "Powerful editing", p: "Trim, extend and restyle captions." }, { h: "Brand templates", p: "One look for every message." }]),
      f("Post to 4+ channels in one click to reach more believers", "", "right", ["ap-desk", "laughing"], [{ h: "Create in 1 click", p: "Many short videos from one sermon." }, { h: "Social media scheduler", p: "Plan posts through the week." }, { h: "Captions", p: "Readable on mute." }, { h: "Team workspace", p: "Share with volunteers." }]),
      f("Get personalized analytics to enhance performance", "", "left", ["wall-teacher", "concert"], [{ h: "AI virality score", p: "Planned." }, { h: "Analytics", p: "Coming soon." }, { h: "Insights", p: "What resonates." }, { h: "Feedback", p: "Improve each clip." }]),
      { t: "faq" },
      { t: "cta", title: "Evangelize to more people with viral shorts", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
  {
    slug: "ecommerce", name: "E-commerce", meta: "Show products in short vertical video.",
    hero: { variant: "split", eyebrow: "#1 AI clipping tool (preview)", title: "Sell more products with viral shorts", text: "Boost product exposure with short videos made from your long ones.", clips: ["street-eating", "ap-portrait", "laughing"] },
    sections: [
      { t: "examples", title: "Made with ClipForge", tabs: ["E-commerce", "Live shopping", "Product review", "User testimonial", "Shopify", "Facebook ads", "TikTok ads", "YouTube ads"], note: "Video types. Sample footage." },
      { t: "stats", items: [["3x", "goal: short video output"], ["400%", "goal: cost reduction"], ["4.4x", "goal: product exposure"]] },
      f("Create shorts at scale to boost sales", "", "left", ["street-eating", "ap-talk"], [{ h: "Create in 1 click", p: "Dozens of shorts from one long video." }, { h: "Various aspect ratios", p: "Toggle between 9:16, 1:1 and 16:9." }, { h: "Captions", p: "Name the product on screen." }, { h: "Brand templates", p: "Keep every clip on brand." }]),
      f("Improve creative quality with powerful editing", "", "right", ["ap-portrait", "wall-vlog"], [{ h: "Powerful editing", p: "Trim, extend, restyle and add text." }, { h: "Brand templates", p: "Shared fonts and logos." }, { h: "B-roll", p: "Show the product in use." }, { h: "Layouts", p: "Fill, fit or split." }]),
      f("Get more views with personalized analytics", "", "left", ["laughing", "guitar"], [{ h: "AI virality score", p: "Planned." }, { h: "Analytics", p: "Coming soon." }, { h: "Variations", p: "Test hooks." }, { h: "Export", p: "For your store and ads." }]),
      { t: "faq" },
      { t: "cta", title: "Sell more products with viral shorts", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
  {
    slug: "real-estate", name: "Real estate", meta: "Turn listings into shorts that bring in leads.",
    hero: { variant: "split", eyebrow: "#1 AI clipping tool (preview)", title: "Get more leads through shorts to become the top-selling realtor", text: "Build thought leadership and get more leads through short videos.", clips: ["aerial", "ap-desk", "ed-interview"] },
    sections: [
      { t: "strip" },
      { t: "examples", title: "Made with ClipForge", tabs: ["Home tour", "Podcast", "Interviews", "Paid ads", "TikTok", "YouTube Shorts", "Instagram Reels", "Facebook videos"], note: "Video types. Sample footage." },
      { t: "stats", items: [["3x", "goal: short video output"], ["400%", "goal: cost reduction"], ["4.4x", "goal: listing exposure"]] },
      f("Turn your home-tour video into a lead-gen machine", "Automate content creation by turning long videos into shorts in 1 click.", "left", ["aerial", "wall-water"], [{ h: "Create in 1 click", p: "Many short videos from a long tour." }, { h: "Various aspect ratios", p: "Vertical for every feed." }, { h: "Captions", p: "Price and address on screen." }, { h: "Brand templates", p: "Your logo on each clip." }]),
      f("Post to 4+ channels in one click to reach more people", "Plan your videos across platforms to build thought leadership.", "right", ["hike", "ap-talk"], [{ h: "Create in 1 click", p: "Dozens of shorts from client videos." }, { h: "Social media scheduler", p: "Plan the week." }, { h: "Team workspace", p: "Share with your team." }, { h: "Export", p: "Download for listings." }]),
      f("Get personalized analytics to enhance performance", "", "left", ["ed-interview", "ap-desk"], [{ h: "AI virality score", p: "Planned." }, { h: "Analytics", p: "Coming soon." }, { h: "Insights", p: "What leads to calls." }, { h: "Feedback", p: "Improve each clip." }]),
      { t: "faq" },
      { t: "cta", title: "Get more leads with viral shorts", text: "No account needed in this preview.", button: "Get free clips" },
    ],
  },
];

export const findSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);

export const SOL_FAQS: { q: string; a: string[] }[] = [
  { q: "How does ClipForge work?", a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with captions, reframing and B-roll.", "This site is a front-end preview: the demos show the experience and nothing is processed yet."] },
  { q: "What types of videos can I upload?", a: ["The plan covers long-form video of all kinds: podcasts, interviews, vlogs, webinars, streams, sermons and tours. ClipAnything is planned to extend clipping to sports, TV shows and footage with little or no dialogue."] },
  { q: "Is ClipForge available for teams?", a: ["Team workspaces with shared folders and brand templates are planned. The team workspace page shows a simulation of the flow."] },
  { q: "Which plan is best for me and my team?", a: ["No plans exist yet and no pricing is final."] },
  { q: "Which languages are supported?", a: ["The language list is not final and will be published before launch."] },
  { q: "Can I add captions?", a: ["Yes, that is the plan: captions are generated automatically and every word stays editable. The captions page lets you try the styles on sample footage."] },
  { q: "Is ClipForge free to use?", a: ["This is a preview: accounts, billing and plans are not live yet."] },
  { q: "I have more questions!", a: ["There is no support channel yet. We will list how to reach us here as soon as it exists."] },
];
