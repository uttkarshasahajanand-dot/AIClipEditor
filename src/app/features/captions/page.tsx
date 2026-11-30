import type { Metadata } from "next";
import { ApiMcp } from "@/components/ai-broll/BrollApi";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Cards, Numbers, Platform } from "@/components/captions/CapBands";
import { CustomBlock, EditBlock, SpeedBlock, ViralBlock } from "@/components/captions/CapBlocks";
import { CapHero } from "@/components/captions/CapHero";
import { CapCta, CapFaq, CapInputBand } from "@/components/captions/CapRest";

export const metadata: Metadata = {
  title: "Animated AI captions in 1 click | ClipForge AI",
  description: "Eye-catching animated captions for every social platform. A front-end preview of ClipForge AI captions: the demos on this page are illustrations.",
};

export default function CaptionsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <CapHero />
        <Numbers />
        <Creators />
        <SpeedBlock />
        <ViralBlock />
        <CapInputBand />
        <CustomBlock />
        <EditBlock />
        <Cards />
        <Platform />
        <ApiMcp />
        <CapFaq />
        <CapCta />
      </main>
      <Footer />
    </>
  );
}
