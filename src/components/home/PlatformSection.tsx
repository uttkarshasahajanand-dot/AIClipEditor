import { Em, Eyebrow } from "./primitives";
import { PlatformPreview } from "./visuals";

export function PlatformSection() {
  return (
    <section id="workflow" className="scroll-mt-16 bg-hm-bg2 py-20 text-hm-ink md:py-32">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="max-w-[46rem]">
          <Eyebrow>Where it goes</Eyebrow>
          <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
            Ready for <Em className="text-hm-lime">every feed.</Em>
          </h2>
          <p className="m-0 mt-5 max-w-[34rem] text-[17px] leading-relaxed text-hm-ink/60">Pick a platform. ClipForge prepares the right ratio and keeps captions inside its safe zones.</p>
        </div>
        <div className="mt-10 rounded-[26px] bg-hm-card p-5 ring-1 ring-hm-ink/10 md:mt-14 md:rounded-[34px] md:p-10">
          <PlatformPreview large />
        </div>
      </div>
    </section>
  );
}
