import type { Metadata } from "next";
import { Creators } from "@/components/ai-broll/BrollBands";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { CapCta, CapFaq } from "@/components/captions/CapRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ApiFlow } from "@/components/team-workspace/TeamApi";
import { BrandApplyVisual } from "@/components/team-workspace/TeamBrand";
import { FoldersVisual } from "@/components/team-workspace/TeamFolders";
import { TeamEditor, TeamHeroInput } from "@/components/team-workspace/TeamHero";
import { CreateTeamCard } from "@/components/team-workspace/TeamInvite";
import { TwBlock } from "@/components/team-workspace/Tw";

export const metadata: Metadata = {
  title: "Team workspace: collaboration for video teams | ClipForge AI",
  description: "Maximize your team's productivity with AI. A front-end preview of ClipForge AI team workspaces: the editor, invitation, folder, brand template and API pictures are simulated demonstrations on sample footage.",
};

const platform: PlatformItem[] = [
  { title: "AI clipping", text: "Turn long videos into viral shorts in 1 click", href: "/#demo" },
  { title: "AI captioning", text: "Add animated captions to your video to boost visual appeal", href: "/features/captions" },
  { title: "Social media calendar", text: "Publish, schedule & manage all your social posts in one place", href: "/features/calendar" },
  { title: "AI B-Roll", text: "Automatically add AI B-Roll to boost watch time", href: "/features/ai-b-roll" },
  { title: "AI voiceover", text: "Generate realistic speech with AI to increase video watch time", href: "/features/ai-dubbing" },
  { title: "Analytics", text: "Analyze your video performance to unlock growth insights" },
  { title: "Audio cleaning", text: "Remove filler words, pauses & enhance audio in 1 click", href: "/features/enhance-audio" },
  { title: "AI reframe", text: "Automatically reframe your videos to 9:16, 16:9, or 1:1", href: "/features/ai-reframe" },
];

const faqs: { q: string; a: string[] }[] = [
  { q: "How does ClipForge work?", a: ["ClipForge AI is designed to analyze your video, pick the most engaging moments from a long recording, rearrange them into a short clip and polish it with captions, automatic reframing and B-Roll, so the clip is coherent and attention-grabbing.", "This site is a front-end preview: the demos show the experience and do not process any video yet."] },
  { q: "What types of videos can I upload?", a: ["ClipForge is built for long-form video of all kinds: podcasts, interviews, vlogs, webinars and streams. ClipAnything extends clipping to sports, TV shows and footage with little or no dialogue, and you will be able to describe a moment in plain language to clip it."] },
  { q: "Which languages are supported?", a: ["Language support is still being finalized for this preview. The final list will be published before launch."] },
  { q: "Can I add captions?", a: ["Yes, that is the plan: captions are generated automatically and every word stays editable, together with your team, in the collaborative editor. Accuracy figures are not published for this preview."] },
  { q: "Is ClipForge free to use?", a: ["This site is a front-end preview of ClipForge AI. Accounts, billing, trials and plans are not live yet, and no pricing is final."] },
  { q: "I have more questions!", a: ["ClipForge AI is still a preview, so there is no support channel yet. Check back soon: we will list how to reach us here as soon as it is available."] },
];

export default function TeamWorkspacePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <header className="pt-12 pb-10 min-[768px]:pt-[98px] min-[768px]:pb-[38px]">
          <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-4 min-[768px]:gap-12 min-[768px]:px-6">
            <h1 className="animate-fade-up m-0 max-w-[960px] text-center text-[clamp(28px,7.4vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-white motion-reduce:animate-none">
              <span className="text-white/50">Maximize your</span> team&apos;s productivity <span className="whitespace-nowrap text-white/50">with AI</span>
            </h1>
            <div className="animate-fade-up flex w-full flex-col items-center motion-reduce:animate-none" style={{ animationDelay: "120ms" }}>
              <TeamHeroInput />
            </div>
            <div className="animate-fade-up w-full motion-reduce:animate-none min-[768px]:mt-4" style={{ animationDelay: "220ms" }}>
              <TeamEditor />
              <p className="m-0 mt-4 text-center text-xs leading-4 text-white/35">A simulated editor on sample footage. The cursors move on a script: no teammates are connected.</p>
            </div>
          </div>
        </header>
        <Creators />
        <TwBlock title="Collaborate seamlessly with your entire team" text="Easily set up a team account in under 5 minutes to collaborate with your team members. Try it: name a team, then invite teammates and set their roles." minH={464}>
          <CreateTeamCard />
        </TwBlock>
        <TwBlock title="Stay organized with project folders" text="Keep all your video content neatly organized and easy to find with customizable project folders. Open a folder, search, sort, rename it or move a project.">
          <FoldersVisual />
        </TwBlock>
        <TwBlock title="Brand templates" text="Create reusable brand templates and ensure your team stays on brand with our collaborative video editing tool. Change the template and all three videos follow." link={{ href: "/features/brand-templates", label: "Learn more →" }}>
          <BrandApplyVisual />
        </TwBlock>
        <TwBlock title="Integrate ClipForge to your workflow via API" text="ClipForge is designed to fit into your workflow via API, so that your team can keep using the tools they're already comfortable with. This is a picture of the idea: there is no API in this preview." minH={522} wide>
          <ApiFlow />
        </TwBlock>
        <Platform items={platform} />
        <CapFaq faqs={faqs} />
        <CapCta title="Post one clip every day for free" />
      </main>
      <Footer />
    </>
  );
}
