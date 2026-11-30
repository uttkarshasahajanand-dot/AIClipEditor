import { BrollInput } from "./BrollInput";
import { Clip } from "./Clip";

const bars = [8, 14, 9, 18, 12, 6, 16, 10, 20, 7, 13, 17, 9, 11, 19, 8, 15, 10, 6, 14, 18, 9, 12, 16, 7, 13, 10, 17, 8, 14];

/** The pill under a track clip: a row of audio bars. */
function Wave() {
  return (
    <div aria-hidden="true" className="mt-2.5 flex h-6 items-center justify-center gap-[3px] overflow-hidden rounded-lg bg-white/[0.07] px-3">
      {bars.map((h, i) => (
        <span key={i} className="w-[2px] flex-none rounded-full bg-white/35" style={{ height: h }} />
      ))}
    </div>
  );
}

/** A landscape clip on the main track, cropped to a strip as on the reference. */
function Track({ n, grow, className = "" }: { n: string; grow: number; className?: string }) {
  return (
    <div className={`min-w-0 self-center ${className}`} style={{ flexGrow: grow, flexBasis: 0 }}>
      <Clip n={n} className="h-[112px] w-full rounded-xl max-[1100px]:h-[88px] max-[639px]:h-[70px]" />
      <Wave />
    </div>
  );
}

/** A tall 9:16 card for the B-Roll that gets added, with its label pill. */
function Card({ n, label, grow }: { n: string; label: string; grow: number }) {
  return (
    <div className="relative min-w-0" style={{ flexGrow: grow, flexBasis: 0 }}>
      <Clip n={n} className="aspect-[157/274] w-full rounded-xl shadow-[0_12px_40px_rgb(0_0_0/0.45)]" />
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1.5 text-[11px] leading-none font-semibold whitespace-nowrap text-white backdrop-blur-md min-[640px]:text-xs">
        {label}
      </span>
    </div>
  );
}

/**
 * Hero, measured on the reference at 1440px: a 98px top padding, an 864px-wide
 * 60px/500 headline with -4.2px tracking over a 20px grey line, the input pill
 * 48px below it, then a 1174x272 visual. The reference's visual is a picture;
 * here it is built from real clips: three podcast strips on the main track
 * with a tall AI B-Roll card and a tall stock B-Roll card between them.
 */
export function BrollHero() {
  return (
    <header className="pt-12 pb-[42px] min-[768px]:pt-[98px] min-[768px]:pb-[81px]">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-12 px-6">
        <div className="flex w-full max-w-[864px] flex-col items-center gap-2 text-center">
          <p className="animate-fade-up m-0 mb-3 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm leading-[17px] font-medium text-white/80 motion-reduce:animate-none">
            AI B-Roll Generator
          </p>
          <h1
            className="animate-fade-up m-0 text-[clamp(34px,8vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-[#fafafa] motion-reduce:animate-none"
            style={{ animationDelay: "80ms" }}
          >
            The easiest way to generate professional B-Roll
          </h1>
          <p
            className="animate-fade-up m-0 text-base leading-6 font-medium text-white/50 motion-reduce:animate-none min-[768px]:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Add cinematic, contextually relevant B-Roll to your videos automatically.
          </p>
        </div>

        <div className="animate-fade-up w-full motion-reduce:animate-none" style={{ animationDelay: "240ms" }}>
          <BrollInput />
        </div>

        <div className="animate-fade-up flex w-full max-w-[1174px] items-center justify-between gap-3 min-[1100px]:gap-[17px] motion-reduce:animate-none" style={{ animationDelay: "320ms" }}>
          <Track n="hero-podcast-1" grow={304} className="max-[767px]:hidden" />
          <Card n="hero-ai-robot" label="Get AI B-Roll" grow={157} />
          <Track n="hero-podcast-2" grow={198} />
          <Card n="hero-stock-water" label="Get stock B-Roll" grow={155} />
          <Track n="hero-podcast-3" grow={293} className="max-[767px]:hidden" />
        </div>
      </div>
    </header>
  );
}
