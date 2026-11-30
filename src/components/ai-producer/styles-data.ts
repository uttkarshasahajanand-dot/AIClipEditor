export type StyleCategory =
  | "Gaming"
  | "Bold"
  | "Polished"
  | "Minimal"
  | "Business"
  | "Motivational"
  | "Educational"
  | "Entertainment"
  | "Lifestyle";

/** Category tabs in the requested order. "All" and "New" are filters, not categories. */
export const tabs = [
  "All",
  "Gaming",
  "New",
  "Bold",
  "Polished",
  "Minimal",
  "Business",
  "Motivational",
  "Educational",
  "Entertainment",
  "Lifestyle",
] as const;
export type Tab = (typeof tabs)[number];

/**
 * A preview clip for a style. To add one, put the files in
 * `public/producer/styles/` and fill in `video` for the style below, for example
 * `{ src: "/producer/styles/office-desk-explainer.mp4", poster: "/producer/styles/office-desk-explainer.jpg" }`.
 * Use footage you have the rights to. Until then the card shows an honest
 * "preview not added" state: nothing pretends to play.
 */
export type StyleVideo = { src: string; poster: string };

/** Preview clip and poster for a style id, both in public/producer/styles/. */
const clip = (id: string): StyleVideo => ({ src: `/producer/styles/${id}.mp4`, poster: `/producer/styles/${id}.jpg` });

export type StyleDef = {
  id: string;
  name: string;
  category: StyleCategory;
  description: string;
  isNew?: boolean;
  /** What footage would suit this style, for choosing a clip. */
  clipBrief: string;
  video?: StyleVideo;
};

export const styles: StyleDef[] = [
  {
    id: "office-desk-explainer",
    name: "Office Desk Explainer",
    category: "Business",
    isNew: true,
    clipBrief: "A person speaking to camera at a desk in a bright office.",
    video: clip("office-desk-explainer"),
    description:
      "A single desk take in a bright office; small bold black sentence-case captions on a white rounded pill low-center, words darkening from grey as spoken; app icon and title typing on at the top with a handwritten note and curly arrow; gold condensed caps list title.",
  },
  {
    id: "restaurant-documentary",
    name: "Restaurant Documentary",
    category: "Educational",
    isNew: true,
    clipBrief: "A restaurant interview or a chef speaking in a warm restaurant.",
    video: clip("restaurant-documentary"),
    description:
      "Documentary interview in a warm restaurant; tiny white sentence-case captions mid-frame with gold italic serif keywords beneath; rounded archival photos and food clips on black or cream paper cards under gold script titles; stacked rounded clip panels; newspaper clippings; pink serif name tag with a hand-drawn arrow; hard cuts.",
  },
  {
    id: "grainy-collage-kinetic",
    name: "Grainy Collage Kinetic",
    category: "Bold",
    isNew: true,
    clipBrief: "A portrait subject, ideally with a grainy black-and-white collage treatment.",
    video: clip("grainy-collage-kinetic"),
    description:
      "Grainy black-and-white collage motion graphics with RGB-split edges; voice-synced kinetic type mixing italic script and bold sans, keywords glowing red or filling green; cutout portraits, a 3D eye, ear and brain on graph paper; pinned paper boards; quick hard cuts.",
  },
  {
    id: "van-vlog-doodles",
    name: "Van Vlog Doodles",
    category: "Lifestyle",
    isNew: true,
    clipBrief: "A person speaking to the camera inside a vehicle.",
    video: clip("van-vlog-doodles"),
    description:
      "A selfie talk in a sunlit van; one-word white hand-drawn wiggly captions low-center; hand-drawn white titles; app screens with the speaker in a rounded inset or circle; a cartoon bamboo time card; bold quote word with a pointing hand; dark panels wiping between scenes.",
  },
  {
    id: "cut-paper-conversation",
    name: "Cut-Paper Conversation",
    category: "Entertainment",
    isNew: true,
    clipBrief: "Two people having a conversation.",
    video: clip("cut-paper-conversation"),
    description:
      "Two talking heads cut with pink and navy cut-paper illustrations; hand-lettered title; small all-caps captions, yellow for one speaker and white for the other.",
  },
  {
    id: "cobalt-word-cards",
    name: "Cobalt Word Cards",
    category: "Bold",
    isNew: true,
    clipBrief: "A portrait talking-head video with suitable background footage.",
    video: clip("cobalt-word-cards"),
    description:
      "One word at a time in bold sans and italic serif; red serif emphasis on black and white; cobalt blue and white text cards; blur-in cuts.",
  },
  {
    id: "quiet-office-interview",
    name: "Quiet Office Interview",
    category: "Business",
    isNew: true,
    clipBrief: "A seated interview in a dim, warm office.",
    video: clip("quiet-office-interview"),
    description:
      "Seated interview in a warm dim office; small thin white sentence-case captions beside the speaker fading in word by word, key words set much larger; big thin white numbers and lines; plain white or black cards with small centered words; B-roll in rounded frames on black; white flash and RGB-split blur transitions.",
  },
  {
    id: "neon-outdoor-vlog",
    name: "Neon Outdoor Vlog",
    category: "Lifestyle",
    isNew: true,
    clipBrief: "A person recording an outdoor vlog at night or near neon lighting.",
    video: clip("neon-outdoor-vlog"),
    description: "An outdoor vlog with a neon-sign style title and light captions.",
  },
  {
    id: "red-faceless-explainer",
    name: "Red Faceless Explainer",
    category: "Educational",
    isNew: true,
    clipBrief: "A background video suitable for a text-led, faceless explainer.",
    video: clip("red-faceless-explainer"),
    description:
      "Faceless text-on-screen explainer on off-white, deep red and black cards; small bold sans captions centered; condensed serif lines with red italic key words; framed portrait photos and thumbnails with hand-drawn arrows and labels; line-art icons and a 3D brain; hard cuts.",
  },
  {
    id: "gamer-setup",
    name: "Gamer Setup",
    category: "Gaming",
    clipBrief: "Someone gaming at a PC.",
    video: clip("gamer-setup"),
    description:
      "A solo player at a home PC; big punchy captions with reaction words, quick zoom cuts on the action and a lower-third gamer tag.",
  },
  {
    id: "gaming-squad",
    name: "Gaming Squad",
    category: "Gaming",
    clipBrief: "A group of friends gaming together.",
    video: clip("gaming-squad"),
    description:
      "Friends playing together in a dark room; fast hard cuts between reactions, bold all-caps captions and loud emphasis words in neon colours.",
  },
  {
    id: "podcast-studio",
    name: "Podcast Studio",
    category: "Entertainment",
    clipBrief: "People recording a podcast in a studio.",
    video: clip("podcast-studio"),
    description:
      "A two-person studio conversation; speaker-name tags, clean sentence-case captions beside each guest and quick punch-ins on the reactions.",
  },
  {
    id: "radio-booth",
    name: "Radio Booth",
    category: "Polished",
    clipBrief: "A presenter speaking into a studio mic.",
    video: clip("radio-booth"),
    description:
      "A presenter at a studio microphone; tidy centred captions, a slim title bar and calm cross-fades between takes.",
  },
  {
    id: "gym-session",
    name: "Gym Session",
    category: "Motivational",
    clipBrief: "A person lifting weights in a gym.",
    video: clip("gym-session"),
    description:
      "A machine workout in close-up; heavy all-caps captions that slam in on the beat, rep counters and strong contrast cuts.",
  },
  {
    id: "boxing-grit",
    name: "Boxing Grit",
    category: "Motivational",
    clipBrief: "A boxer training in a dark ring.",
    video: clip("boxing-grit"),
    description:
      "Moody boxing-ring training; condensed white captions, flickering light flashes and tight handheld energy.",
  },
  {
    id: "morning-run",
    name: "Morning Run",
    category: "Motivational",
    clipBrief: "A runner outdoors.",
    video: clip("morning-run"),
    description:
      "A runner tracked through a park; short motivational lines fading over the footage and a progress-style lower third.",
  },
  {
    id: "sunset-yoga",
    name: "Sunset Yoga",
    category: "Minimal",
    clipBrief: "A person doing yoga outdoors at sunset.",
    video: clip("sunset-yoga"),
    description:
      "A slow yoga session by the sea; a few thin white words at a time, generous empty space and soft dissolves.",
  },
  {
    id: "road-trip-travel",
    name: "Road Trip Travel",
    category: "Lifestyle",
    clipBrief: "A road trip or scenic drive.",
    video: clip("road-trip-travel"),
    description:
      "A point-of-view mountain drive; place-name titles, handwritten notes and quick map-style callouts.",
  },
  {
    id: "coastal-escape",
    name: "Coastal Escape",
    category: "Minimal",
    clipBrief: "Aerial or outdoor coastal travel footage.",
    video: clip("coastal-escape"),
    description:
      "An aerial coastline; sparse centred captions, long gentle shots and a quiet location label.",
  },
  {
    id: "kitchen-close-up",
    name: "Kitchen Close-Up",
    category: "Lifestyle",
    clipBrief: "A chef or home cook at work.",
    video: clip("kitchen-close-up"),
    description:
      "Hands-on cooking in a busy kitchen; ingredient labels, step numbers and warm sentence-case captions.",
  },
  {
    id: "classroom-lesson",
    name: "Classroom Lesson",
    category: "Educational",
    clipBrief: "A teacher in a classroom.",
    video: clip("classroom-lesson"),
    description:
      "A teacher leading a lesson; key terms highlighted in a marker colour, numbered points and clean explainer captions.",
  },
  {
    id: "makeup-tutorial",
    name: "Makeup Tutorial",
    category: "Lifestyle",
    clipBrief: "A beauty or makeup routine.",
    video: clip("makeup-tutorial"),
    description:
      "A close beauty routine; step titles in soft pastels, product tags and gentle zooms on each stroke.",
  },
  {
    id: "skate-park",
    name: "Skate Park",
    category: "Bold",
    clipBrief: "Skateboarders in an urban setting.",
    video: clip("skate-park"),
    description:
      "Street skating through graffiti; chunky stamped captions, shaky zooms and bright sticker-style callouts.",
  },
  {
    id: "fashion-runway",
    name: "Fashion Runway",
    category: "Polished",
    clipBrief: "A model or fashion shoot.",
    video: clip("fashion-runway"),
    description:
      "A model posing in a boutique; elegant serif titles, thin credit lines and slow, glossy cuts.",
  },
  {
    id: "study-session",
    name: "Study Session",
    category: "Educational",
    clipBrief: "A study desk with notes.",
    video: clip("study-session"),
    description:
      "Notes and charts on a desk; handwritten-style captions, underlined key ideas and tidy step-by-step highlights.",
  },
];
