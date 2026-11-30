"use client";

/* eslint-disable @next/next/no-img-element -- frames are data URLs */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { captureFrame, fmtTime } from "@/lib/studio/media";
import { tagsFor } from "@/lib/studio/mock";
import { PLATFORM_LIST, PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import { createPosts, setAccount, setSelection, srcFor, toggleSelect, useStudio } from "@/lib/studio/store";
import type { Clip } from "@/lib/studio/types";
import { ClipPlayer } from "./ClipPlayer";
import { Badge, Btn, Empty, Field, Icon, Panel, Segmented, inputCls, toast } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");
const toDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toTime = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

/** Four candidate cover frames from a clip, grabbed one after another from the video. */
function useFrames(clip: Clip | undefined, uploadUrl: string | null) {
  const [frames, setFrames] = useState<{ id: string; list: string[] }>({ id: "", list: [] });
  const url = clip ? srcFor(clip.src, uploadUrl) : null;
  const id = clip?.id ?? "";
  const start = clip?.start ?? 0;
  const end = clip?.end ?? 0;
  useEffect(() => {
    if (!url || !id) return;
    let live = true;
    void (async () => {
      const out: string[] = [];
      for (const f of [0.1, 0.35, 0.6, 0.85]) {
        const shot = await captureFrame(url, start + (end - start) * f, 360);
        if (!live) return;
        if (shot) {
          out.push(shot);
          setFrames({ id, list: [...out] });
        }
      }
    })();
    return () => {
      live = false;
    };
  }, [url, id, start, end]);
  return frames.id === id ? frames.list : [];
}

export function PublishView() {
  const s = useStudio();
  const router = useRouter();
  const [platforms, setPlatforms] = useState<PlatformId[]>([]);
  const [caption, setCaption] = useState<string | null>(null);
  const [tags, setTags] = useState<string[] | null>(null);
  const [tagDraft, setTagDraft] = useState("");
  const [over, setOver] = useState<Partial<Record<PlatformId, { caption: string; title: string }>>>({});
  const [titles, setTitles] = useState<Record<string, string>>({});
  const [covers, setCovers] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<"now" | "later">("now");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tab, setTab] = useState<PlatformId | null>(null);
  const [prev, setPrev] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const chosen = useMemo(() => s.selection.map((id) => s.clips.find((c) => c.id === id)).filter((c): c is Clip => Boolean(c)), [s.selection, s.clips]);
  const current = chosen[Math.min(prev, Math.max(0, chosen.length - 1))];
  const frames = useFrames(current, s.uploadUrl);

  if (!s.ready) return <div className="h-96" aria-busy="true" />;
  if (!s.clips.length)
    return (
      <Empty as="h1" icon="send" title="Nothing to publish yet" text="Create clips first, then come back to pick platforms and a time.">
        <Link href="/app" className="inline-flex h-12 items-center rounded-lg bg-lp-blue px-6 text-[15px] font-semibold text-hm-bg">Add a video</Link>
      </Empty>
    );

  const baseCaption = caption ?? (chosen[0] ? chosen[0].copy?.caption ?? `${chosen[0].hook}.` : "");
  const baseTags = tags ?? (chosen[0] ? chosen[0].copy?.hashtags ?? tagsFor(chosen[0].category) : []);
  const active = tab && platforms.includes(tab) ? tab : platforms[0];
  const info = active ? PLATFORMS[active] : null;
  const capFor = (p: PlatformId) => over[p]?.caption ?? baseCaption;
  const tagText = baseTags.join(" ");
  const fullLen = (p: PlatformId) => (capFor(p) + (tagText ? `\n\n${tagText}` : "")).length;
  const titleFor = (c: Clip, p: PlatformId) => over[p]?.title ?? titles[c.id] ?? c.title;

  const togglePlatform = (p: PlatformId) => setPlatforms((l) => (l.includes(p) ? l.filter((x) => x !== p) : [...l, p]));
  const addTag = (raw: string) => {
    const t = raw.trim().replace(/^#*/, "#").replace(/[^#\w]/g, "").slice(0, 30);
    if (t.length > 1 && !baseTags.includes(t)) setTags([...baseTags, t]);
    setTagDraft("");
  };
  const preset = (hoursFromNow: number | "tomorrow" | "monday") => {
    const d = new Date();
    if (hoursFromNow === "tomorrow") { d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); }
    else if (hoursFromNow === "monday") { d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); d.setHours(10, 0, 0, 0); }
    else d.setTime(d.getTime() + hoursFromNow * 3600000);
    setDate(toDate(d));
    setTime(toTime(d));
    setMode("later");
  };

  const warnings = (c: Clip, p: PlatformId) => {
    const w: string[] = [];
    const P = PLATFORMS[p];
    if (c.end - c.start > P.maxSeconds) w.push(`${P.short} accepts up to ${P.maxSeconds}s`);
    if (c.aspect !== P.bestAspect && !P.bestAspect.includes(c.aspect)) w.push(`${P.short} prefers ${P.bestAspect}`);
    return w;
  };

  const submit = () => {
    setError(null);
    if (!chosen.length) return setError("Choose at least one clip.");
    if (!platforms.length) return setError("Choose at least one platform.");
    for (const p of platforms) {
      if (!s.accounts[p]) return setError(`Connect a demo account for ${PLATFORMS[p].short} first.`);
      if (fullLen(p) > PLATFORMS[p].captionMax) return setError(`The ${PLATFORMS[p].short} caption is ${fullLen(p) - PLATFORMS[p].captionMax} characters too long.`);
      if (PLATFORMS[p].hasTitle) for (const c of chosen) if (!titleFor(c, p).trim()) return setError(`${PLATFORMS[p].short} needs a title for “${c.title}”.`);
    }
    let at: number | null = null;
    if (mode === "later") {
      at = new Date(`${date}T${time}`).getTime();
      if (!date || !time || Number.isNaN(at)) return setError("Pick a date and time.");
      if (at < Date.now() + 60000) return setError("Pick a time at least a minute from now.");
    }
    const items = chosen.flatMap((c) =>
      platforms.map((p) => ({ clipId: c.id, platform: p, title: titleFor(c, p), caption: capFor(p), hashtags: baseTags, thumbUrl: covers[c.id] ?? c.thumb ?? c.poster })),
    );
    const n = createPosts(items, at);
    setSelection([]);
    toast(at ? `${n} simulated posts scheduled.` : `${n} simulated posts are publishing.`);
    router.push(at ? "/app/calendar" : "/app/history");
  };

  const total = chosen.length * platforms.length;
  const checks: [string, boolean][] = [
    [chosen.length ? `${chosen.length} clip${chosen.length > 1 ? "s" : ""} selected` : "Choose a clip", chosen.length > 0],
    [platforms.length ? `${platforms.length} platform${platforms.length > 1 ? "s" : ""} on` : "Turn on a platform", platforms.length > 0],
    ...platforms.map((p): [string, boolean] => [`${PLATFORMS[p].short} caption fits (${fullLen(p)} of ${PLATFORMS[p].captionMax})`, fullLen(p) <= PLATFORMS[p].captionMax]),
    ...platforms.filter((p) => PLATFORMS[p].hasTitle).map((p): [string, boolean] => [`${PLATFORMS[p].short} title added`, chosen.length > 0 && chosen.every((c) => titleFor(c, p).trim().length > 0)]),
    mode === "later" ? ["Date and time set", Boolean(date && time)] : ["Sends right away", true],
  ];
  const ready = checks.filter(([, ok]) => ok).length;

  return (
    <div>
      <div className="mb-6">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">Publish</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">Compose your <span className="text-lp-sky">posts.</span></h1>
        <p className="m-0 mt-2 max-w-[40rem] text-[14px] text-hm-ink/55">Accounts are demo connections and posts are simulated: nothing is sent to any real social network.</p>
      </div>

      <div className="grid gap-5 min-[1100px]:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title="1. Clips" hint={chosen.length ? `${chosen.length} selected` : "Pick the clips to post."} action={chosen.length > 0 && <Btn size="sm" variant="ghost" onClick={() => setSelection([])}>Clear</Btn>}>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {s.clips.map((c) => {
                const on = s.selection.includes(c.id);
                return (
                  <li key={c.id}>
                    <button type="button" aria-pressed={on} onClick={() => toggleSelect(c.id)} className={`flex h-14 max-w-[260px] cursor-pointer items-center gap-2.5 rounded-2xl py-1.5 pr-4 pl-1.5 text-left ring-1 transition-colors duration-200 ${on ? "bg-hm-lime/15 ring-hm-lime" : "bg-hm-ink/[0.05] ring-hm-ink/10 hover:bg-hm-ink/10"}`}>
                      <span className="relative size-11 flex-none overflow-hidden rounded-xl bg-black">{(c.thumb ?? c.poster) && <img src={(c.thumb ?? c.poster)!} alt="" className="size-full object-cover" />}{on && <span className="absolute inset-0 grid place-items-center bg-hm-lime/70 text-hm-bg"><Icon name="check" className="size-5" /></span>}</span>
                      <span className="min-w-0"><span className="block truncate text-[13px] font-medium">{c.title}</span><span className="block font-mono text-[10.5px] text-hm-ink/55">{fmtTime(c.end - c.start)} / {c.aspect}</span></span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="2. Platforms" hint="Connect a demo account to enable a platform.">
            <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 min-[560px]:grid-cols-2">
              {PLATFORM_LIST.map((p) => {
                const connected = s.accounts[p.id];
                const on = platforms.includes(p.id);
                return (
                  <li key={p.id} className={`flex items-center gap-3 rounded-2xl p-3 ring-1 transition-colors duration-200 ${on ? "bg-hm-lime/10 ring-hm-lime" : "bg-hm-ink/[0.05] ring-hm-ink/10"}`}>
                    <span className="grid size-11 flex-none place-items-center rounded-xl text-hm-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-5" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 truncate text-[14px] font-medium">{p.name}</p>
                      <p className="m-0 truncate font-mono text-[10.5px] text-hm-ink/55">{connected ? `Demo: ${p.handle}` : "Not connected"}</p>
                    </div>
                    {connected ? (
                      <button type="button" role="switch" aria-checked={on} aria-label={`Post to ${p.name}`} onClick={() => togglePlatform(p.id)} className={`relative h-7 w-12 flex-none cursor-pointer rounded-full transition-colors duration-300 ${on ? "bg-lp-blue" : "bg-hm-ink/25"}`}>
                        <span className={`absolute top-1 left-1 size-5 rounded-full bg-hm-bg transition-transform duration-300 ${on ? "translate-x-5" : ""}`} />
                      </button>
                    ) : (
                      <Btn size="sm" variant="ghost" onClick={() => { setAccount(p.id, true); setPlatforms((l) => [...l, p.id]); toast(`Demo account connected for ${p.short}.`); }}>Connect demo</Btn>
                    )}
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="3. Details">
            <div className="flex flex-col gap-4">
              <Field label="Caption" right={<span className="font-mono text-[11px] text-hm-ink/55">{baseCaption.length} chars</span>}>
                <textarea aria-label="Caption" rows={4} value={baseCaption} onChange={(e) => setCaption(e.target.value)} className={`${inputCls} h-auto resize-y py-3 leading-relaxed`} />
              </Field>
              <Field label="Hashtags">
                <div className="flex flex-wrap items-center gap-2 rounded-xl bg-hm-ink/[0.06] p-2 ring-1 ring-hm-ink/10 focus-within:ring-hm-lime/60">
                  {baseTags.map((t) => (
                    <button key={t} type="button" onClick={() => setTags(baseTags.filter((x) => x !== t))} aria-label={`Remove ${t}`} className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-hm-ink/10 pr-2 pl-3 text-[13px] hover:bg-hm-ink/20">{t}<Icon name="x" className="size-3" /></button>
                  ))}
                  <input aria-label="Add hashtag" value={tagDraft} placeholder="Add a hashtag" onChange={(e) => setTagDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === "," || e.key === " ") { e.preventDefault(); addTag(tagDraft); } else if (e.key === "Backspace" && !tagDraft) setTags(baseTags.slice(0, -1)); }} onBlur={() => tagDraft && addTag(tagDraft)} className="h-8 min-w-[8rem] flex-1 bg-transparent px-2 text-[14px] outline-none placeholder:text-hm-ink/55" />
                </div>
              </Field>

              {platforms.length > 0 && (
                <div className="rounded-2xl bg-hm-ink/[0.04] p-3 ring-1 ring-hm-ink/10">
                  <Segmented label="Platform" value={active ?? platforms[0]} onChange={(v) => setTab(v)} options={platforms.map((p) => ({ value: p, label: PLATFORMS[p].short }))} />
                  {info && active && (
                    <div className="mt-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="m-0 text-[13px] text-hm-ink/60">Settings for <span className="font-semibold text-hm-ink">{info.name}</span></p>
                        <Btn size="sm" variant={over[active] ? "lime" : "soft"} onClick={() => setOver((o) => { const n = { ...o }; if (n[active]) delete n[active]; else n[active] = { caption: baseCaption, title: "" }; return n; })}>{over[active] ? "Using custom" : "Customize"}</Btn>
                      </div>
                      {over[active] && (
                        <Field label="Caption for this platform">
                          <textarea aria-label={`${info.short} caption`} rows={3} value={over[active]!.caption} onChange={(e) => setOver((o) => ({ ...o, [active]: { ...o[active]!, caption: e.target.value } }))} className={`${inputCls} h-auto resize-y py-3`} />
                        </Field>
                      )}
                      <p className={`m-0 font-mono text-[11.5px] ${fullLen(active) > info.captionMax ? "text-[#ff8e8e]" : "text-hm-ink/55"}`}>{fullLen(active)} / {info.captionMax} characters with hashtags</p>
                      {info.hasTitle && current && (
                        <Field label={`${info.short} title`} right={<span className="font-mono text-[11px] text-hm-ink/55">{titleFor(current, active).length}/{info.titleMax}</span>}>
                          <input aria-label={`${info.short} title`} maxLength={info.titleMax} value={over[active]?.title || titles[current.id] || current.title} onChange={(e) => (over[active] ? setOver((o) => ({ ...o, [active]: { ...o[active]!, title: e.target.value } })) : setTitles((t) => ({ ...t, [current.id]: e.target.value })))} className={inputCls} />
                        </Field>
                      )}
                      {current && warnings(current, active).map((w) => <p key={w} className="m-0 flex items-center gap-2 text-[12.5px] text-lp-sky"><Icon name="alert" className="size-4" />{w}</p>)}
                    </div>
                  )}
                </div>
              )}

              {current && (
                <Field label={`Cover frame${chosen.length > 1 ? ` for “${current.title}”` : ""}`} hint="Used as the thumbnail in the simulated post.">
                  <div className="grid grid-cols-4 gap-2">
                    {(frames.length ? frames : [current.thumb ?? current.poster].filter((x): x is string => Boolean(x))).map((f, i) => {
                      const on = (covers[current.id] ?? current.thumb ?? current.poster) === f;
                      return (
                        <button key={i} type="button" aria-pressed={on} aria-label={`Cover option ${i + 1}`} onClick={() => setCovers((c) => ({ ...c, [current.id]: f }))} className={`relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-black ring-2 transition-shadow ${on ? "ring-hm-lime" : "ring-transparent hover:ring-hm-ink/30"}`}>
                          <img src={f} alt="" className="size-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </Field>
              )}
            </div>
          </Panel>

          <Panel title="4. When">
            <Segmented label="When to publish" value={mode} onChange={(m) => { setMode(m); if (m === "later" && !date) preset("tomorrow"); }} options={[{ value: "now", label: "Publish now" }, { value: "later", label: "Schedule" }]} />
            {mode === "later" && (
              <div className="mt-4">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Date"><input type="date" aria-label="Publish date" value={date} min={toDate(new Date())} onChange={(e) => setDate(e.target.value)} className={inputCls} /></Field>
                  <Field label="Time"><input type="time" aria-label="Publish time" value={time} onChange={(e) => setTime(e.target.value)} className={inputCls} /></Field>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn size="sm" variant="soft" onClick={() => preset(1)}>In 1 hour</Btn>
                  <Btn size="sm" variant="soft" onClick={() => preset("tomorrow")}>Tomorrow 9:00</Btn>
                  <Btn size="sm" variant="soft" onClick={() => preset("monday")}>Next Monday 10:00</Btn>
                </div>
                <p className="m-0 mt-3 text-[12px] text-hm-ink/55">Your local time. Scheduled demo posts move to Publishing when their time arrives while this tab is open.</p>
              </div>
            )}
          </Panel>
        </div>

        <aside className="min-w-0 min-[1100px]:sticky min-[1100px]:top-20 min-[1100px]:self-start">
          <Panel title="Preview" action={<Badge tone="amber">Simulated</Badge>}>
            {current && info ? (
              <div>
                {chosen.length > 1 && (
                  <div className="mb-3 flex items-center justify-between">
                    <button type="button" aria-label="Previous clip" onClick={() => setPrev((i) => (i - 1 + chosen.length) % chosen.length)} className="grid size-9 cursor-pointer place-items-center rounded-full bg-hm-ink/10"><Icon name="chevL" className="size-4" /></button>
                    <span className="font-mono text-[11.5px] text-hm-ink/55">{Math.min(prev, chosen.length - 1) + 1} / {chosen.length}</span>
                    <button type="button" aria-label="Next clip" onClick={() => setPrev((i) => (i + 1) % chosen.length)} className="grid size-9 cursor-pointer place-items-center rounded-full bg-hm-ink/10"><Icon name="chevR" className="size-4" /></button>
                  </div>
                )}
                <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl bg-black ring-1 ring-hm-ink/15">
                  <div className="flex items-center gap-2 px-3 py-2.5">
                    <span className="grid size-8 flex-none place-items-center rounded-full text-hm-bg" style={{ background: info.tint }}><PlatformIcon id={info.id} className="size-4" /></span>
                    <div className="min-w-0"><p className="m-0 truncate text-[12.5px] font-semibold">{info.handle}</p><p className="m-0 font-mono text-[10px] text-hm-ink/55">{mode === "later" && date ? `Scheduled ${date} ${time}` : "Just now"}</p></div>
                  </div>
                  <ClipPlayer clip={current} controls={false} autoPlay rounded="rounded-none" />
                  <div className="px-3 py-3">
                    {info.hasTitle && <p className="m-0 mb-1 text-[13px] font-semibold">{titleFor(current, info.id)}</p>}
                    <p className="m-0 line-clamp-4 text-[12.5px] leading-snug whitespace-pre-line">{capFor(info.id)}</p>
                    {baseTags.length > 0 && <p className="m-0 mt-1.5 text-[12px] text-hm-blue">{tagText}</p>}
                  </div>
                </div>
              </div>
            ) : (
              <p className="m-0 py-10 text-center text-[13.5px] leading-relaxed text-hm-ink/50">Pick a clip and a platform to see how the post will look.</p>
            )}
          </Panel>

          <Panel title="Ready to send" className="mt-4" action={<Badge tone={ready === checks.length ? "lime" : "amber"}>{ready} of {checks.length}</Badge>}>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0" aria-label="Readiness checklist">
              {checks.map(([label, ok]) => (
                <li key={label} className={`flex items-center gap-2.5 text-[13px] ${ok ? "text-hm-ink/80" : "text-hm-ink"}`}>
                  <span className={`grid size-5 flex-none place-items-center rounded-full ${ok ? "bg-lp-blue text-hm-bg" : "ring-1 ring-hm-ink/35 text-hm-ink/70"}`}><Icon name={ok ? "check" : "alert"} className="size-3" /></span>{label}
                </li>
              ))}
            </ul>
          </Panel>

          <div className="mt-4 flex flex-col gap-3">
            {error && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 px-4 py-3 text-[13.5px] text-[#ff9b9b]">{error}</p>}
            <Btn variant="lime" size="lg" icon={mode === "now" ? "send" : "calendar"} onClick={submit} className="w-full">
              {mode === "now" ? `Publish now (simulated)${total ? ` · ${total}` : ""}` : `Schedule (simulated)${total ? ` · ${total}` : ""}`}
            </Btn>
            <p className="m-0 text-center text-[12px] leading-relaxed text-hm-ink/55">{total ? `${chosen.length} clip${chosen.length > 1 ? "s" : ""} x ${platforms.length} platform${platforms.length > 1 ? "s" : ""} = ${total} simulated post${total > 1 ? "s" : ""}.` : "Nothing is posted to any real account."}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
