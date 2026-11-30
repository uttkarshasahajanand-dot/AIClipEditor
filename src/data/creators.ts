export type SampleCreator = {
  name: string;
  niche: string;
  hue: number;
};

/**
 * Fictional placeholder creators used only to show the layout of the social
 * proof strip. They are not real people, customers or endorsements.
 */
export const sampleCreators: SampleCreator[] = [
  { name: "Maya Torres", niche: "Podcast host", hue: 262 },
  { name: "Leo Hartman", niche: "Gaming", hue: 18 },
  { name: "Nova Studio", niche: "Agency", hue: 190 },
  { name: "Priya Nair", niche: "Educator", hue: 330 },
  { name: "Cole Reed", niche: "Fitness coach", hue: 140 },
  { name: "The Daily Brief", niche: "News show", hue: 45 },
  { name: "Ines Duarte", niche: "Travel vlogger", hue: 210 },
  { name: "Sam Okafor", niche: "Founder", hue: 285 },
  { name: "Late Night Lab", niche: "Comedy", hue: 8 },
  { name: "Hana Kim", niche: "Beauty", hue: 350 },
  { name: "Frame by Frame", niche: "Film review", hue: 165 },
  { name: "Owen Blake", niche: "Finance", hue: 230 },
];

export type SampleBrand = {
  name: string;
  /** Typographic treatment so the placeholder wordmarks look varied. */
  style: "bold" | "light" | "serif" | "mono" | "wide" | "italic";
};

/** Fictional placeholder wordmarks. Not real companies or logos. */
export const sampleBrands: SampleBrand[] = [
  { name: "Northwind", style: "bold" },
  { name: "lumen&co", style: "light" },
  { name: "Harbor Press", style: "serif" },
  { name: "STACKLINE", style: "wide" },
  { name: "oakfield", style: "italic" },
  { name: "Pixel/Yard", style: "mono" },
  { name: "Brightpath", style: "bold" },
  { name: "Atlas Radio", style: "serif" },
  { name: "KINDLEWORKS", style: "wide" },
  { name: "paper plane", style: "light" },
];
