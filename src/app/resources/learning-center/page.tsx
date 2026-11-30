import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { LearningCenter } from "@/components/resources/learning-center/LearningCenter";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Learning center | ClipForge AI",
  description: "Tutorials and tips for ClipForge AI. A front-end preview: each tutorial opens a help article describing how the planned feature is meant to work.",
};

export default function LearningCenterPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <LearningCenter />
      </main>
      <Footer />
    </>
  );
}
