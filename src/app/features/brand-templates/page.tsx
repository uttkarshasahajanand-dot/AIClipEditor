import type { Metadata } from "next";
import { Benefits, Creators, Svg } from "@/components/ai-broll/BrollBands";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { CapCta, CapFaq } from "@/components/captions/CapRest";
import { BrandInput, BrandTrio } from "@/components/brand-templates/Brand";
import { TemplateCards } from "@/components/brand-templates/BrandCards";
import { AssetsBlock, OneClickBlock, PlatformsBlock } from "@/components/brand-templates/BrandVisuals";
import { DubInput } from "@/components/ai-dubbing/Dv";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Brand templates: one-click video editing templates | ClipForge AI",
  description: "Apply your fonts, colors and logo to every clip. A front-end preview of ClipForge AI brand templates: the branded clips and the template, font, logo and vocabulary demos run on sample footage.",
};

const goals = [
  { big: "5min", label: "Target setup time", icon: <Svg><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg> },
  { big: "Higher", label: "Brand recognition", icon: <Svg><path d="m12 3 2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.8Z" /></Svg> },
  { big: "More", label: "Viewer engagement", icon: <Svg><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z" /><circle cx="12" cy="12" r="2.800" /></Svg> },
];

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
  { q: "What makes ClipForge's brand templates feature and video editing templates the best?", a: ["The idea is to set your brand up once: fonts, colors, logo, intro and outro cards and vocabulary, then have every clip come out on brand without manual adjustments.", "This site is a front-end preview, so the template demos on this page show the experience on sample footage rather than processing your video."] },
  { q: "How do templates for video editing save time?", a: ["A template stores your styling decisions, so you stop restyling each clip by hand. Pick a preset, or save your own, and apply it to a whole batch of clips at once."] },
  { q: "Can beginners use video editing template features effectively?", a: ["Yes, that is the goal. Templates are meant to need no design skills and no timeline: choose a layout, add your logo and font, and apply."] },
  { q: "What types of content work with ClipForge's video editing templates and brand templates feature?", a: ["Podcasts, interviews, vlogs, webinars, tutorials and talking-head videos are the primary use cases, in vertical, square or landscape formats."] },
  { q: "Do the video editing templates work across different platforms?", a: ["Templates are planned in 9:16, 16:9 and 1:1 for YouTube, Shorts, Instagram Reels, TikTok, Facebook, LinkedIn and X. Tap a platform on this page to see which format it uses."] },
  { q: "How does ClipForge work?", a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with captions, automatic reframing, B-Roll and your brand template.", "Nothing is processed in this preview."] },
  { q: "What types of videos can I upload?", a: ["ClipForge is built for long-form video of all kinds: podcasts, interviews, vlogs, webinars and streams. Uploads are not live in this preview."] },
  { q: "Which languages are supported?", a: ["Language support is still being finalized for this preview. The final list will be published before launch."] },
  { q: "How to add a brand template", a: ["In the full product you will set a template once from your brand settings: upload a logo, choose a font, add intro and outro cards and list your brand words, then save it as a template.", "The demos on this page, under Stand out with custom brand assets and Make every clip on brand in 1 click, let you try each of those steps on sample footage."] },
  { q: "How many brand templates can I set up?", a: ["Limits have not been decided for this preview. The template demo on this page lets you save up to six sample templates."] },
  { q: "Is ClipForge free to use?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing and plans are not live yet, and no pricing is final."] },
  { q: "I have more questions!", a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."] },
];

export default function BrandTemplatesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <header className="pt-12 pb-10 min-[768px]:pt-[98px] min-[768px]:pb-[42px]">
          <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-4 min-[768px]:gap-12 min-[768px]:px-6">
            <div className="flex w-full max-w-[864px] flex-col items-center gap-6 text-center">
              <p className="animate-fade-up m-0 rounded-full bg-[#1c1c1c] px-4 py-2 text-xs leading-4 font-medium text-white/80 motion-reduce:animate-none min-[768px]:text-sm">Brand templates preview · sample footage with overlays built for this demo</p>
              <h1 className="animate-fade-up m-0 max-w-[639px] text-[clamp(28px,7.4vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-white motion-reduce:animate-none" style={{ animationDelay: "80ms" }}>
                One-click video editing templates <span className="text-white/50">for your brand</span>
              </h1>
              <p className="animate-fade-up m-0 max-w-[700px] text-base leading-6 text-white/60 motion-reduce:animate-none min-[768px]:text-lg min-[768px]:leading-[27px]" style={{ animationDelay: "120ms" }}>
                Our brand templates feature lets you apply your fonts, colors, and logos across every video so that your brand shows up consistently and professionally every time. Now you can make every clip on-brand automatically.
              </p>
            </div>
            <div className="animate-fade-up flex w-full flex-col items-center motion-reduce:animate-none" style={{ animationDelay: "160ms" }}>
              <BrandInput />
            </div>
            <div className="animate-fade-up w-full motion-reduce:animate-none" style={{ animationDelay: "240ms" }}>
              <BrandTrio />
              <p className="m-0 mt-4 text-center text-xs leading-4 text-white/35">Sample footage with captions, logos and buttons added as overlays. Nothing is rendered or exported.</p>
            </div>
          </div>
        </header>
        <Benefits items={goals} note="These are product goals for the full release, not results measured in this preview." />
        <Creators />
        <PlatformsBlock />
        <AssetsBlock />
        <OneClickBlock />
        <section aria-label="Try brand templates" className="py-[90px] max-[767px]:py-14">
          <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-4 px-6">
            <DubInput ctaLabel="Get free clips" steps={["Reading your link", "Applying your template (sample)", "Preparing clips (sample)"]} doneText="Demo only: this preview does not fetch your video or apply a template to it." />
          </div>
        </section>
        <TemplateCards />
        <Platform items={platform} />
        <CapFaq faqs={faqs} />
        <CapCta title="Post one clip every day, on brand" />
      </main>
      <Footer />
    </>
  );
}
