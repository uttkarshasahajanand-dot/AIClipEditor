"use client";

/* eslint-disable @next/next/no-img-element -- posters are plain files in /public */

import Link from "next/link";
import { useEffect, useState } from "react";
import { DOCS, findDoc, type Doc } from "@/data/help-docs";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type IntroSection = { title: string; text: string; cards: string[] };
export const INTRO: IntroSection[] = [
  { title: "Getting Started", text: "Before creating your first clips, plan to set up a brand template, connect your social accounts and create a team. None of these are live in the preview: the pages describe how they are meant to work.", cards: ["create-brand-templates", "connect-social-accounts", "create-a-team"] },
  { title: "ClipAnything", text: "ClipAnything is planned as a multimodal clipping model that finds moments in any video using visual, audio and sentiment cues, including videos with little to no dialogue.", cards: ["use-clipanything", "use-prompts-to-clip"] },
  { title: "Submit Your Video", text: "Start a project by importing a long video from a link or a file. The input on the home page simulates this step.", cards: ["upload-your-video", "auto-import-youtube", "copilot-customize-output"] },
  { title: "Create with a brand template", text: "Save your look as a template, then reuse it on every new video.", cards: ["create-brand-templates", "upload-custom-font", "create-brand-vocabulary"] },
  { title: "Customize Your Clips", text: "After uploading, you can give the tool specific instructions to tailor the clips to your needs.", cards: ["upload-logo-and-overlay", "customize-aspect-ratio", "copilot-customize-output", "use-prompts-to-clip"] },
  { title: "Get Your Clips", text: "Once a project finishes you would see all of its clips on a results page. Longer videos would give more clips. Nothing is generated in the preview.", cards: ["download-hd", "bulk-download"] },
  { title: "Edit Your Clips", text: "If you like the clips but want small tweaks, the editor is meant to cover both text-based and timeline-based editing.", cards: ["adjust-layout", "manual-reframe", "captions-only", "add-text-overlay", "add-transitions", "remove-filler-words-and-pauses", "add-broll", "voiceover-only"] },
  { title: "Manage Your Clips", text: "Save and organise your projects, and share them with teammates.", cards: ["share-a-project", "create-a-team"] },
  { title: "Publish Your Projects", text: "After choosing your favorite clips, you could publish them across several platforms.", cards: ["connect-social-accounts", "publish-and-schedule"] },
  { title: "Export to XML", text: "To keep editing elsewhere, export the clips as an XML file and open it in a professional editor.", cards: ["export-to-xml"] },
  { title: "Others", text: "More information is in the sections below.", cards: ["things-you-should-set-up-first", "keyboard-shortcuts"] },
];

const OTHER_HEADINGS = ["Overview", "Steps", "Tip", "Related articles"];

export function headingsFor(d: Doc) {
  return d.slug === "getting-started" ? INTRO.map((s) => s.title) : OTHER_HEADINGS.filter((h) => (h === "Steps" ? !!d.steps : h === "Tip" ? !!d.tip : true));
}

function Toc({ items }: { items: string[] }) {
  const [active, setActive] = useState(slug(items[0] ?? ""));
  useEffect(() => {
    const els = items.map((h) => document.getElementById(slug(h))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (v) setActive(v.target.id);
    }, { rootMargin: "-120px 0px -70% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className="sticky top-[120px] hidden w-[264px] flex-none self-start pr-6 min-[1250px]:block">
      <h2 className="m-0 mb-3 flex items-center gap-2 text-sm leading-6 font-medium text-[var(--hc-fg)]">☰ On this page</h2>
      <ul className="m-0 flex list-none flex-col gap-0.5 border-l border-[var(--hc-border)] p-0">
        {items.map((h) => (
          <li key={h}><a href={`#${slug(h)}`} aria-current={active === slug(h) ? "true" : undefined} className={`-ml-px block border-l py-1.5 pl-4 text-sm leading-5 transition-colors ${active === slug(h) ? "border-[var(--hc-fg)] font-semibold text-[var(--hc-fg)]" : "border-transparent text-[var(--hc-muted)] hover:text-[var(--hc-fg)]"}`}>{h}</a></li>
        ))}
      </ul>
    </nav>
  );
}

function CardLink({ slugName }: { slugName: string }) {
  const d = findDoc(slugName);
  if (!d) return null;
  return (
    <Link href={`/resources/help/docs/${d.slug}`} className="group flex flex-col gap-3 rounded-2xl border border-[var(--hc-border)] bg-[var(--hc-card)] p-4 transition-colors hover:border-[var(--hc-fg)]/40">
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-[var(--hc-hover)] text-sm text-[var(--hc-muted)]">{d.art?.icon ?? "▶"}</span>
      <span className="text-[15px] leading-5 font-semibold text-[var(--hc-fg)]">{d.title}</span>
    </Link>
  );
}

function Feedback() {
  const [v, setV] = useState<"yes" | "no" | null>(null);
  return (
    <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[var(--hc-border)] pt-6 text-sm text-[var(--hc-muted)]">
      {v ? <p role="status" className="m-0">Thanks for the feedback. It is stored in this browser only.</p> : (
        <>
          Was this page helpful?
          <button type="button" onClick={() => setV("yes")} className="h-8 cursor-pointer rounded-lg border border-[var(--hc-border)] px-3 text-[var(--hc-fg)] hover:bg-[var(--hc-hover)]">Yes</button>
          <button type="button" onClick={() => setV("no")} className="h-8 cursor-pointer rounded-lg border border-[var(--hc-border)] px-3 text-[var(--hc-fg)] hover:bg-[var(--hc-hover)]">No</button>
        </>
      )}
    </div>
  );
}

function VideoEmbed() {
  return (
    <figure className="m-0 my-8">
      <div className="relative aspect-video w-full max-w-[560px] overflow-hidden rounded-xl bg-black">
        <img src="/resources/help-center/posters/ap-portrait.jpg" alt="" className="size-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <p className="absolute top-3 left-3 m-0 text-sm font-semibold text-white">ClipForge preview walkthrough</p>
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 grid h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-[#e11d1d] text-xl text-white">▶</span>
        <p className="absolute right-3 bottom-3 left-3 m-0 text-xs text-white/80">No tutorial video exists yet: this is a placeholder still.</p>
      </div>
    </figure>
  );
}

const h2 = "m-0 mt-12 mb-3 scroll-mt-32 text-2xl leading-8 font-semibold tracking-[-0.01em] text-[var(--hc-fg)]";
const p = "m-0 text-base leading-7 text-[var(--hc-muted)]";

export function HelpArticle({ doc }: { doc: Doc }) {
  const intro = doc.slug === "getting-started";
  const items = headingsFor(doc);
  const i = DOCS.findIndex((x) => x.slug === doc.slug);
  const prev = DOCS[i - 1];
  const next = DOCS[i + 1];
  const related = DOCS.filter((x) => x.group === doc.group && x.slug !== doc.slug).slice(0, 3);
  return (
    <div className="flex w-full">
      <article className="mx-auto w-full max-w-[734px] min-w-0 px-5 pt-8 pb-24 min-[1100px]:px-[30px]">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm leading-5 text-[var(--hc-muted)]">
          <Link href="/resources/help/docs/getting-started" className="hover:text-[var(--hc-fg)]">Help Center</Link>›<span>{doc.group}</span>›<span className="text-[var(--hc-fg)]" aria-current="page">{doc.title}</span>
        </nav>
        <p className="m-0 text-sm leading-5 font-semibold text-[var(--hc-fg)]">{doc.group}</p>
        <h1 className="m-0 mt-2 text-[28px] leading-9 font-semibold tracking-[-0.02em] text-[var(--hc-fg)] min-[768px]:text-4xl min-[768px]:leading-10">{doc.title}</h1>
        {intro ? (
          <>
            <p className={`${p} mt-6`}>ClipForge is a preview of a video clipping tool that would turn long videos into shorts and publish them on social platforms in one step. This documentation describes the plan; nothing here is a shipped product.</p>
            <VideoEmbed />
            {INTRO.map((s) => (
              <section key={s.title}>
                <h2 id={slug(s.title)} className={h2}>{s.title}</h2>
                <p className={p}>{s.text}</p>
                <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-3 p-0 min-[560px]:grid-cols-2 min-[900px]:grid-cols-3">
                  {s.cards.map((c) => <li key={c}><CardLink slugName={c} /></li>)}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <>
            <section><h2 id="overview" className={h2}>Overview</h2><p className={p}>{doc.summary}</p>{doc.link && <p className="m-0 mt-4"><Link href={doc.link.href} className="text-base font-medium text-[var(--hc-fg)] underline underline-offset-4">{doc.link.label} ↗</Link></p>}</section>
            {doc.steps && (
              <section><h2 id="steps" className={h2}>Steps</h2>
                <ol className="m-0 flex list-none flex-col gap-3 p-0">{doc.steps.map((s, n) => <li key={s} className="flex gap-3 text-base leading-7 text-[var(--hc-muted)]"><span aria-hidden="true" className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-[var(--hc-hover)] text-xs font-semibold text-[var(--hc-fg)]">{n + 1}</span>{s}</li>)}</ol>
              </section>
            )}
            {doc.tip && (
              <section><h2 id="tip" className={h2}>Tip</h2><p className="m-0 rounded-xl border border-[var(--hc-border)] bg-[var(--hc-hover)] px-5 py-4 text-base leading-7 text-[var(--hc-fg)]"><b className="font-semibold">Tip.</b> {doc.tip}</p></section>
            )}
            <section><h2 id="related-articles" className={h2}>Related articles</h2>
              <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[560px]:grid-cols-2 min-[900px]:grid-cols-3">{(related.length ? related : DOCS.slice(1, 4)).map((r) => <li key={r.slug}><CardLink slugName={r.slug} /></li>)}</ul>
            </section>
          </>
        )}
        <Feedback />
        <nav aria-label="Previous and next" className="mt-8 grid grid-cols-2 gap-4">
          {prev ? <Link href={`/resources/help/docs/${prev.slug}`} className="rounded-xl border border-[var(--hc-border)] p-4 hover:border-[var(--hc-fg)]/40"><span className="block text-xs text-[var(--hc-muted)]">Previous</span><span className="block text-sm font-semibold text-[var(--hc-fg)]">{prev.title}</span></Link> : <span />}
          {next ? <Link href={`/resources/help/docs/${next.slug}`} className="rounded-xl border border-[var(--hc-border)] p-4 text-right hover:border-[var(--hc-fg)]/40"><span className="block text-xs text-[var(--hc-muted)]">Next</span><span className="block text-sm font-semibold text-[var(--hc-fg)]">{next.title}</span></Link> : <span />}
        </nav>
        <p className="m-0 mt-10 text-xs leading-4 text-[var(--hc-muted)]">Need help? There is no support channel in this preview yet.</p>
      </article>
      <Toc items={items} />
    </div>
  );
}
