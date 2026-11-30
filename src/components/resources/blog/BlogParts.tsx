"use client";

import { Reveal } from "@/components/products/kit";
import { POSTS, fmtPostDate, type Author } from "@/data/blog";
import { Card } from "./BlogIndex";

/** A neutral initial in a circle. Authors on this blog are invented samples, so there are no photos. */
export function AuthorRow({ a, size = 36 }: { a: Author; size?: number }) {
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden="true" className="grid flex-none place-items-center rounded-full bg-lp-card2 font-semibold text-lp-text2 ring-1 ring-lp-line" style={{ width: size, height: size, fontSize: size * 0.4 }}>{a.name.charAt(0)}</span>
      <span className="flex flex-col text-left"><span className="text-[15px] leading-5 font-medium text-lp-ink">{a.name}</span><span className="text-[12.5px] leading-4 text-lp-muted">Sample author</span></span>
    </span>
  );
}

/** Related posts at the foot of an article. */
export function Related({ current }: { current: string }) {
  const list = POSTS.filter((p) => p.slug !== current).slice(0, 3);
  return (
    <section aria-label="Related articles" className="mx-auto w-full max-w-[1320px] px-4 py-16 min-[1024px]:px-8 md:py-24">
      <Reveal><h2 className="m-0 mb-8 font-lp text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.03em]">Keep reading</h2></Reveal>
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">{list.map((p, i) => <li key={p.slug} className="h-full"><Card p={p} i={i} /></li>)}</ul>
    </section>
  );
}

export { fmtPostDate };
