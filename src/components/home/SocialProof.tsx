/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */
import Link from "next/link";
import { poster } from "@/data/home";
import { ArrowIcon, Em, Eyebrow } from "./primitives";

type Sample = { poster: string; tag: string; len: string; pos?: string; line: string };

const ROW_A: Sample[] = [
  { poster: "podcast", tag: "Podcast", len: "0:34", line: "THE ONE QUESTION", pos: "30%" },
  { poster: "scene-vlogger", tag: "Vlog", len: "0:21", line: "DAY ONE OF FILMING" },
  { poster: "wall-webinar", tag: "Webinar", len: "0:48", line: "THREE NUMBERS" },
  { poster: "scene-presenter", tag: "Creator", len: "0:27", line: "STOP SCROLLING" },
  { poster: "ed-interview", tag: "Interview", len: "0:39", line: "HIRING IS HARD", pos: "40%" },
  { poster: "scene-speaker", tag: "Talk", len: "0:52", line: "THEY LAUGHED" },
];
const ROW_B: Sample[] = [
  { poster: "gaming", tag: "Stream", len: "0:18", line: "CLUTCH ROUND" },
  { poster: "wall-teacher", tag: "Lesson", len: "0:44", line: "ONE SIMPLE RULE", pos: "45%" },
  { poster: "clipanything-card", tag: "Sports", len: "0:15", line: "WHAT A SHOT" },
  { poster: "scene-sofa-trio", tag: "Show", len: "0:31", line: "LIVE ON AIR" },
  { poster: "soccer", tag: "Match", len: "0:12", line: "LAST MINUTE" },
  { poster: "scene-lifestyle", tag: "Reaction", len: "0:09", line: "NO WAY" },
];

function Card({ s }: { s: Sample }) {
  return (
    <div className="relative aspect-[9/16] w-[150px] flex-none overflow-hidden rounded-2xl bg-hm-card ring-1 ring-hm-ink/10 min-[640px]:w-[190px]">
      <img src={poster(s.poster)} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" style={{ objectPosition: s.pos ?? "50%" }} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      <span className="absolute top-2.5 left-2.5 rounded-full bg-black/55 px-2 py-1 font-mono text-[10px] leading-none text-hm-ink backdrop-blur-sm">{s.tag}</span>
      <span className="absolute top-2.5 right-2.5 font-mono text-[10px] text-hm-ink/70">{s.len}</span>
      <p className="absolute inset-x-3 bottom-4 m-0 text-center text-[13px] leading-tight font-extrabold tracking-tight text-white min-[640px]:text-[15px]">{s.line}</p>
    </div>
  );
}

function Track({ items, reverse = false }: { items: Sample[]; reverse?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="hm-drift flex w-max gap-3 min-[640px]:gap-4" style={{ animationDirection: reverse ? "reverse" : "normal", animationDuration: reverse ? "85s" : "70s" }}>
        {loop.map((s, i) => (
          <div key={`${s.poster}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
            <Card s={s} />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * A wall of vertical sample clips. These are labeled illustrations on stock
 * footage, not customer work: ClipForge has no customers to quote yet.
 */
export function SocialProof() {
  return (
    <section id="growth" className="scroll-mt-16 overflow-hidden border-t border-hm-ink/10 bg-hm-bg py-20 text-hm-ink md:py-28">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="grid gap-8 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <div className="min-[1024px]:col-span-7">
            <Eyebrow>Made for volume</Eyebrow>
            <h2 className="m-0 text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
              Creators are creating <Em className="text-hm-lime">more with less.</Em>
            </h2>
          </div>
          <div className="min-[1024px]:col-span-5">
            <p className="m-0 text-[16px] leading-relaxed text-hm-ink/60">One long recording becomes a whole week of posts. Below is the kind of thing a single upload can turn into.</p>
            <dl className="m-0 mt-6 grid grid-cols-3 gap-4 border-t border-hm-ink/10 pt-5">
              {[
                ["1", "upload"],
                ["3", "aspect ratios"],
                ["5", "platforms prepared"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-[40px] leading-none text-hm-ink">{n}</dt>
                  <dd className="m-0 mt-1 text-[12.5px] text-hm-ink/50">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-3 min-[640px]:gap-4">
        <Track items={ROW_A} />
        <Track items={ROW_B} reverse />
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-[1360px] flex-col gap-3 px-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between min-[1024px]:px-8">
        <p className="m-0 font-mono text-[11.5px] leading-relaxed text-hm-ink/55">Sample clips on licensed stock footage. These are not customer results or testimonials.</p>
        <Link href="/resources/customer-stories" className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-hm-lime">
          See the sample customer stories
          <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
