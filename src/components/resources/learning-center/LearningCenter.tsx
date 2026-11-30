"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { DOCS, LEARN_CATEGORIES, type Doc } from "@/data/help-docs";

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const GROWTH = [
  { title: "7 ways clips can raise your watch time", by: "Sample creator · Maya R.", poster: "podcast", slug: "how-creators-could-earn-more-views-from-clipping" },
  { title: "If I started a shorts channel this year, I'd do this", by: "Sample creator · Dan K.", poster: "wall-vlog", slug: "from-zero-to-a-first-clip-in-ten-minutes" },
  { title: "Make a podcast intro in minutes", by: "Sample creator · Dan K.", poster: "studio-vlog", slug: "a-podcast-intro-in-minutes" },
  { title: "Make a short every day for 30 days", by: "Sample creator · Maya R.", poster: "ap-talk", slug: "from-zero-to-a-first-clip-in-ten-minutes" },
];

/** A small drawing of the interface for a tutorial: a window with an icon tile and a few chips. */
function LearnArt({ doc }: { doc: Doc }) {
  const chips = doc.art?.chips ?? [];
  return (
    <div className="relative grid aspect-[261/180] w-full place-items-center overflow-hidden rounded-xl bg-[linear-gradient(145deg,#232325,#151517)] transition-colors duration-300 group-hover:bg-[linear-gradient(145deg,#2c2c2f,#1a1a1c)]">
      <div className="flex w-[78%] flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-3 shadow-[0_8px_24px_rgb(0_0_0/0.35)] transition-transform duration-300 group-hover:-translate-y-0.5">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg bg-white/10 text-sm font-semibold text-[#c8f560]">{doc.art?.icon ?? "▶"}</span>
        <div className="flex flex-wrap justify-center gap-1.5">
          {chips.map((c, i) => <span key={c} className={`rounded-md px-2 py-1 text-[10px] leading-none font-medium ${i === 0 ? "bg-white/15 text-white" : "bg-white/[0.07] text-white/60"}`}>{c}</span>)}
          {!chips.length && <span className="h-2 w-16 rounded-full bg-white/15" />}
        </div>
        <span aria-hidden="true" className="mt-1 flex w-full gap-1.5"><i className="h-1.5 flex-1 rounded-full bg-white/15" /><i className="h-1.5 w-8 rounded-full bg-[#c8f560]/70" /></span>
      </div>
    </div>
  );
}

export function LearningCenter() {
  const id = useId();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(slugify(LEARN_CATEGORIES[0]));
  const s = q.trim().toLowerCase();
  const groups = useMemo(
    () => LEARN_CATEGORIES.map((c) => ({ c, items: DOCS.filter((d) => d.learn === c && (!s || d.title.toLowerCase().includes(s) || d.summary.toLowerCase().includes(s))) })),
    [s],
  );
  const growth = GROWTH.filter((g) => !s || g.title.toLowerCase().includes(s));
  const ids = [...LEARN_CATEGORIES.map(slugify), "growth-videos"];

  useEffect(() => {
    const els = ids.map((i) => document.getElementById(i)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setActive(vis.target.id);
    }, { rootMargin: "-90px 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s]);

  const nav = [...LEARN_CATEGORIES.map((c) => ({ id: slugify(c), label: c })), { id: "growth-videos", label: "Growth videos" }];
  const none = groups.every((g) => !g.items.length) && !growth.length;
  return (
    <div className="mx-auto flex w-full max-w-[1425px] gap-0 px-4 pb-20 min-[1100px]:px-3">
      <aside className="sticky top-[88px] hidden h-[calc(100vh-88px)] w-[222px] flex-none flex-col justify-between pb-6 pl-0 min-[1100px]:flex">
        <nav aria-label="Learning center categories" className="flex flex-col gap-1.5 pt-10">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} className={`rounded-lg px-3.5 py-2 text-sm leading-5 transition-colors ${active === n.id ? "bg-white/10 font-medium text-white" : "text-white/55 hover:bg-white/5 hover:text-white"}`}>{n.label}</a>
          ))}
        </nav>
        <div className="rounded-xl bg-[#1b1b1d] p-3.5">
          <p className="m-0 text-sm leading-5 font-semibold text-white">Need hands-on help?</p>
          <p className="m-0 mt-1 text-xs leading-4 text-[#c8f560]">Webinars are planned, not scheduled yet.</p>
          <Link href="/resources/help/docs/getting-started" className="mt-3 grid h-9 place-items-center rounded-lg bg-white text-sm font-medium text-black hover:bg-white/85">Open the help center</Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1 min-[1100px]:pl-[63px]">
        <div className="mx-auto w-full max-w-[1102px] pt-10">
          <div className="mb-12 flex flex-col gap-4 min-[768px]:flex-row min-[768px]:items-end min-[768px]:justify-between">
            <div>
              <h1 className="m-0 text-[32px] leading-[38px] font-semibold tracking-[-0.03em] text-white">Learning center</h1>
              <p className="m-0 mt-2 text-base leading-6 text-white/50">Tutorials and tips to help you create social-ready videos in minutes.</p>
            </div>
            <label htmlFor={`${id}-s`} className="relative block w-full min-[768px]:w-[300px]">
              <span className="sr-only">Search tutorials</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="absolute top-1/2 left-3 -translate-y-1/2 text-white/50"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.500-3.500" /></svg>
              <input id={`${id}-s`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tutorials" className="h-10 w-full rounded-lg border border-white/10 bg-[#141416] pr-3 pl-9 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/30" />
            </label>
          </div>
          <nav aria-label="Categories" className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-1 min-[1100px]:hidden">
            {nav.map((n) => <a key={n.id} href={`#${n.id}`} className={`flex-none rounded-full px-4 py-2 text-sm whitespace-nowrap ${active === n.id ? "bg-white text-black" : "bg-white/10 text-white/80"}`}>{n.label}</a>)}
          </nav>
          <p role="status" className="sr-only">{none ? "No tutorials match" : "Tutorials shown"}</p>
          {none && <p className="m-0 mt-16 text-center text-base text-white/50">No tutorials match “{q.trim()}”.</p>}
          {groups.map(({ c, items }) => items.length > 0 && (
            <section key={c} id={slugify(c)} aria-labelledby={`${slugify(c)}-h`} className="scroll-mt-[96px] pt-3">
              <h2 id={`${slugify(c)}-h`} className="m-0 mb-6 text-[26px] leading-[32px] font-semibold tracking-[-0.02em] text-white min-[768px]:text-[32px] min-[768px]:leading-[38.4px]">{c}</h2>
              <ul className="m-0 grid list-none grid-cols-2 gap-x-5 gap-y-8 p-0 min-[768px]:grid-cols-3 min-[1100px]:grid-cols-4">
                {items.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/resources/help/docs/${d.slug}`} className="group flex flex-col gap-3 outline-offset-4">
                      <LearnArt doc={d} />
                      <h3 className="m-0 text-base leading-[22px] font-semibold text-white group-hover:underline group-hover:underline-offset-4 min-[768px]:text-[18px]">{d.title}</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {growth.length > 0 && (
            <section id="growth-videos" aria-labelledby="growth-h" className="scroll-mt-[96px] pt-3">
              <h2 id="growth-h" className="m-0 mb-6 text-[26px] leading-[32px] font-semibold tracking-[-0.02em] text-white min-[768px]:text-[32px] min-[768px]:leading-[38.4px]">Growth videos</h2>
              <ul className="m-0 grid list-none grid-cols-2 gap-x-5 gap-y-8 p-0 min-[768px]:grid-cols-3 min-[1100px]:grid-cols-4">
                {growth.map((g) => (
                  <li key={g.title}>
                    <Link href={`/resources/blog/${g.slug}`} className="group flex flex-col gap-3 outline-offset-4">
                      <span className="relative block aspect-[261/180] overflow-hidden rounded-xl bg-[#18181b]">
                        <img src={`/resources/learning-center/posters/${g.poster}.jpg`} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/25"><span className="grid size-10 place-items-center rounded-full bg-black/60 text-sm text-white">▶</span></span>
                      </span>
                      <span>
                        <h3 className="m-0 text-base leading-[22px] font-semibold text-white group-hover:underline group-hover:underline-offset-4">{g.title}</h3>
                        <span className="mt-1 block text-sm leading-5 text-white/45">{g.by}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="m-0 mt-4 text-xs leading-4 text-white/35">Sample titles and creators for illustration; the cards open related blog posts.</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
