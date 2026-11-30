import type { Metadata } from "next";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Navbar } from "@/components/layout/Navbar";
import { CsHero, CsQuote, CsRows, CsStats, CsSuccess } from "@/components/resources/customer-stories/CustomerStories";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Customer stories | ClipForge AI",
  description: "Sample customer stories for ClipForge AI. ClipForge has no customers yet: every person, quote and number on this page is an invented sample used to show the layout.",
};

export default function CustomerStoriesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <CsHero />
        <Creators compact />
        <CsRows />
        <CsQuote />
        <CsStats />
        <CsSuccess />
      </main>
      <Footer />
    </>
  );
}
