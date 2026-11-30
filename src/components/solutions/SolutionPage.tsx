import { Creators } from "@/components/ai-broll/BrollBands";
import { Platform, type PlatformItem } from "@/components/captions/CapBands";
import { AudioFaq } from "@/components/enhance-audio/AudioRest";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SOL_FAQS, type Solution } from "@/data/solutions";
import { SolCards, SolCta, SolExamples, SolFeature, SolHero, SolPrompts, SolQuote, SolStats, SolSupport, SolWorkflow } from "./Sol";

const PLATFORM: PlatformItem[] = [
  { title: "AI clip generator", text: "Upload a long video and get a ranked set of short clips", href: "/products/ai-clip-generator" },
  { title: "Video editor", text: "Trim, rename and fine-tune every clip before it goes out", href: "/products/ai-video-editor" },
  { title: "Captions", text: "Edit the words and choose karaoke, plain or one-word styles", href: "/products/ai-captions" },
  { title: "Reframe", text: "Vertical, square or landscape, with the speaker kept in frame", href: "/products/ai-reframe" },
  { title: "Connected accounts and publishing", text: "Link your accounts, write each post and publish", href: "/products/social-publishing" },
  { title: "Content calendar", text: "Schedule posts and drag them between days", href: "/products/content-calendar" },
];

/** Renders one solutions page from its config: the sections appear in the order the page lists them. */
export function SolutionPage({ s }: { s: Solution }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <SolHero s={s} />
        {s.sections.map((sec, i) => {
          switch (sec.t) {
            case "strip": return <Creators key={i} compact />;
            case "examples": return <SolExamples key={i} slug={s.slug} title={sec.title} tabs={sec.tabs} note={sec.note} />;
            case "stats": return <SolStats key={i} title={sec.title} items={sec.items} />;
            case "quote": return <SolQuote key={i} quote={sec.quote} who={sec.who} />;
            case "feature": return <SolFeature key={i} slug={s.slug} title={sec.title} text={sec.text} eyebrow={sec.eyebrow} minis={sec.minis} side={sec.side} clips={sec.clips} chips={sec.chips} link={sec.link} />;
            case "workflow": return <SolWorkflow key={i} slug={s.slug} title={sec.title} text={sec.text} items={sec.items} />;
            case "cards": return <SolCards key={i} slug={s.slug} title={sec.title} text={sec.text} cards={sec.cards} />;
            case "prompts": return <SolPrompts key={i} slug={s.slug} title={sec.title} text={sec.text} prompts={sec.prompts} />;
            case "support": return <SolSupport key={i} title={sec.title} items={sec.items} />;
            case "platform": return <Platform key={i} items={PLATFORM} flush text={sec.text} />;
            case "faq": return <AudioFaq key={i} faqs={SOL_FAQS} />;
            case "cta": return <SolCta key={i} slug={s.slug} title={sec.title} text={sec.text} button={sec.button} />;
          }
        })}
      </main>
      <Footer />
    </>
  );
}
