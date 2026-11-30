import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import { ThumbFaq, ThumbFeatures, ThumbPlatform, ThumbTools } from "@/components/thumbnail/ThumbSections";
import { ThumbGallery } from "@/components/thumbnail/ThumbGallery";
import { ThumbTool } from "@/components/thumbnail/ThumbTool";
import { ThumbWidget } from "@/components/thumbnail/ThumbWidget";

export const metadata: Metadata = {
  title: "AI YouTube Thumbnail Maker: sample thumbnails in seconds | ClipForge AI",
  description: "A front-end preview of the ClipForge AI YouTube thumbnail maker. Paste a link and get sample thumbnails drawn from stock frames: nothing is fetched and no AI model runs.",
};

export default function YoutubeThumbnailMakerPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[#09090b] font-sans text-[#fafafa]">
      <header className="w-full p-6 max-sm:px-4 max-sm:py-3">
        <div className="flex w-full flex-row items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-row items-center gap-2">
            <Link href="/" className="flex h-7 min-w-0 items-center gap-2 rounded-md text-sm leading-5 font-medium text-[#9b9ea3] transition-colors hover:text-white">
              <LogoMark className="size-6 flex-none text-white" />
              <span className="font-semibold text-white">ClipForge</span>
              <span aria-hidden="true" className="h-4 w-px bg-white/25" />
              <span className="truncate font-semibold text-white">YouTube Thumbnail Maker</span>
            </Link>
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] leading-4 font-medium text-white max-[480px]:hidden">Free</span>
          </div>
          <Link href="/features/ai-producer" className="flex h-9 flex-none items-center rounded-[10px] bg-[#fafafa] px-4 text-sm leading-5 font-medium text-[#18181b] transition-colors hover:bg-white">
            <span className="max-sm:hidden">Sign up for ClipForge</span>
            <span className="sm:hidden">Sign up</span>
          </Link>
        </div>
      </header>

      <main className="flex w-full flex-1 flex-col items-center">
        <section aria-labelledby="thumb-title" className="flex w-full flex-col items-center gap-10 px-3 pt-[80px] pb-[74px] max-sm:pt-8">
          <div className="flex w-full max-w-[920px] flex-col items-center gap-2 text-center">
            <h1 id="thumb-title" className="m-0 text-5xl leading-[48px] font-semibold tracking-[-0.05em] text-[#fafafa]">
              Create Click-Worthy YouTube Thumbnails in Seconds with AI
            </h1>
            <p className="m-0 text-xl leading-7 text-[#a1a1aa]">Turn any video into a click magnet with thumbnails that grab attention and drive views. Our AI YouTube thumbnail maker creates professional designs instantly - no design skills needed.</p>
          </div>
          <div className="flex w-full flex-col items-center gap-8">
            <ThumbTool />
          </div>
        </section>
        <ThumbGallery />
        <ThumbFeatures />
        <ThumbPlatform />
        <ThumbFaq />
        <ThumbTools />
      </main>

      <footer className="mx-3 border-t border-[#27272a] px-6 py-8 max-sm:px-3">
        <p className="m-0 text-sm leading-5 text-[#9b9ea3]">©2026 ClipForge AI. A front-end preview.</p>
      </footer>
      <ThumbWidget />
    </div>
  );
}
