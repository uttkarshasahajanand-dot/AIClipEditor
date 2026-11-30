/** Content and clip credits for the ClipAnything page. */

export type CardTone = "pink" | "purple" | "orange" | "blue" | "green" | "red";

export const useCases: { role: string; prompt: string; tone: CardTone }[] = [
  { role: "Social media manager", prompt: "Give me the moments most likely to go viral on social media", tone: "pink" },
  { role: "Vlogger", prompt: "Create a summary of every step the maker takes to build and test the project", tone: "purple" },
  { role: "Red carpet", prompt: "Find the red carpet arrival moments", tone: "orange" },
  { role: "Podcaster", prompt: "Find the most social-worthy Q&A", tone: "blue" },
  { role: "News", prompt: "Give me the complete opening statement from the press briefing", tone: "green" },
  { role: "Sports", prompt: "Give me the best goal of the match", tone: "red" },
  { role: "Music", prompt: "Find me the hook and chorus", tone: "pink" },
  { role: "Animation", prompt: "Find moments that are most likely to attract kid viewers", tone: "purple" },
  { role: "Producer", prompt: "Create a teaser featuring the awards show's biggest surprise", tone: "blue" },
  { role: "Gamer", prompt: "Give me the scene where the player defeats the boss", tone: "green" },
  { role: "Food vlogger", prompt: "Clip my exciting reactions to tasting street food", tone: "red" },
];

export const toneClass: Record<CardTone, string> = {
  pink: "bg-[#bd4d96]",
  purple: "bg-[#9255c2]",
  orange: "bg-[#af6339]",
  blue: "bg-[#427ab3]",
  green: "bg-[#36855c]",
  red: "bg-[#cb476e]",
};

export const genres = [
  {
    id: "vlog",
    label: "Vlog",
    clip: "vlog",
    frames: ["vlog", "vlog-f1", "vlog-f2", "vlog-f3", "vlog-f4"],
    prompt: "Give me the moment most likely to go viral on social media",
    keywords: ["Gimbal", "Sunset", "Camera"],
    seg: 2,
  },
  {
    id: "sports",
    label: "Sports",
    clip: "basketball",
    frames: ["basketball", "basketball-f1", "basketball-f2", "basketball-f3", "basketball-f4"],
    prompt: "Give me the best scoring play of the match",
    keywords: ["Dribble", "Shot", "Court"],
    seg: 3,
  },
  {
    id: "tv",
    label: "TV Show",
    clip: "talk-show",
    frames: ["talk-show", "talk-show-f1", "talk-show-f2", "talk-show-f3", "talk-show-f4"],
    prompt: "Find the most emotional exchange between the two people",
    keywords: ["Studio", "Conversation", "Camera"],
    seg: 1,
  },
  {
    id: "documentary",
    label: "Documentary",
    clip: "wildlife",
    frames: ["wildlife", "wildlife-f1", "wildlife-f2", "wildlife-f3", "wildlife-f4"],
    prompt: "Find the moment the herd walks into frame",
    keywords: ["Lions", "Savanna", "Walking"],
    seg: 2,
  },
] as const;

/** Example prompts shown as chips; seg is which of the five scenes the demo highlights. */
export const examplePrompts: { text: string; seg: number }[] = [
  { text: "Find the most exciting moments.", seg: 3 },
  { text: "Show me all the funny reactions.", seg: 1 },
  { text: "Find the best action scenes.", seg: 4 },
  { text: "Create a highlight reel of the best moments.", seg: 2 },
  { text: "Find the emotional moments.", seg: 0 },
  { text: "Find the moment when the speaker reveals the key insight.", seg: 3 },
];

export const comparison: { tab: string; anything: string[]; basic: string }[] = [
  {
    tab: "Video type",
    anything: [
      "Extending beyond talking-head videos, ClipAnything can clip any type of video, including vlogs, sports, TV shows, behind-the-scenes, news, music, and videos with little to no dialogue.",
    ],
    basic: "Can only clip talking-head videos well.",
  },
  {
    tab: "User prompt",
    anything: [
      "Write natural-language prompts, whether sentences or keywords, to find a scene, action, character, event, emotional moment, viral topic, and more.",
    ],
    basic: "Prompts can only use keywords mentioned in the original video.",
  },
  {
    tab: "Visual understanding",
    anything: [
      "Understands what is on screen, including:",
      "Objects: people, animals, items",
      "Colors: yellow flowers, a girl in a purple dress",
      "Actions: a striker scoring a goal, a host reviewing a product",
      "Text and overlays: scoreboards, name cards, logos",
    ],
    basic: "Limited capability that only understands speaker positions.",
  },
  {
    tab: "Audio understanding",
    anything: [
      "Goes beyond the conversation:",
      "Tells which speaker is talking.",
      "Understands a wide range of sounds: laughter, cheering and shouting; birdsong and other ambience; glass shattering or a car horn; music and more.",
    ],
    basic: "Relies solely on the transcript to understand spoken words.",
  },
  {
    tab: "Sentiment analysis",
    anything: ["Understands a range of emotions, such as happiness, joy, sorrow, surprise, sadness, a couple arguing, and more."],
    basic: "No sentiment analysis.",
  },
  {
    tab: "Narratives",
    anything: [
      "Narratives are the storylines, the structured progression of events in a video.",
      "ClipAnything applies a story structure to your clips based on your video genre.",
    ],
    basic: "No narratives.",
  },
  {
    tab: "Reasoning",
    anything: [
      "Brings text, voice, emotion and visuals together to infer meaning and intent.",
      "It looks within a scene and across scenes to connect moments that belong together.",
    ],
    basic: "No reasoning capabilities.",
  },
];

export const faqs = [
  {
    q: "What is ClipAnything and how does it work?",
    a: "ClipAnything is ClipForge AI's multimodal clipping feature. It is designed to look at the visuals, the audio and the sentiment of a video, so you can ask for a moment in plain language instead of scrubbing through the timeline. This page is a frontend preview: the demos on it show the experience and do not process any video.",
  },
  {
    q: "What can I use ClipAnything for?",
    a: "Any video, not only talking heads: vlogs, sports, TV shows, news, music, and footage with little or no dialogue. Use it to find highlights, build teasers, compile themed reels and cut short clips from long recordings.",
  },
  {
    q: "How do I use ClipAnything?",
    a: "Drop in your video. In Hands-Free Mode ClipForge picks the genre and the prompts for you. In Custom Mode you choose the genre and type what you want, then generate your clips.",
  },
  {
    q: "What are prompts and how do I write a good one?",
    a: "A prompt is a short phrase describing the moment you want: a scene, an action, a character, an emotion or a topic. Be specific about what happens and who is involved, for example “the moment the speaker reveals the key insight”.",
  },
  {
    q: "How is ClipAnything different from ClipBasic?",
    a: "ClipBasic works from the transcript and is built for talking-head videos. ClipAnything is designed to add visual understanding, audio understanding, sentiment, narratives and reasoning, and to accept natural-language prompts. See the comparison above.",
  },
  {
    q: "I have more questions!",
    a: "ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available.",
  },
];
