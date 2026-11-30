import { DubInput } from "@/components/ai-dubbing/Dv";
import { InputNotes } from "@/components/captions/CapHero";
import { HeroCalendar } from "./CalApp";

const STEPS = ["Reading your link", "Preparing a post (sample)", "Opening the calendar (sample)"];
const DONE = "Demo only: this preview does not fetch or process your video. Use the calendar below to try scheduling a sample post.";

/**
 * Hero, measured on the reference at 1440px: a 98px top padding, a 960px-wide
 * 60px/500 headline (-4.2px tracking, white) over a 20px grey line, the input
 * pill with the notes under it, then a 1174px-wide calendar application whose
 * platform list overlaps its left edge and whose video card overlaps the
 * right. The reference's calendar is a picture; this one is interactive.
 */
export function CalHero() {
  return (
    <header className="pt-12 pb-10 min-[768px]:pt-[98px] min-[1280px]:pb-[120px]">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-6 min-[768px]:gap-12">
        <div className="flex w-full max-w-[960px] flex-col items-center gap-5 text-center">
          <h1 className="animate-fade-up m-0 text-[clamp(28px,7.4vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-[#fafafa] motion-reduce:animate-none">Schedule a month’s posts to all platforms in 10 minutes</h1>
          <p className="animate-fade-up m-0 max-w-[640px] text-base leading-6 font-medium text-white/50 motion-reduce:animate-none min-[768px]:text-xl min-[768px]:leading-[30px]" style={{ animationDelay: "120ms" }}>
            One stop to create, edit and schedule all your videos.
          </p>
        </div>
        <div className="animate-fade-up flex w-full flex-col items-center gap-4 motion-reduce:animate-none" style={{ animationDelay: "200ms" }}>
          <DubInput ctaLabel="Schedule post now" steps={STEPS} doneText={DONE} />
          <InputNotes />
        </div>
        <div className="animate-fade-up w-full motion-reduce:animate-none" style={{ animationDelay: "280ms" }}>
          <HeroCalendar />
        </div>
      </div>
    </header>
  );
}

/** The input again under the calendar block (244px band on the reference, no heading of its own). */
export function CalInputBand() {
  return (
    <section aria-label="Try scheduling" className="py-[90px] max-[767px]:py-14">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-4 px-6">
        <DubInput ctaLabel="Schedule post now" steps={STEPS} doneText={DONE} />
        <InputNotes />
      </div>
    </section>
  );
}
