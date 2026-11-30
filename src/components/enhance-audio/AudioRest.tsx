"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { Reveal } from "@/components/ui/Reveal";

export type Faq = { q: string; a: string[] };

/**
 * "Got questions?": five rows 800px wide with no dividers, a 24px/600 question
 * and a chevron that turns when the row opens; the answer grows from a zero
 * height grid row. Several rows can be open at once, as on the reference.
 */
export function AudioFaq({ faqs }: { faqs: Faq[] }) {
  const id = useId();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const flip = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <section aria-labelledby={`${id}-t`} className="py-10 min-[768px]:pt-[60px] min-[768px]:pb-[113px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 px-6 min-[768px]:gap-12">
        <h2 id={`${id}-t`} className="m-0 text-center text-[24px] leading-[28.8px] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:text-5xl min-[768px]:leading-[51.84px]">Got questions?</h2>
        <ul className="m-0 flex w-full max-w-[800px] list-none flex-col p-0">
          {faqs.map((f, i) => {
            const on = open.has(i);
            return (
              <li key={f.q}>
                <h3 className="m-0">
                  <button type="button" id={`${id}-q${i}`} aria-expanded={on} aria-controls={`${id}-a${i}`} onClick={() => flip(i)} className="flex w-full cursor-pointer items-center justify-between gap-6 py-[26px] text-left text-lg leading-6 font-semibold text-white min-[768px]:text-2xl min-[768px]:leading-8">
                    {f.q}
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none transition-transform duration-300 ${on ? "rotate-180" : ""}`}><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                </h3>
                <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-3 pb-6 text-base leading-6 text-white/55">{f.a.map((p) => <p key={p} className="m-0">{p}</p>)}</div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Final call to action: a 1324x598 rounded panel over a dimmed, blurred looping clip. */
export function AudioCta() {
  return (
    <section aria-labelledby="ea-cta" className="py-10 min-[768px]:py-[52px]">
      <div className="mx-auto w-full max-w-[1425px] px-6 min-[1425px]:px-[50px]">
        <Reveal>
          <div className="relative grid min-h-[360px] place-items-center overflow-hidden rounded-[24px] bg-[#111] px-6 py-[100px] max-[767px]:py-16 min-[768px]:min-h-[598px]">
            <div aria-hidden="true" className="absolute inset-0 scale-110 opacity-50 blur-[26px]">
              <ClipVideo name="cta-bg" srcUrl="/enhance-audio/videos/cta-bg.mp4" posterUrl="/enhance-audio/posters/cta-bg.jpg" className="size-full" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgb(0_0_0/0.15),rgb(0_0_0/0.65))]" />
            <div className="relative flex max-w-[748px] flex-col items-center gap-6 text-center">
              <h2 id="ea-cta" className="m-0 text-[32px] leading-[1.1] font-semibold tracking-[-0.05em] text-white min-[768px]:text-[64px] min-[768px]:leading-[69.12px] min-[768px]:tracking-[-3.36px]">No more manual audio fixes or extra equipment</h2>
              <p className="m-0 max-w-[632px] text-base leading-6 text-white/55 min-[768px]:text-xl min-[768px]:leading-[30px]">Enhance your audio by removing background noise, filler words, pauses, and bad takes in one click.</p>
              <div className="flex flex-col items-center gap-3">
                <Link href="/#get-started" className="grid h-14 place-items-center rounded-full bg-white px-8 text-base leading-6 font-medium text-black transition-colors hover:bg-white/85">Enhance audio now</Link>
                <p className="m-0 text-sm leading-[22px] text-white/45">No credit card required</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
