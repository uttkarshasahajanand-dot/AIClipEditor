import type { Metadata } from "next";
import { ApiMcp } from "@/components/ai-broll/BrollApi";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { AudioCleanup } from "@/components/enhance-audio/AudioCleanup";
import { AudioCompare } from "@/components/enhance-audio/AudioCompare";
import { AudioFix } from "@/components/enhance-audio/AudioFix";
import { AudioFormats } from "@/components/enhance-audio/AudioFormats";
import { AudioHeroInput, AudioHeroVisual } from "@/components/enhance-audio/AudioHero";
import { WhatItRemoves } from "@/components/enhance-audio/AudioRemoves";
import { AudioCta, AudioFaq, type Faq } from "@/components/enhance-audio/AudioRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Enhance audio: pro-level audio with no additional equipment | ClipForge AI",
  description: "Remove background noise, filler words, pauses and bad takes in one click. A front-end preview of ClipForge AI audio enhancement: the demos run on sample footage and a labelled demonstration sound.",
};

const platform: PlatformItem[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to your video to boost visual appeal", href: "/features/captions" },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", href: "/features/calendar" },
  { title: "AI B-Roll", text: "Automatically add AI B-Roll to boost watch time", href: "/features/ai-b-roll" },
  { title: "AI voiceover", text: "Generate realistic speech with AI to increase video watch time", href: "/features/ai-dubbing" },
  { title: "Analytics", text: "Analyze your video performance to unlock growth insights" },
  { title: "Audio cleaning", text: "Remove filler words, pauses & enhance audio in 1 click", href: "/features/enhance-audio", current: true },
  { title: "AI reframe", text: "Automatically reframe your videos to 9:16, 16:9, or 1:1", href: "/features/ai-reframe" },
];

const faqs: Faq[] = [
  { q: "Do I need to adjust the settings manually, or does Speech Enhancement work automatically?", a: ["The plan is for Speech Enhancement to apply sensible default levels of noise reduction and voice volume on its own, with each setting adjustable if you want more control.", "This site is a front-end preview, so nothing is processed yet: the demos on this page show the idea on sample footage."] },
  { q: "What does Speech Enhancement improve?", a: ["It is designed to reduce background noise while improving voice clarity and volume, so low-quality recordings sound clearer and more professional. The Original and Enhanced sample on this page is a labelled demonstration, not the output of a model."] },
  { q: "What languages are supported?", a: ["Language support is still being finalized for this preview. The final list will be published before launch."] },
  { q: "Does it work on long recordings and podcasts?", a: ["Long recordings and podcasts are the main use case this is built for. Nothing is uploaded or processed in this preview."] },
  { q: "Is Enhance Speech included in the free plan?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing or limits are final."] },
];

export default function EnhanceAudioPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <header className="pt-12 pb-10 min-[768px]:pt-[96px] min-[768px]:pb-[60px]">
          <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-8 px-4 min-[768px]:gap-10 min-[768px]:px-6">
            <div className="flex w-full max-w-[800px] flex-col items-center gap-4 text-center min-[768px]:gap-6">
              <h1 className="animate-fade-up m-0 text-[clamp(32px,9.2vw,64px)] leading-[1.08] font-semibold tracking-[-0.05em] text-white motion-reduce:animate-none min-[768px]:leading-[69.12px]">Pro-level audio with no additional equipment</h1>
              <p className="animate-fade-up m-0 max-w-[632px] text-base leading-6 text-white/55 motion-reduce:animate-none min-[768px]:text-xl min-[768px]:leading-[30px]" style={{ animationDelay: "80ms" }}>
                Enhance your audio by removing background noise, filler words, pauses, and bad takes in one click.
              </p>
            </div>
            <div className="animate-fade-up flex w-full flex-col items-center motion-reduce:animate-none" style={{ animationDelay: "160ms" }}>
              <AudioHeroInput />
            </div>
            <div className="animate-fade-up w-full motion-reduce:animate-none" style={{ animationDelay: "240ms" }}>
              <AudioHeroVisual />
            </div>
          </div>
        </header>
        <Creators />
        <AudioFix />
        <AudioCompare />
        <AudioCleanup />
        <WhatItRemoves />
        <AudioFormats />
        <ApiMcp />
        <Platform items={platform} flush text="No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform." />
        <AudioFaq faqs={faqs} />
        <AudioCta />
      </main>
      <Footer />
    </>
  );
}
