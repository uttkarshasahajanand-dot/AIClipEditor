import type { Metadata } from "next";
import { ApiMcp } from "@/components/ai-broll/BrollApi";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { CapCta, CapFaq } from "@/components/captions/CapRest";
import { Navbar } from "@/components/layout/Navbar";
import { HeroInput, ReframeBlock, ReframeHero, TrackBlock } from "@/components/reframe/Reframe";
import { GenreSection, LayoutsBlock, ManualBlock } from "@/components/reframe/ReframeShow";
import { Footer } from "@/components/sections/Footer";
import { InputNotes } from "@/components/captions/CapHero";
import { DubInput } from "@/components/ai-dubbing/Dv";

export const metadata: Metadata = {
  title: "AI Reframe: resize any video in one click | ClipForge AI",
  description: "Reframe any video to 9:16, 1:1 or 16:9. A front-end preview of ClipForge AI Reframe: the before and after, tracking and layout pictures are scripted demonstrations on sample footage.",
};

const platform: PlatformItem[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to your video to boost visual appeal", href: "/features/captions" },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", href: "/features/calendar" },
  { title: "AI B-Roll", text: "Automatically add AI B-Roll to boost watch time", href: "/features/ai-b-roll" },
  { title: "AI voiceover", text: "Generate realistic speech with AI to increase video watch time", href: "/features/ai-video-editor" },
  { title: "Analytics", text: "Analyze your video performance to unlock growth insights" },
  { title: "Audio cleaning", text: "Remove filler words, pauses & enhance audio in 1 click", href: "/features/enhance-audio" },
  { title: "AI reframe", text: "Automatically reframe your videos to 9:16, 16:9, or 1:1", href: "/features/ai-reframe", current: true },
];

const faqs: { q: string; a: string[] }[] = [
  { q: "How does ClipForge work?", a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with captions, automatic reframing and B-Roll.", "This site is a front-end preview: the demos show the experience and do not process any video yet."] },
  { q: "What types of videos can I upload?", a: ["ClipForge is built for long-form video of all kinds: podcasts, interviews, vlogs, webinars and streams. ClipAnything extends clipping to sports, TV shows and footage with little or no dialogue."] },
  { q: "Which languages are supported?", a: ["Language support is still being finalized for this preview. The final list will be published before launch."] },
  { q: "What types of videos can AI Reframe handle?", a: ["The goal is every genre: podcasts, interviews, product demos, sports highlights, gaming and live streams. The genre row on this page shows ten kinds of sample footage."] },
  { q: "Can I adjust the aspect ratio of my content?", a: ["Yes, that is the plan: 9:16 (portrait), 1:1 (square) or 16:9 (landscape). The manual reframe demo on this page lets you try all three on sample footage."] },
  { q: "Can I customize my frame?", a: ["You will be able to adjust the frame by hand and, later, target faces, actions or objects. In the demo above you can drag and resize the crop frame on a sample clip."] },
  { q: "Does AI Reframe handle moving objects or dynamic scenes?", a: ["That is what the reframing is designed for: following a speaker walking on stage or a ball in sports footage. In this preview nothing is tracked: the green box follows a path written by hand for each sample clip."] },
  { q: "Is ClipForge free to use?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing is final."] },
  { q: "I have more questions!", a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."] },
];

export default function AiReframePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <header className="pt-12 pb-10 min-[768px]:pt-[98px] min-[768px]:pb-[42px]">
          <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-4 min-[768px]:gap-12 min-[768px]:px-6">
            <div className="flex w-full max-w-[864px] flex-col items-center gap-6 text-center">
              <p className="animate-fade-up m-0 rounded-full bg-[#1c1c1c] px-4 py-2 text-xs leading-4 font-medium text-white/80 motion-reduce:animate-none min-[768px]:text-sm">Reframe preview · scripted demonstration on sample footage</p>
              <h1 className="animate-fade-up m-0 text-[clamp(28px,7.4vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-white motion-reduce:animate-none" style={{ animationDelay: "80ms" }}>
                <span className="text-white/50">The easiest way to</span> resize any video <span className="text-white/50">in one click</span>
              </h1>
            </div>
            <div className="animate-fade-up flex w-full flex-col items-center motion-reduce:animate-none" style={{ animationDelay: "160ms" }}>
              <HeroInput />
            </div>
            <div className="animate-fade-up w-full motion-reduce:animate-none min-[768px]:mt-6" style={{ animationDelay: "240ms" }}>
              <ReframeHero />
              <p className="m-0 mt-4 text-center text-xs leading-4 text-white/35">The crop window follows a path written by hand for this clip. Nothing is detected or tracked.</p>
            </div>
          </div>
        </header>
        <Creators />
        <GenreSection />
        <section aria-label="Try reframing" className="py-[90px] max-[767px]:py-14">
          <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-4 px-6">
            <DubInput ctaLabel="Resize video now" steps={["Reading your link", "Choosing a layout (sample)", "Reframing (sample)"]} doneText="Demo only: this preview does not fetch or reframe your video." />
            <InputNotes />
          </div>
        </section>
        <ReframeBlock />
        <TrackBlock />
        <LayoutsBlock />
        <ManualBlock />
        <Platform items={platform} />
        <ApiMcp />
        <CapFaq faqs={faqs} />
        <CapCta title="Reframe your next video" />
      </main>
      <Footer />
    </>
  );
}
