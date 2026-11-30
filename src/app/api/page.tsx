import type { Metadata } from "next";
import { ApiAgents, ApiCta, ApiHero, ApiWhy, ApiWho } from "@/components/api/ApiBlocks";
import { ApiCode } from "@/components/api/ApiCode";
import { ApiFeatures } from "@/components/api/ApiFeatures";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "ClipForge API: the video API every AI agent can call | ClipForge AI",
  description: "A front-end preview of the planned ClipForge API: illustrative code samples with a placeholder host, and pictures of what you will be able to build. No API exists yet.",
};

export default function ApiPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <ApiHero />
        <ApiCode />
        <ApiFeatures />
        <ApiWho />
        <ApiWhy />
        <ApiAgents />
        <ApiCta />
      </main>
      <Footer />
    </>
  );
}
