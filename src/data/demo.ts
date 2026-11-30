export type DemoSlideId =
  | "autoedit"
  | "clipping"
  | "captioning"
  | "reframe"
  | "broll"
  | "audio"
  | "voiceover";

export const demoTabs: { id: DemoSlideId; label: string }[] = [
  { id: "autoedit", label: "Auto-edit" },
  { id: "clipping", label: "AI clipping" },
  { id: "captioning", label: "AI captioning" },
  { id: "reframe", label: "AI reframe" },
  { id: "broll", label: "AI B-roll" },
  { id: "audio", label: "AI audio enhance" },
  { id: "voiceover", label: "AI voice-over" },
];
