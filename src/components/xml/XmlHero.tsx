import { DubInput } from "@/components/ai-dubbing/Dv";
import { InputNotes } from "@/components/captions/CapHero";
import { ExportHeroVisual } from "./XmlHeroVisual";

export const XML_STEPS = ["Reading your link", "Preparing clips (sample)", "Getting the XML folder ready (sample)"];
export const XML_DONE = "Demo only: this preview does not fetch or process your video. Use the Export XML button further down to build sample XML and SRT files.";

/**
 * Hero, measured on the reference at 1440px: a 98px top padding, a 60px/500
 * headline (-4.2px tracking), 8px below it a 20px/24px grey line 537px wide
 * (two lines), 48px below the input pill, 98px below that a 1104x284 looping
 * picture, and 113px of space under it. The header is 833px tall.
 */
export function XmlHero() {
  return (
    <header className="pt-12 pb-10 min-[768px]:pt-[98px] min-[768px]:pb-[85px]">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-4 min-[768px]:gap-12 min-[768px]:px-6">
        <div className="flex w-full max-w-[800px] flex-col items-center gap-2 text-center">
          <h1 className="animate-fade-up m-0 text-[clamp(28px,7.4vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-[#fafafa] motion-reduce:animate-none">Export to XML</h1>
          <p className="animate-fade-up m-0 max-w-[537px] text-base leading-6 font-medium text-white/50 motion-reduce:animate-none min-[768px]:text-xl min-[768px]:leading-6" style={{ animationDelay: "120ms" }}>
            Export your clips as XML files to edit in the NLE software you’re most comfortable with.
          </p>
        </div>
        <div className="animate-fade-up w-full motion-reduce:animate-none" style={{ animationDelay: "200ms" }}>
          <DubInput ctaLabel="Get free clips" steps={XML_STEPS} doneText={XML_DONE} />
        </div>
        <div className="animate-fade-up w-full motion-reduce:animate-none min-[768px]:mt-[50px]" style={{ animationDelay: "280ms" }}>
          <ExportHeroVisual />
          <p className="m-0 mt-3 text-center text-xs leading-4 text-white/35">Animated illustration of an export. This preview does not fetch or process the link above; try the Export XML demo further down.</p>
        </div>
      </div>
    </header>
  );
}

/** The input again under the editing block (244px band on the reference), with the notes the hero leaves out. */
export function XmlInputBand() {
  return (
    <section aria-label="Try exporting" className="py-[90px] max-[767px]:py-14">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-4 px-6">
        <DubInput ctaLabel="Get free clips" steps={XML_STEPS} doneText={XML_DONE} />
        <InputNotes />
      </div>
    </section>
  );
}
