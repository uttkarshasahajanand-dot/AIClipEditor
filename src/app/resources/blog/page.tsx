import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CtaBand } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { BlogIndex, Newsletter } from "@/components/resources/blog/BlogIndex";

export const metadata: Metadata = {
  title: "Blog: notes on turning long video into short clips | ClipForge AI",
  description: "Guides on clipping, captions, editing and publishing, plus updates from the ClipForge preview. Authors are sample names and case studies use invented numbers.",
};

export default function BlogPage() {
  return (
    <ProductShell>
      <BlogIndex />
      <Newsletter />
      <CtaBand title={<>Turn your next long video <Glow>into short clips.</Glow></>} text="Open the Studio, run the sample video and see the whole workflow from upload to a scheduled clip." label="Try the Studio" second={{ label: "Explore the AI Clip Generator", href: "/products/ai-clip-generator" }} posters={["scene-vlogger", "podcast", "ed-interview"]} />
    </ProductShell>
  );
}
