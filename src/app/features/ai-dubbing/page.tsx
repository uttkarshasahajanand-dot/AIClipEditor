import type { Metadata } from "next";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Languages, Stats, Statement, Steps } from "@/components/ai-dubbing/DubBands";
import { Features } from "@/components/ai-dubbing/DubFeatures";
import { DubHero } from "@/components/ai-dubbing/DubHero";
import { DubCta, DubFaq, Platform } from "@/components/ai-dubbing/DubRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "AI video dubbing: translate your video in your own voice | ClipForge AI",
  description: "Dub any video into 25 languages with a clone of your own voice. A front-end preview of ClipForge AI dubbing: the demos on this page are illustrations.",
};

export default function AiDubbingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <DubHero />
        <Creators compact />
        <Statement />
        <Features />
        <Languages />
        <Steps />
        <Stats />
        <Platform />
        <DubFaq />
        <DubCta />
      </main>
      <Footer />
    </>
  );
}
