import type { Metadata } from "next";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { CapCta, CapFaq } from "@/components/captions/CapRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { EditTabs } from "@/components/xml/XmlEditor";
import { ExportBlock } from "@/components/xml/XmlExport";
import { XmlHero, XmlInputBand } from "@/components/xml/XmlHero";

export const metadata: Metadata = {
  title: "Export to XML: edit your clips in your own editing software | ClipForge AI",
  description: "Export clips as XML with SRT captions and original segments to keep editing elsewhere. A front-end preview of ClipForge AI: the export, trim, reframe and caption demos on this page are interactive illustrations.",
};

const platform: PlatformItem[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to your video to boost visual appeal", href: "/features/captions" },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", href: "/features/calendar" },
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
  { q: "Can I export clips to Adobe Premiere Pro and DaVinci Resolve?", a: ["That is the plan: export as an XML timeline that opens in editing software such as Adobe Premiere Pro and DaVinci Resolve. Which plans include it is not decided. In this preview the Export XML button builds a small sample file that has not been tested in either program."] },
  { q: "What's included in the exported XML folder?", a: ["The planned folder holds the XML file, an SRT captions file, the original video segments and short tutorials. The demo on this page downloads only a sample XML and a sample SRT; it does not render or include any video."] },
  { q: "What can I do when I export a clip file to an editing program?", a: ["Trim or extend each clip (the plan adds 30 seconds to the start and end), reframe it to another aspect ratio, and restyle the captions by importing the SRT. The three tabs on this page let you try each idea on a sample clip."] },
  { q: "Is ClipForge free to use?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing is final."] },
  { q: "I have more questions!", a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."] },
];

export default function ExportToXmlPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <XmlHero />
        <Creators />
        <ExportBlock />
        <EditTabs />
        <XmlInputBand />
        <Platform items={platform} />
        <CapFaq faqs={faqs} />
        <CapCta title="Export your next clip" />
      </main>
      <Footer />
    </>
  );
}
