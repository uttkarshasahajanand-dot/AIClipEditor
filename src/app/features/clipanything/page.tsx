import type { Metadata } from "next";
import { ClipAnythingHero } from "@/components/clipanything/ClipAnythingHero";
import { ClipCta } from "@/components/clipanything/ClipCta";
import { Comparison } from "@/components/clipanything/Comparison";
import { FeatureGrid } from "@/components/clipanything/FeatureGrid";
import { HowToUse } from "@/components/clipanything/HowToUse";
import { PromptDemo } from "@/components/clipanything/PromptDemo";
import { Storytelling } from "@/components/clipanything/Storytelling";
import { UseCases } from "@/components/clipanything/UseCases";
import { Navbar } from "@/components/layout/Navbar";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { faqs } from "@/data/clipanything";

export const metadata: Metadata = {
  title: "ClipAnything: clip any moment from any video with AI | ClipForge AI",
  description:
    "Clip any moment from any video with AI. Find the moments that matter using visual understanding, audio, emotions and natural-language prompts. A front-end preview of ClipForge ClipAnything.",
};

export default function ClipAnythingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <ClipAnythingHero />
        <PromptDemo />
        <UseCases />
        <FeatureGrid />
        <Storytelling />
        <HowToUse />
        <Comparison />
        <Faq items={faqs} />
        <ClipCta />
      </main>
      <Footer />
    </>
  );
}
