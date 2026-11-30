import type { Metadata } from "next";
import { ApiMcp } from "@/components/ai-broll/BrollApi";
import { Creators } from "@/components/ai-broll/BrollBands";
import { EditorAip } from "@/components/ai-editor/EditorAip";
import { EditorControl } from "@/components/ai-editor/EditorControl";
import { EditorCta } from "@/components/ai-editor/EditorCta";
import { EditorHero } from "@/components/ai-editor/EditorHero";
import { EditorBenefits, EditorCapabilities, EditorFaq, EditorProducts, EditorVideos } from "@/components/ai-editor/EditorRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "AI Video Editor: edit videos with AI, no editing skills needed | ClipForge AI",
  description:
    "Two ways to create: start from a long video, or from raw footage. A front-end preview of the ClipForge AI video editor and AI Producer.",
};

export default function AiVideoEditorPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <EditorHero />
        <Creators compact />
        <EditorAip />
        <EditorControl />
        <EditorBenefits />
        <EditorVideos />
        <EditorCapabilities />
        <EditorProducts />
        <ApiMcp />
        <EditorFaq />
        <EditorCta />
      </main>
      <Footer />
    </>
  );
}
