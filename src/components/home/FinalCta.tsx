/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */
import { poster, START_HREF } from "@/data/home";
import { Em, HVideo, LimeButton } from "./primitives";

const FLOATERS = [
  { p: "scene-vlogger", cls: "left-[6%] top-[14%] -rotate-6", delay: "0s" },
  { p: "podcast", cls: "left-[15%] bottom-[10%] rotate-3", delay: "1.2s" },
  { p: "scene-presenter", cls: "right-[7%] top-[12%] rotate-6", delay: "0.6s" },
  { p: "gaming", cls: "right-[14%] bottom-[9%] -rotate-3", delay: "1.8s" },
];

export function FinalCta() {
  return (
    <section className="bg-hm-bg2 px-3 pb-3 text-hm-ink md:px-6 md:pb-6">
      <div className="relative mx-auto flex min-h-[560px] max-w-[1480px] items-center justify-center overflow-hidden rounded-[28px] bg-black md:min-h-[680px] md:rounded-[40px]">
        <HVideo name="cta-bg" className="absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,rgb(11_12_10/0.55),rgb(11_12_10/0.88))]" />
        {FLOATERS.map((f) => (
          <div key={f.p} aria-hidden="true" className={`absolute hidden aspect-[9/16] w-[120px] overflow-hidden rounded-2xl ring-1 ring-hm-ink/25 min-[1024px]:block ${f.cls}`}>
            <img src={poster(f.p)} alt="" loading="lazy" decoding="async" className="hm-float size-full object-cover opacity-80" style={{ animationDelay: f.delay }} />
          </div>
        ))}
        <div className="relative z-10 mx-auto max-w-[52rem] px-5 py-20 text-center">
          <h2 className="m-0 text-[clamp(2.3rem,6.6vw,5.6rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">
            Your next viral moment is <Em className="text-hm-lime">already in your video.</Em>
          </h2>
          <p className="mx-auto m-0 mt-6 max-w-[30rem] text-[17px] leading-relaxed text-hm-ink/70">Upload your video. Let AI find the moments worth sharing.</p>
          <div className="mt-9 flex justify-center">
            <LimeButton href={START_HREF} className="h-14 px-8 text-[16px]">
              Start creating for free
            </LimeButton>
          </div>
        </div>
      </div>
    </section>
  );
}
