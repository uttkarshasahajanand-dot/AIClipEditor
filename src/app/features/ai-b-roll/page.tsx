import type { Metadata } from "next";
import { AllInOne } from "@/components/ai-broll/BrollAll";
import { ApiMcp } from "@/components/ai-broll/BrollApi";
import { Applications, Benefits, Creators, InputBand } from "@/components/ai-broll/BrollBands";
import { Blocks } from "@/components/ai-broll/BrollBlocks";
import { BrollCta } from "@/components/ai-broll/BrollCta";
import { BrollFaq } from "@/components/ai-broll/BrollFaq";
import { BrollHero } from "@/components/ai-broll/BrollHero";
import { HowTo } from "@/components/ai-broll/BrollHowTo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "AI B-Roll generator: add professional B-Roll in 1 click | ClipForge AI",
  description:
    "Add cinematic, contextually relevant B-Roll to your videos automatically. A front-end preview of ClipForge AI B-Roll.",
};

export default function AiBRollPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <BrollHero />
        <Benefits />
        <Creators />
        <Applications />
        <InputBand />
        <Blocks />
        <HowTo />
        <InputBand />
        <AllInOne />
        <ApiMcp />
        <BrollFaq />
        <BrollCta />
      </main>
      <Footer />
    </>
  );
}
