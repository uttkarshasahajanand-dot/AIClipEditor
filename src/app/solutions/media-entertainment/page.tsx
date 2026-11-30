import type { Metadata } from "next";
import { SolutionPage } from "@/components/solutions/SolutionPage";
import { findSolution } from "@/data/solutions";

const s = findSolution("media-entertainment")!;

export const metadata: Metadata = {
  title: `${s.name}: ${s.hero.title} | ClipForge AI`,
  description: `${s.meta} A front-end preview: demos run on licensed sample footage and nothing is processed yet.`,
};

export default function Page() {
  return <SolutionPage s={s} />;
}
