import Link from "next/link";
import { Eclip } from "./Eclip";

const arrow = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-white/60">
    <path d="M3 8h10m-4-4 4 4-4 4" />
  </svg>
);

function Card({ eyebrow, title, cta, href, visual }: { eyebrow: string; title: string; cta: string; href: string; visual: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center gap-9 rounded-[20px] bg-[#191919] px-7 py-7 text-center transition-[transform,background-color] duration-300 ease-out hover:-translate-y-1 hover:bg-[#1e1e1e] min-[768px]:h-[360px]"
    >
      <div className="flex h-[90px] w-full items-center justify-center gap-3">{visual}</div>
      <div className="flex max-w-[262px] flex-col gap-2">
        <p className="m-0 text-base leading-5 font-semibold text-white/50">{eyebrow}</p>
        <h3 className="m-0 text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-white">{title}</h3>
      </div>
      <span className="mt-auto inline-flex h-12 w-[172px] items-center justify-center rounded-full bg-white text-base leading-5 font-medium text-black transition-colors duration-200 group-hover:bg-white/85">
        {cta}
      </span>
    </Link>
  );
}

/**
 * Hero, measured on the reference at 1440px: 100px top padding, a 14px
 * uppercase eyebrow over a 630px-wide 64px/600 headline (-3.36px tracking),
 * a 20px grey line, then two 588x360 cards (#191919, 20px radius, 24px apart)
 * each with a 90px visual, a 262px text block and a 172x48 white pill. The
 * reference's card visuals are small pictures; here they are tiny real clips.
 */
export function EditorHero() {
  return (
    <header className="pt-14 pb-14 min-[768px]:pt-[100px] min-[768px]:pb-20">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-12 px-6">
        <div className="flex w-full max-w-[630px] flex-col items-center gap-3 text-center">
          <div className="flex flex-col items-center gap-2">
            <p className="animate-fade-up m-0 text-sm leading-[18px] font-medium tracking-[0.02em] text-white uppercase motion-reduce:animate-none">The AI video editor agent</p>
            <h1
              className="animate-fade-up m-0 text-[clamp(38px,9vw,64px)] leading-[1.08] font-semibold tracking-[-0.0525em] text-white motion-reduce:animate-none"
              style={{ animationDelay: "80ms" }}
            >
              The AI video editor for everyone
            </h1>
          </div>
          <p className="animate-fade-up m-0 max-w-[620px] text-base leading-6 text-white/50 motion-reduce:animate-none min-[768px]:text-xl min-[768px]:leading-[30px]" style={{ animationDelay: "160ms" }}>
            Two ways to create. Start from a long video, or from raw footage.
          </p>
        </div>
        <div className="animate-fade-up grid w-full grid-cols-1 gap-6 motion-reduce:animate-none min-[768px]:grid-cols-2" style={{ animationDelay: "240ms" }}>
          <Card
            eyebrow="LONG VIDEO TO SHORT CLIPS"
            title="Clip, reframe, edit, and publish in one flow"
            cta="Clip & edit"
            href="/#ai-editor"
            visual={
              <>
                <div className="flex gap-1.5">
                  <Eclip n="ed-pod" className="h-[90px] w-[84px] rounded-lg" />
                  <Eclip n="ed-interview" className="h-[90px] w-[84px] rounded-lg max-[479px]:hidden" />
                </div>
                {arrow}
                <Eclip n="ap-portrait" className="h-[90px] w-[51px] rounded-lg" />
              </>
            }
          />
          <Card
            eyebrow="RAW FOOTAGE TO FINISHED VIDEO"
            title="Edit like a pro just by chatting"
            cta="Try AI Producer"
            href="/features/ai-producer"
            visual={
              <>
                <span className="grid size-[90px] flex-none place-items-center rounded-xl bg-white/10 text-white">
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 16V5m0 0-4 4m4-4 4 4M5 19h14" />
                  </svg>
                </span>
                {arrow}
                <Eclip n="ap-talk" className="h-[90px] w-[51px] rounded-lg" videoClassName="object-[45%_50%]" />
              </>
            }
          />
        </div>
      </div>
    </header>
  );
}
