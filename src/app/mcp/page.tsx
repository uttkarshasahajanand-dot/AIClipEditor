import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { McpBento, McpHero, McpTools } from "@/components/mcp/McpTop";
import { McpBuilding, McpCompare, McpCta, McpFaq, McpPrompts, McpScale } from "@/components/mcp/McpRest";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Video MCP for any agent | ClipForge AI",
  description: "A front-end preview of the planned ClipForge MCP server: client tabs with placeholder install steps, copyable prompts and tool pictures. No MCP server exists yet.",
};

export default function McpPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <McpHero />
        <McpBento />
        <McpTools />
        <McpPrompts />
        <McpBuilding />
        <McpCompare />
        <McpScale />
        <McpCta />
        <McpFaq />
      </main>
      <Footer />
    </>
  );
}
