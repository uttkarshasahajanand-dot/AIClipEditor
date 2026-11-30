import type { Metadata } from "next";
import Link from "next/link";
import { ClientPanel, DevSection } from "@/components/devpages/Common";
import { Navbar } from "@/components/layout/Navbar";
import { Gallery } from "@/components/mcp-inspiration/Gallery";
import { InspirationHero } from "@/components/mcp-inspiration/InspirationHero";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Everything your agent can build: MCP inspiration | ClipForge AI",
  description: "Copy-ready prompts for video workflows. A front-end preview: ClipForge has no MCP server yet, so these are ideas to copy, with placeholder install steps.",
};

export default function McpInspirationPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <InspirationHero />
        <Gallery />
        <DevSection id="insp-install" title="Install in a few minutes" className="pb-16 min-[768px]:pb-[80px]">
          <div className="mx-auto flex w-full max-w-[1008px] flex-col items-center gap-6">
            <ClientPanel initial="claude" />
            <Link href="/mcp" className="text-sm text-white/60 transition-colors hover:text-white">About the ClipForge MCP <span aria-hidden="true">→</span></Link>
          </div>
        </DevSection>
      </main>
      <Footer />
    </>
  );
}
