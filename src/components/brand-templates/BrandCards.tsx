"use client";

import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { Reveal } from "@/components/ui/Reveal";
import { BrandClip, LogoBadge, bv } from "./Brand";

/** Card art: a 16:10 dark picture area holding a branded clip or a collage. */
const art = "relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#1a1a1d]";

function EditorArt() {
  return (
    <div className={art}>
      <BrandClip n="ap-portrait" text="looks professional without design skills" look="yellow" size={4.6} perLine={3} where="bottom-[14%]" className="size-full">
        <LogoBadge className="absolute top-2 left-2 size-6" />
      </BrandClip>
    </div>
  );
}

function SmartArt() {
  return (
    <div className={`${art} p-3`}>
      <div className="flex size-full flex-col gap-2">
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg">
          <ClipVideo {...bv("ap-talk")} className="size-full" />
        </div>
        <div aria-hidden="true" className="flex h-9 flex-none items-center gap-1 rounded-md bg-white/[0.06] px-1.5">
          {["#ff9a3d", "#6a2cff", "#35c9b6", "#ff4f9a", "#ffe14a"].map((c, i) => (
            <span key={c} className="h-5 rounded-[3px]" style={{ background: c, width: `${[22, 14, 26, 16, 18][i]}%`, opacity: 0.85 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CollageArt() {
  const cells: { n: string; r: string; frame: string }[] = [
    { n: "podcast", r: "col-span-2", frame: "#6a2cff" },
    { n: "wall-pod2", r: "", frame: "#ff4f9a" },
    { n: "studio-vlog", r: "", frame: "#35c9b6" },
  ];
  return (
    <div className={`${art} grid grid-cols-2 gap-1.5 p-1.5`}>
      {cells.map((c) => (
        <div key={c.n} className={`relative overflow-hidden rounded-lg p-[3px] ${c.r}`} style={{ background: c.frame }}>
          <div className="relative size-full overflow-hidden rounded-md">
            <ClipVideo {...bv(c.n)} className="size-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SyncArt() {
  return (
    <div className={`${art} flex items-center justify-center gap-3 p-3`}>
      <div className="relative h-full flex-1 overflow-hidden rounded-lg">
        <ClipVideo {...bv("laughing")} className="size-full" />
      </div>
      <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-white text-black">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:animate-[spin_6s_linear_infinite]">
          <path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5" />
        </svg>
      </span>
      <div className="relative h-full flex-1 overflow-hidden rounded-lg">
        <ClipVideo {...bv("wall-teacher")} className="size-full" />
      </div>
    </div>
  );
}

const cards: { title: string; text: string; art: React.ReactNode }[] = [
  { title: "Look professional without design skills", text: "Add your logo, fonts and colors once and every clip comes out looking designed, without opening a design tool.", art: <EditorArt /> },
  { title: "Smart templates that match your content", text: "Templates adapt to the layout of each clip, so captions, logos and overlays sit where they belong.", art: <SmartArt /> },
  { title: "Publish faster with platform-ready templates", text: "Start from 9:16, 16:9 or 1:1 layouts made for each platform and skip the resizing and restyling.", art: <CollageArt /> },
  { title: "No complex software or editing experience needed", text: "Pick a template and it is applied across your clips, with nothing to learn and no timeline to manage.", art: <SyncArt /> },
];

export function TemplateCards() {
  return (
    <section aria-labelledby="bt-cards" className="pt-[130px] pb-[80px] max-[767px]:py-16">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-[98px] px-6 max-[767px]:gap-10">
        <h2 id="bt-cards" className="m-0 max-w-[660px] text-center text-[28px] leading-[1.15] font-semibold tracking-[-0.04em] text-white min-[768px]:text-[42px] min-[768px]:leading-[46.2px]">
          Create stunning videos fast with easy-to-use video editing templates
        </h2>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-6 p-0 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {cards.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 80}>
                <article className="flex h-full flex-col gap-5 rounded-[20px] border border-white/10 bg-[#111113] p-5">
                  {c.art}
                  <div className="flex flex-col gap-2">
                    <h3 className="m-0 text-xl leading-7 font-bold text-white">{c.title}</h3>
                    <p className="m-0 text-base leading-6 text-white/50">{c.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
