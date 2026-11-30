"use client";

import Link from "next/link";
import { useMemo, useRef, useEffect, useState, type ReactNode } from "react";
import { Tag } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { Reveal, Section, useMounted } from "@/components/products/kit";
import { Icon } from "@/components/studio/ui";
import { AREAS, KINDS, NOTES, type Kind, type Note, type VisualKind } from "@/data/release-notes";

const KIND_ICON: Record<Kind, string> = { New: "sparkles", Feature: "plus", Improvement: "chevR", Fix: "check" };
const KIND_CLS: Record<Kind, string> = {
  New: "bg-lp-blue text-lp-bg ring-lp-blue",
  Feature: "bg-lp-blue2/15 text-lp-sky ring-lp-blue2/40",
  Improvement: "bg-lp-ink/10 text-lp-text2 ring-lp-line",
  Fix: "text-lp-muted ring-lp-line",
};

function Badge({ kind }: { kind: Kind }) {
  return <span className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10.5px] font-medium ring-1 ${KIND_CLS[kind]}`}><Icon name={KIND_ICON[kind]} className="size-3" />{kind}</span>;
}

const bar = (w: number) => <span className="block h-1.5 rounded-full bg-lp-ink/15" style={{ width: `${w}%` }}><span className="block h-full rounded-full bg-lp-blue2" style={{ width: "72%" }} /></span>;

/** A small drawing for each note. They stand in for screenshots and show the idea, not the real screen. */
function Visual({ kind }: { kind: VisualKind }) {
  const box = "grid h-full w-full place-items-center p-4";
  switch (kind) {
    case "scores": return <div className={box}><div className="flex w-full max-w-[240px] flex-col gap-3">{[["Hook", 94], ["Pacing", 86], ["Story", 79], ["Stands alone", 91]].map(([k, v]) => <div key={k as string}><p className="m-0 mb-1 flex justify-between text-[11px] text-lp-muted"><span>{k}</span><span className="font-mono">{v}</span></p>{bar(Number(v))}</div>)}</div></div>;
    case "presets": return <div className={box}><div className="grid w-full max-w-[250px] grid-cols-3 gap-2">{[["Bold", "Impact"], ["Clean", "Arial"], ["Serif", "Georgia"], ["Word", "Impact"], ["Type", "Courier New"], ["Top", "Verdana"]].map(([t, f]) => <span key={t} className="grid h-12 place-items-center rounded-lg bg-black text-[12px] font-bold text-white" style={{ fontFamily: f }}>{t}</span>)}</div></div>;
    case "calendar": return <div className={box}><div className="w-full max-w-[250px]"><div className="mb-2 flex gap-1.5">{["instagram", "tiktok", "youtube"].map((p, i) => <span key={p} className={`grid size-7 place-items-center rounded-full ring-1 ${i < 2 ? "bg-lp-ink/10 text-lp-ink ring-lp-ink/25" : "text-lp-muted ring-lp-line"}`}><PlatformIcon id={p} className="size-3.5" /></span>)}</div><div className="grid grid-cols-7 gap-1">{Array.from({ length: 14 }, (_, i) => <span key={i} className={`h-8 rounded ${[1, 4, 6, 9, 12].includes(i) ? "bg-lp-blue2/35 ring-1 ring-lp-blue2/50" : "bg-lp-ink/10"}`} />)}</div></div></div>;
    case "trim": return <div className={box}><div className="w-full max-w-[250px]"><div className="relative h-12 rounded-lg bg-lp-bg ring-1 ring-lp-line"><span className="absolute inset-y-1 left-[14%] w-[64%] rounded-md border-y-2 border-lp-blue bg-lp-blue/10" /><span className="absolute inset-y-0 left-[14%] w-2.5 -translate-x-1/2 rounded-sm bg-lp-blue" /><span className="absolute inset-y-0 left-[78%] w-2.5 -translate-x-1/2 rounded-sm bg-lp-blue" /></div><p className="m-0 mt-2 flex justify-between font-mono text-[10.5px] text-lp-muted"><span>0:04.0</span><span>0:21.5</span></p></div></div>;
    case "previews": return <div className={box}><div className="flex items-end gap-2">{[["9 / 16", "w-12", "instagram"], ["9 / 16", "w-12", "tiktok"], ["1 / 1", "w-16", "linkedin"], ["4 / 5", "w-14", "facebook"]].map(([r, w, p]) => <span key={p} className={`relative block rounded-lg bg-black ring-1 ring-lp-line ${w}`} style={{ aspectRatio: r }}><span className="absolute right-1 bottom-1 text-white"><PlatformIcon id={p} className="size-3" /></span></span>)}</div></div>;
    case "ranking": return <div className={box}><ul className="m-0 flex w-full max-w-[250px] list-none flex-col gap-1.5 p-0">{[95, 91, 88, 84].map((s, i) => <li key={s} className="flex items-center gap-2 rounded-lg bg-lp-bg px-2.5 py-1.5 ring-1 ring-lp-line"><span className="font-mono text-[11px] text-lp-sky">{s}</span><span className="h-1.5 flex-1 rounded-full bg-lp-ink/15" style={{ maxWidth: `${100 - i * 14}%` }} /></li>)}</ul></div>;
    case "captionfix": return <div className={box}><span className="block aspect-[4/5] w-24 rounded-lg bg-black p-2 ring-1 ring-lp-line"><span className="mt-[62%] block text-center text-[10px] leading-tight font-extrabold text-white uppercase">Lines stay <span className="text-lp-sky">inside</span> the frame</span></span></div>;
    case "shapes": return <div className={box}><div className="flex items-end gap-3">{[["9 / 16", 30], ["1 / 1", 46], ["4 / 5", 40], ["16 / 9", 70]].map(([r, w]) => <span key={String(r)} className="block rounded-md bg-lp-ink/15 ring-1 ring-lp-ink/25" style={{ aspectRatio: String(r), width: Number(w) }} />)}</div></div>;
    case "upload": return <div className={box}><div className="w-full max-w-[230px] rounded-xl border border-dashed border-lp-ink/30 bg-lp-bg p-4 text-center"><span className="mx-auto grid size-9 place-items-center rounded-lg bg-lp-blue text-lp-bg"><Icon name="upload" className="size-[18px]" /></span><p className="m-0 mt-2 text-[12px] font-medium">Drop a long video</p><p className="m-0 mt-1 font-mono text-[10px] text-lp-muted">MP4, MOV, WebM / up to 4 GB</p></div></div>;
    case "accounts": return <div className={box}><ul className="m-0 flex w-full max-w-[240px] list-none flex-col gap-1.5 p-0">{[["instagram", true], ["tiktok", true], ["youtube", false]].map(([p, on]) => <li key={p as string} className="flex items-center gap-2.5 rounded-lg bg-lp-bg px-3 py-2 ring-1 ring-lp-line"><PlatformIcon id={p as string} className="size-3.5 text-lp-text2" /><span className="h-1.5 flex-1 rounded-full bg-lp-ink/15" /><span className={`h-4 w-7 rounded-full p-0.5 ${on ? "bg-lp-blue2" : "bg-lp-ink/20"}`}><span className={`block size-3 rounded-full bg-lp-bg ${on ? "translate-x-3" : ""}`} /></span></li>)}</ul></div>;
    case "order": return <div className={box}><ul className="m-0 flex w-full max-w-[240px] list-none flex-col gap-1.5 p-0">{["09:00", "12:30", "18:00"].map((t) => <li key={t} className="flex items-center gap-3 rounded-lg bg-lp-bg px-3 py-2 ring-1 ring-lp-line"><span className="font-mono text-[11px] text-lp-sky">{t}</span><span className="h-1.5 flex-1 rounded-full bg-lp-ink/15" /></li>)}</ul></div>;
    default: return <div className={box}><div className="grid w-full max-w-[250px] grid-cols-3 gap-2">{Array.from({ length: 6 }, (_, i) => <span key={i} className="aspect-[3/4] rounded-lg bg-lp-ink/12 ring-1 ring-lp-line" />)}</div></div>;
  }
}

function Frame({ kind, tall = false }: { kind: VisualKind; tall?: boolean }) {
  return <div aria-hidden="true" className={`overflow-hidden rounded-xl bg-lp-bg2 ring-1 ring-lp-line ${tall ? "min-h-[240px]" : "h-[150px]"}`}><Visual kind={kind} /></div>;
}

const when = (back: number) => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); };
const versions = Array.from(new Set(NOTES.map((n) => n.version)));
const offset = (v: string) => versions.indexOf(v) * 9 + 2;

function SampleDate({ version }: { version: string }) {
  const mounted = useMounted();
  return <span className="font-mono text-[11px] text-lp-muted">{mounted ? `${when(offset(version))} (sample date)` : "Sample date"}</span>;
}

/** A deck of the newest three releases, slightly fanned. They drift gently and straighten on hover. */
function ReleaseDeck() {
  const top = NOTES.slice(0, 3);
  return (
    <div aria-hidden="true" className="relative mx-auto mt-12 h-[250px] w-full max-w-[560px] md:mt-16 md:h-[290px]">
      {top.map((n, i) => (
        <div key={n.id} className="lp-float absolute right-0 left-0 mx-auto w-[88%] max-w-[470px] rounded-2xl bg-lp-card p-5 ring-1 ring-lp-line shadow-[0_30px_60px_-24px_rgb(0_0_0/0.95)]" style={{ top: i * 46, zIndex: 3 - i, ["--r" as string]: `${(i - 1) * 2.2}deg`, animationDelay: `${i * 0.9}s`, opacity: 1 - i * 0.12 }}>
          <div className="flex items-center justify-between gap-3"><span className="font-mono text-[12px] text-lp-sky">v{n.version}</span><Badge kind={n.kind} /></div>
          <p className="m-0 mt-3 truncate text-[15px] font-semibold">{n.title}</p>
          <p className="m-0 mt-1 font-mono text-[10.5px] text-lp-muted">{n.area}</p>
        </div>
      ))}
    </div>
  );
}

function Highlight({ n }: { n: Note }) {
  return (
    <Reveal>
      <div className="grid overflow-hidden rounded-3xl bg-lp-card ring-1 ring-lp-line min-[900px]:grid-cols-[1.1fr_1fr]">
        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-lp-blue px-3 py-1 font-mono text-[11px] font-semibold text-lp-bg">Latest</span><Badge kind={n.kind} /><span className="font-mono text-[12px] text-lp-sky">v{n.version}</span><SampleDate version={n.version} /></div>
          <h2 className="m-0 mt-5 font-lp text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.03em]">{n.title}</h2>
          <p className="m-0 mt-4 text-[16px] leading-relaxed text-lp-muted">{n.summary}</p>
          <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">{n.bullets.map((b) => <li key={b} className="flex items-start gap-3 text-[14.5px] leading-snug text-lp-text2"><span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-lp-ink/10 text-lp-sky"><Icon name="check" className="size-3" /></span>{b}</li>)}</ul>
          <Link href={n.href} className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card">{n.cta}<span aria-hidden="true">&rarr;</span></Link>
        </div>
        <div className="border-t border-lp-line bg-lp-bg2 p-6 min-[900px]:border-t-0 min-[900px]:border-l md:p-10"><Frame kind={n.visual} tall /></div>
      </div>
    </Reveal>
  );
}

function Entry({ n }: { n: Note }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-lp-card ring-1 ring-lp-line transition-[background-color,box-shadow] duration-300 hover:bg-lp-card2 hover:ring-lp-ink/25">
      <div className="grid gap-5 p-5 min-[760px]:grid-cols-[1fr_240px] md:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5"><Badge kind={n.kind} /><span className="rounded-full px-2.5 py-1 font-mono text-[10.5px] text-lp-text2 ring-1 ring-lp-line">{n.area}</span></div>
          <h3 className="m-0 mt-3 text-[20px] leading-snug font-semibold tracking-tight">{n.title}</h3>
          <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-lp-muted">{n.summary}</p>
          <ul className="m-0 mt-4 flex list-none flex-col gap-1.5 p-0">{n.bullets.map((b) => <li key={b} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-lp-text2"><span aria-hidden="true" className="mt-[7px] size-1 flex-none rounded-full bg-lp-sky" />{b}</li>)}</ul>
          <Link href={n.href} className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-lp-sky outline-none transition-[gap] duration-200 hover:gap-2.5 focus-visible:ring-2 focus-visible:ring-lp-blue2">{n.cta}<span aria-hidden="true">&rarr;</span></Link>
        </div>
        <Frame kind={n.visual} />
      </div>
    </article>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" aria-pressed={on} onClick={onClick} className={`inline-flex h-10 flex-none cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium whitespace-nowrap outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{children}</button>;
}

/** Hero, latest update, search and filters, and the timeline. */
export function ReleaseNotes() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"All" | Kind>("All");
  const [area, setArea] = useState<"All" | (typeof AREAS)[number]>("All");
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
  const results = useMemo(() => NOTES.filter((n) => (kind === "All" || n.kind === kind) && (area === "All" || n.area === area) && (!needle || [n.title, n.summary, n.area, n.kind, `v${n.version}`, ...n.bullets].join(" ").toLowerCase().includes(needle))), [needle, kind, area]);
  const groups = useMemo(() => versions.map((v) => ({ v, items: results.filter((n) => n.version === v) })).filter((g) => g.items.length), [results]);
  const counts = useMemo(() => Object.fromEntries(KINDS.map((k) => [k, NOTES.filter((n) => n.kind === k).length])), []);
  const filtering = !!needle || kind !== "All" || area !== "All";
  const reset = () => { setQ(""); setKind("All"); setArea("All"); };
  const latest = NOTES[0];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_0%,rgb(255_255_255/0.07),transparent)]" />
        <div className="mx-auto w-full max-w-[1100px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[50rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Changelog</p>
            <h1 className="m-0 font-lp text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">What&apos;s new in <span className="text-lp-sky">ClipForge.</span></h1>
            <p className="mx-auto m-0 mt-6 max-w-[36rem] text-[18px] leading-relaxed text-lp-text2">New features, improvements and fixes, in the order they arrive. Follow along to see where the product is heading.</p>
            <p className="m-0 mt-5 inline-flex flex-wrap items-center justify-center gap-2"><Tag kind="mockup">Sample release notes</Tag><span className="text-[13px] text-lp-muted">Written to show how updates will read. Not a record of shipped releases.</span></p>
          </div>
          <ReleaseDeck />
        </div>
      </section>

      {!filtering && (
        <Section tone="alt">
          <Highlight n={latest} />
        </Section>
      )}

      <Section id="releases" tone={filtering ? "alt" : "base"}>
        <div className="mb-8 grid gap-4">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="relative max-w-[34rem]">
            <label htmlFor="cl-q" className="sr-only">Search updates</label>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-lp-muted"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input ref={box} id="cl-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search updates" autoComplete="off" className="h-13 w-full rounded-full bg-lp-card pr-24 pl-13 text-[15.5px] text-lp-ink outline-none ring-1 ring-lp-line transition-shadow placeholder:text-lp-muted focus:ring-2 focus:ring-lp-blue2 [&::-webkit-search-cancel-button]:hidden" />
            {q ? <button type="button" onClick={() => { setQ(""); box.current?.focus(); }} aria-label="Clear search" className="absolute top-1/2 right-3 h-9 -translate-y-1/2 cursor-pointer rounded-full px-3.5 text-[13px] text-lp-text2 outline-none ring-1 ring-lp-line hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Clear</button> : <kbd aria-hidden="true" className="absolute top-1/2 right-5 -translate-y-1/2 rounded-md px-2 py-0.5 font-mono text-[11px] text-lp-muted ring-1 ring-lp-line">/</kbd>}
          </form>
          <div role="group" aria-label="Filter by type" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [&::-webkit-scrollbar]:hidden min-[1024px]:mx-0 min-[1024px]:flex-wrap min-[1024px]:px-0">
            <Chip on={kind === "All"} onClick={() => setKind("All")}>All types<span className="font-mono text-[11px] opacity-60">{NOTES.length}</span></Chip>
            {KINDS.map((k) => <Chip key={k} on={kind === k} onClick={() => setKind(k)}>{k}<span className="font-mono text-[11px] opacity-60">{counts[k]}</span></Chip>)}
          </div>
          <div role="group" aria-label="Filter by area" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [&::-webkit-scrollbar]:hidden min-[1024px]:mx-0 min-[1024px]:flex-wrap min-[1024px]:px-0">
            <Chip on={area === "All"} onClick={() => setArea("All")}>All areas</Chip>
            {AREAS.map((a) => <Chip key={a} on={area === a} onClick={() => setArea(a)}>{a}</Chip>)}
          </div>
          <p aria-live="polite" className="m-0 font-mono text-[12px] text-lp-muted">{results.length} {results.length === 1 ? "update" : "updates"}{needle ? ` for "${q.trim()}"` : ""}</p>
        </div>

        {groups.length > 0 ? (
          <ol className="relative m-0 list-none p-0 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-lp-line min-[900px]:before:left-[127px]">
            {groups.map((g) => (
              <li key={g.v} className="relative pb-10 pl-8 last:pb-0 min-[900px]:grid min-[900px]:grid-cols-[110px_1fr] min-[900px]:gap-x-10 min-[900px]:pl-0">
                <span aria-hidden="true" className="absolute top-[7px] left-0 size-[15px] rounded-full bg-lp-bg ring-2 ring-lp-blue2 min-[900px]:left-[120px]" />
                <div className="mb-4 min-[900px]:mb-0 min-[900px]:pt-0.5 min-[900px]:text-right"><p className="m-0 font-lp text-[22px] leading-none font-semibold tracking-tight">v{g.v}</p><p className="m-0 mt-1.5"><SampleDate version={g.v} /></p></div>
                <div className="flex flex-col gap-3 min-[900px]:pl-10">{g.items.map((n) => <Reveal key={n.id}><Entry n={n} /></Reveal>)}</div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="rounded-2xl bg-lp-card px-6 py-16 text-center ring-1 ring-lp-line">
            <p className="m-0 text-[18px] font-semibold">No updates match that.</p>
            <p className="m-0 mt-2 text-[14.5px] text-lp-muted">Try a shorter word, or clear the search and filters.</p>
            <button type="button" onClick={reset} className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-[14px] font-medium text-lp-ink outline-none ring-1 ring-lp-ink/25 transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2">Show every update</button>
          </div>
        )}
      </Section>
    </>
  );
}
