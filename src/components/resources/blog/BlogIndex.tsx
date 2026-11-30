"use client";

/* eslint-disable @next/next/no-img-element -- post pictures are plain files in /public */

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Reveal, Section } from "@/components/products/kit";
import { Icon } from "@/components/studio/ui";
import { POSTS, postText, type Post } from "@/data/blog";
import { START_HERE, TOPICS, imageOf, topicOf, type Topic } from "@/data/blog-topics";

const SORTED = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
const date = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const HERO_TERMS = ["captions", "webinar", "schedule", "reframe", "podcast"];

function Meta({ p }: { p: Post }) {
  return <p className="m-0 font-mono text-[11px] text-lp-muted">{date(p.date)} / {p.minutes} min read</p>;
}

export function Card({ p, i }: { p: Post; i: number }) {
  return (
    <Reveal delay={(i % 3) * 70} className="h-full">
      <Link href={`/resources/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-lp-card ring-1 ring-lp-line outline-none transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:bg-lp-card2 hover:ring-lp-ink/25 focus-visible:ring-2 focus-visible:ring-lp-blue2 motion-reduce:hover:translate-y-0">
        <div className="relative aspect-[16/10] overflow-hidden bg-black">
          <img src={imageOf(p.slug)} alt="" loading="lazy" decoding="async" className="size-full object-cover opacity-90 transition-[transform,opacity] duration-700 group-hover:scale-[1.05] group-hover:opacity-100 motion-reduce:transition-none" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10.5px] text-lp-text2 backdrop-blur-sm">{topicOf(p.slug)}</span>
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <Meta p={p} />
          <h3 className="m-0 mt-2 text-[19px] leading-snug font-semibold tracking-tight">{p.title}</h3>
          <p className="m-0 mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-lp-muted">{p.excerpt}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-lp-sky transition-[gap] duration-200 group-hover:gap-2.5">Read more<span aria-hidden="true">&rarr;</span></span>
        </div>
      </Link>
    </Reveal>
  );
}

/** Search, topic filters, a featured post and the grid. Everything filters live as you type or pick a topic. */
export function BlogIndex() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<"All" | Topic>("All");
  const box = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "/" && t && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) { e.preventDefault(); box.current?.focus(); }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  const needle = q.trim().toLowerCase();
  const results = useMemo(() => SORTED.filter((p) => (topic === "All" || topicOf(p.slug) === topic) && (!needle || `${postText(p)} ${topicOf(p.slug).toLowerCase()}`.includes(needle))), [needle, topic]);
  const counts = useMemo(() => Object.fromEntries(TOPICS.map((t) => [t, SORTED.filter((p) => topicOf(p.slug) === t).length])), []);
  const browsing = !needle && topic === "All";
  const featured = POSTS.find((p) => p.featured) ?? SORTED[0];
  const grid = browsing ? results.filter((p) => p.slug !== featured.slug) : results;
  const picks = START_HERE.map((s) => POSTS.find((p) => p.slug === s)).filter((p): p is Post => !!p);
  const reset = () => { setQ(""); setTopic("All"); };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-12 md:pt-24 md:pb-16">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[50rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />The ClipForge blog</p>
            <h1 className="m-0 font-lp text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">Notes on turning long video <span className="text-lp-sky">into short clips.</span></h1>
            <p className="mx-auto m-0 mt-6 max-w-[36rem] text-[18px] leading-relaxed text-lp-text2">Guides on clipping, captions, editing and publishing, plus updates from the preview.</p>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative mx-auto mt-9 max-w-[34rem]">
              <label htmlFor="blog-q" className="sr-only">Search articles</label>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-lp-muted"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input ref={box} id="blog-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" autoComplete="off" className="h-14 w-full rounded-full bg-lp-card pr-24 pl-13 text-[16px] text-lp-ink outline-none ring-1 ring-lp-line transition-shadow placeholder:text-lp-muted focus:ring-2 focus:ring-lp-blue2 [&::-webkit-search-cancel-button]:hidden" />
              {q ? <button type="button" onClick={() => { setQ(""); box.current?.focus(); }} aria-label="Clear search" className="absolute top-1/2 right-3 h-9 -translate-y-1/2 cursor-pointer rounded-full px-3.5 text-[13px] text-lp-text2 outline-none ring-1 ring-lp-line hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Clear</button> : <kbd aria-hidden="true" className="absolute top-1/2 right-5 -translate-y-1/2 rounded-md px-2 py-0.5 font-mono text-[11px] text-lp-muted ring-1 ring-lp-line">/</kbd>}
            </form>
            <p className="m-0 mt-4 text-[13px] text-lp-muted">Try <span className="sr-only">searching for </span>{HERO_TERMS.map((t, i) => <span key={t}><button type="button" onClick={() => setQ(t)} className="cursor-pointer text-lp-text2 underline decoration-lp-ink/25 underline-offset-4 outline-none hover:text-lp-ink focus-visible:ring-2 focus-visible:ring-lp-blue2">{t}</button>{i < HERO_TERMS.length - 1 ? ", " : ""}</span>)}</p>
          </div>
        </div>
      </section>

      <Section id="articles" tone="alt">
        <div role="group" aria-label="Filter by topic" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 [&::-webkit-scrollbar]:hidden min-[1024px]:mx-0 min-[1024px]:flex-wrap min-[1024px]:px-0">
          {(["All", ...TOPICS] as const).map((t) => {
            const on = topic === t;
            return <button key={t} type="button" aria-pressed={on} onClick={() => setTopic(t)} className={`inline-flex h-11 flex-none cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-medium whitespace-nowrap outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{t}<span className={`font-mono text-[11px] ${on ? "text-lp-bg/65" : "text-lp-muted"}`}>{t === "All" ? SORTED.length : counts[t]}</span></button>;
          })}
        </div>

        {browsing && (
          <Reveal>
            <Link href={`/resources/blog/${featured.slug}`} className="group mb-10 grid overflow-hidden rounded-3xl bg-lp-card ring-1 ring-lp-line outline-none transition-colors duration-300 hover:bg-lp-card2 focus-visible:ring-2 focus-visible:ring-lp-blue2 min-[900px]:grid-cols-[1.35fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden bg-black min-[900px]:aspect-auto min-[900px]:min-h-[420px]">
                <img src={imageOf(featured.slug)} alt="" decoding="async" className="absolute inset-0 size-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-[1.04] motion-reduce:transition-none" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent min-[900px]:bg-gradient-to-r min-[900px]:from-transparent min-[900px]:to-lp-card/70" />
                <span className="absolute top-4 left-4 rounded-full bg-lp-blue px-3 py-1 font-mono text-[11px] font-semibold text-lp-bg">Featured</span>
              </div>
              <div className="flex flex-col justify-center p-6 md:p-10">
                <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-sky uppercase">{topicOf(featured.slug)}</p>
                <h2 className="m-0 mt-3 font-lp text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.08] font-semibold tracking-[-0.03em]">{featured.title}</h2>
                <p className="m-0 mt-4 text-[16px] leading-relaxed text-lp-muted">{featured.excerpt}</p>
                <div className="mt-5"><Meta p={featured} /></div>
                <span className="mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg transition-[gap,background-color] duration-200 group-hover:gap-3 group-hover:bg-lp-blue2">Read article<span aria-hidden="true">&rarr;</span></span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="m-0 text-[22px] font-semibold tracking-tight">{browsing ? "Latest articles" : topic !== "All" && !needle ? topic : "Results"}</h2>
          <p aria-live="polite" className="m-0 font-mono text-[12px] text-lp-muted">{results.length} {results.length === 1 ? "article" : "articles"}{needle ? ` for "${q.trim()}"` : ""}</p>
        </div>

        {grid.length > 0 ? (
          <div className="grid gap-4 min-[640px]:grid-cols-2 min-[1024px]:grid-cols-3">{grid.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
        ) : (
          <div className="rounded-2xl bg-lp-card px-6 py-16 text-center ring-1 ring-lp-line">
            <p className="m-0 text-[18px] font-semibold">No articles match that.</p>
            <p className="m-0 mt-2 text-[14.5px] text-lp-muted">Try a shorter word, or clear the search and topic.</p>
            <button type="button" onClick={reset} className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-[14px] font-medium text-lp-ink outline-none ring-1 ring-lp-ink/25 transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2">Show every article</button>
          </div>
        )}
        <p className="m-0 mt-8 font-mono text-[11.5px] text-lp-muted">Authors on these posts are sample names, and case studies use invented numbers. Each one says so.</p>
      </Section>

      <Section>
        <div className="mb-8 max-w-[40rem] md:mb-12"><p className="m-0 mb-4 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">Start here</p><h2 className="m-0 font-lp text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.03em]">Four reads to begin with</h2><p className="m-0 mt-3 text-[16px] leading-relaxed text-lp-muted">Our picks for someone new to clipping. This is an editor&apos;s list, not a popularity ranking.</p></div>
        <ol className="m-0 grid list-none gap-3 p-0 min-[800px]:grid-cols-2">
          {picks.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 70} className="h-full">
                <Link href={`/resources/blog/${p.slug}`} className="group flex h-full items-center gap-5 rounded-2xl bg-lp-card p-4 ring-1 ring-lp-line outline-none transition-[background-color,box-shadow] duration-300 hover:bg-lp-card2 hover:ring-lp-ink/25 focus-visible:ring-2 focus-visible:ring-lp-blue2 md:p-5">
                  <span aria-hidden="true" className="w-12 flex-none text-center font-lp text-[44px] leading-none font-semibold tracking-[-0.05em] text-lp-ink/25 transition-colors duration-300 group-hover:text-lp-sky">{i + 1}</span>
                  <span className="relative block aspect-square w-20 flex-none overflow-hidden rounded-xl bg-black"><img src={imageOf(p.slug)} alt="" loading="lazy" decoding="async" className="size-full object-cover" /></span>
                  <span className="min-w-0"><span className="block font-mono text-[10.5px] tracking-[0.12em] text-lp-sky uppercase">{topicOf(p.slug)}</span><span className="mt-1 block text-[16px] leading-snug font-semibold">{p.title}</span><span className="mt-1 block font-mono text-[11px] text-lp-muted">{p.minutes} min read</span></span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

/** A newsletter signup that works in the browser only: it checks the address and says plainly that nothing is sent. */
export function Newsletter({ eyebrow = "Newsletter", title = <>Short-form video tips, <span className="text-lp-sky">in your inbox.</span></>, text = "One practical note about clipping, captions or scheduling, and the occasional product update. No spam." }: { eyebrow?: string; title?: ReactNode; text?: string } = {}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "bad" | "done">("idle");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? "done" : "bad");
  };
  return (
    <Section tone="alt">
      <div className="relative overflow-hidden rounded-3xl bg-lp-card px-6 py-12 ring-1 ring-lp-line md:px-14 md:py-16">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(214_195_160/0.10),transparent)]" />
        <div className="relative grid items-center gap-8 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-14">
          <div>
            <p className="m-0 mb-4 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{eyebrow}</p>
            <h2 className="m-0 font-lp text-[clamp(1.9rem,3.6vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.03em]">{title}</h2>
            <p className="m-0 mt-4 max-w-[30rem] text-[16px] leading-relaxed text-lp-muted">{text}</p>
          </div>
          <div>
            {state === "done" ? (
              <div role="status" className="hm-rise rounded-2xl bg-lp-bg p-6 ring-1 ring-lp-line" style={{ animationDuration: "0.4s" }}>
                <span className="grid size-10 place-items-center rounded-full bg-lp-blue text-lp-bg"><Icon name="check" className="size-5" /></span>
                <p className="m-0 mt-4 text-[17px] font-semibold">Thanks, that looks right.</p>
                <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-lp-muted">This is a front-end demo, so your address was not sent or saved anywhere. When the newsletter is real, this is where you would join it.</p>
                <button type="button" onClick={() => { setEmail(""); setState("idle"); }} className="mt-4 cursor-pointer text-[13.5px] text-lp-sky underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2">Use a different address</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <label htmlFor="nl-email" className="mb-2 block text-[13px] text-lp-text2">Email address</label>
                <div className="flex flex-col gap-3 min-[520px]:flex-row">
                  <input id="nl-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (state === "bad") setState("idle"); }} placeholder="you@example.com" autoComplete="email" aria-invalid={state === "bad"} aria-describedby="nl-note" className="h-13 min-w-0 flex-1 rounded-full bg-lp-bg px-5 text-[15px] text-lp-ink outline-none ring-1 ring-lp-line placeholder:text-lp-muted focus:ring-2 focus:ring-lp-blue2 aria-[invalid=true]:ring-lp-sky" />
                  <button type="submit" className="inline-flex h-13 cursor-pointer items-center justify-center rounded-full bg-lp-blue px-7 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card">Subscribe</button>
                </div>
                <p id="nl-note" role={state === "bad" ? "alert" : undefined} className={`m-0 mt-3 text-[12.5px] leading-snug ${state === "bad" ? "text-lp-sky" : "text-lp-muted"}`}>{state === "bad" ? "That does not look like an email address. Check it and try again." : "Demo only: nothing is sent or stored."}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
