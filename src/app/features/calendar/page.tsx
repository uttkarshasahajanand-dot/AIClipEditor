import type { Metadata } from "next";
import { ApiMcp } from "@/components/ai-broll/BrollApi";
import { Creators } from "@/components/ai-broll/BrollBands";
import { CalHero, CalInputBand } from "@/components/calendar/CalHero";
import { AiBlock, AnalyticsBlock, CalendarBlock, PublishBlock } from "@/components/calendar/CalVisuals";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { CapCta, CapFaq } from "@/components/captions/CapRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Social media scheduler: schedule a month of posts | ClipForge AI",
  description: "Schedule videos to every social platform from one content calendar. A front-end preview of the ClipForge AI scheduler: the calendar, captions and analytics on this page are interactive demos on sample data.",
};

const platform: PlatformItem[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to your video to boost visual appeal", href: "/features/captions" },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", href: "/features/calendar", current: true },
  { title: "AI B-Roll", text: "Automatically add AI B-Roll to boost watch time", href: "/features/ai-b-roll" },
  { title: "AI voiceover", text: "Generate realistic speech with AI to increase video watch time", href: "/features/ai-video-editor" },
  { title: "Analytics", text: "Analyze your video performance to unlock growth insights" },
  { title: "Audio cleaning", text: "Remove filler words, pauses & enhance audio in 1 click", href: "/features/enhance-audio" },
  { title: "AI reframe", text: "Automatically reframe your videos to 9:16, 16:9, or 1:1", href: "/features/ai-reframe" },
];

const faqs: { q: string; a: string[] }[] = [
  { q: "How does ClipForge work?", a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with captions, automatic reframing and B-Roll.", "This site is a front-end preview: the demos show the experience and do not process any video yet."] },
  { q: "What types of videos can I upload?", a: ["ClipForge is built for long-form video of all kinds: podcasts, interviews, vlogs, webinars and streams. ClipAnything extends clipping to sports, TV shows and footage with little or no dialogue."] },
  { q: "Which languages are supported?", a: ["Language support is still being finalized for this preview. The final list will be published before launch."] },
  { q: "How many social media platforms can I post my videos to?", a: ["The scheduler is designed for YouTube, YouTube Shorts, Instagram Reels, TikTok, Facebook Pages, LinkedIn and X. No account is connected in this preview, so nothing is posted anywhere."] },
  { q: "Can I upload local videos and schedule them?", a: ["That is the plan, for mp4 files up to 200MB. In this preview you can pick a local mp4 in the schedule dialog: it is checked for type and size and previewed in your browser, and it never leaves your device."] },
  { q: "How do I schedule my social media posts?", a: ["Pick a day on the calendar, press Schedule post, choose the platforms, date and time, and save. Drag a post to another day to move it. Try it on the calendar at the top of this page: posts live in the page only and are lost when you reload."] },
  { q: "Is ClipForge free to use?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing is final."] },
  { q: "I have more questions!", a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."] },
];

export default function CalendarPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <CalHero />
        <Creators />
        <PublishBlock />
        <CalendarBlock />
        <CalInputBand />
        <AiBlock />
        <AnalyticsBlock />
        <Platform items={platform} />
        <ApiMcp />
        <CapFaq faqs={faqs} />
        <CapCta title="Schedule your next clip" />
      </main>
      <Footer />
    </>
  );
}
