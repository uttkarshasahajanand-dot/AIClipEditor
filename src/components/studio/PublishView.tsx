"use client";

/* eslint-disable @next/next/no-img-element -- frames are data URLs */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PlatformIcon } from "@/components/home/primitives";
import { useT } from "@/lib/i18n";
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
  const { t, tp } = useT();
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
      <Empty as="h1" icon="send" title={t("publish.empty.title")} text={t("publish.empty.text")}>
        <Link href="/app" className="inline-flex h-12 items-center rounded-lg bg-lp-blue px-6 text-[15px] font-semibold text-hm-bg">{t("publish.empty.cta")}</Link>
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
    const tag = raw.trim().replace(/^#*/, "#").replace(/[^#\w]/g, "").slice(0, 30);
    if (tag.length > 1 && !baseTags.includes(tag)) setTags([...baseTags, tag]);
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
    if (c.end - c.start > P.maxSeconds) w.push(t("publish.warn.maxSeconds", { platform: P.short, seconds: P.maxSeconds }));
    if (c.aspect !== P.bestAspect && !P.bestAspect.includes(c.aspect)) w.push(t("publish.warn.aspect", { platform: P.short, ratio: P.bestAspect }));
    return w;
  };

  const submit = () => {
    setError(null);
    if (!chosen.length) return setError(t("publish.error.noClip"));
    if (!platforms.length) return setError(t("publish.error.noPlatform"));
    for (const p of platforms) {
      if (!s.accounts[p]) return setError(t("publish.error.noAccount", { platform: PLATFORMS[p].short }));
      if (fullLen(p) > PLATFORMS[p].captionMax) return setError(t("publish.error.captionLong", { platform: PLATFORMS[p].short, over: fullLen(p) - PLATFORMS[p].captionMax }));
      if (PLATFORMS[p].hasTitle) for (const c of chosen) if (!titleFor(c, p).trim()) return setError(t("publish.error.needTitle", { platform: PLATFORMS[p].short, title: c.title }));
    }
    let at: number | null = null;
    if (mode === "later") {
      at = new Date(`${date}T${time}`).getTime();
      if (!date || !time || Number.isNaN(at)) return setError(t("publish.error.pickDateTime"));
      if (at < Date.now() + 60000) return setError(t("publish.error.pickLater"));
    }
    const items = chosen.flatMap((c) =>
      platforms.map((p) => ({ clipId: c.id, platform: p, title: titleFor(c, p), caption: capFor(p), hashtags: baseTags, thumbUrl: covers[c.id] ?? c.thumb ?? c.poster })),
    );
    const n = createPosts(items, at);
    setSelection([]);
    toast(tp(at ? "publish.toast.scheduled" : "publish.toast.publishing", n));
    router.push(at ? "/app/calendar" : "/app/history");
  };

  const total = chosen.length * platforms.length;
  const [settingsBefore, settingsAfter = ""] = t("publish.settingsFor", { platform: "\u0001" }).split("\u0001");
  const checks: [string, boolean][] = [
    [chosen.length ? tp("publish.check.clipsSelected", chosen.length) : t("publish.check.chooseClip"), chosen.length > 0],
    [platforms.length ? tp("publish.check.platformsOn", platforms.length) : t("publish.check.turnOnPlatform"), platforms.length > 0],
    ...platforms.map((p): [string, boolean] => [t("publish.check.captionFits", { platform: PLATFORMS[p].short, len: fullLen(p), max: PLATFORMS[p].captionMax }), fullLen(p) <= PLATFORMS[p].captionMax]),
    ...platforms.filter((p) => PLATFORMS[p].hasTitle).map((p): [string, boolean] => [t("publish.check.titleAdded", { platform: PLATFORMS[p].short }), chosen.length > 0 && chosen.every((c) => titleFor(c, p).trim().length > 0)]),
    mode === "later" ? [t("publish.check.dateSet"), Boolean(date && time)] : [t("publish.check.sendsNow"), true],
  ];
  const ready = checks.filter(([, ok]) => ok).length;

  return (
    <div>
      <div className="mb-6">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">{t("publish.eyebrow")}</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{t("publish.heading.before")} <span className="text-lp-sky">{t("publish.heading.accent")}</span></h1>
        <p className="m-0 mt-2 max-w-[40rem] text-[14px] text-hm-ink/55">{t("publish.intro")}</p>
      </div>

      <div className="grid gap-5 min-[1100px]:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Panel title={t("publish.clips.title")} hint={chosen.length ? t("publish.clips.hintSelected", { count: chosen.length }) : t("publish.clips.hintNone")} action={chosen.length > 0 && <Btn size="sm" variant="ghost" onClick={() => setSelection([])}>{t("publish.clips.clear")}</Btn>}>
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

          <Panel title={t("publish.platforms.title")} hint={t("publish.platforms.hint")}>
            <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 min-[560px]:grid-cols-2">
              {PLATFORM_LIST.map((p) => {
                const connected = s.accounts[p.id];
                const on = platforms.includes(p.id);
                return (
                  <li key={p.id} className={`flex items-center gap-3 rounded-2xl p-3 ring-1 transition-colors duration-200 ${on ? "bg-hm-lime/10 ring-hm-lime" : "bg-hm-ink/[0.05] ring-hm-ink/10"}`}>
                    <span className="grid size-11 flex-none place-items-center rounded-xl text-hm-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-5" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 truncate text-[14px] font-medium">{p.name}</p>
                      <p className="m-0 truncate font-mono text-[10.5px] text-hm-ink/55">{connected ? t("publish.platforms.demoHandle", { handle: p.handle }) : t("publish.platforms.notConnected")}</p>
                    </div>
                    {connected ? (
                      <button type="button" role="switch" aria-checked={on} aria-label={t("publish.platforms.postTo", { platform: p.name })} onClick={() => togglePlatform(p.id)} className={`relative h-7 w-12 flex-none cursor-pointer rounded-full transition-colors duration-300 ${on ? "bg-lp-blue" : "bg-hm-ink/25"}`}>
                        <span className={`absolute top-1 left-1 size-5 rounded-full bg-hm-bg transition-transform duration-300 ${on ? "translate-x-5" : ""}`} />
                      </button>
                    ) : (
                      <Btn size="sm" variant="ghost" onClick={() => { setAccount(p.id, true); setPlatforms((l) => [...l, p.id]); toast(t("publish.platforms.connectedToast", { platform: p.short })); }}>{t("publish.platforms.connectDemo")}</Btn>
                    )}
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title={t("publish.details.title")}>
            <div className="flex flex-col gap-4">
              <Field label={t("publish.caption.label")} right={<span className="font-mono text-[11px] text-hm-ink/55">{t("publish.caption.chars", { count: baseCaption.length })}</span>}>
                <textarea aria-label={t("publish.caption.label")} rows={4} value={baseCaption} onChange={(e) => setCaption(e.target.value)} className={`${inputCls} h-auto resize-y py-3 leading-relaxed`} />
              </Field>
              <Field label={t("publish.hashtags.label")}>
                <div className="flex flex-wrap items-center gap-2 rounded-xl bg-hm-ink/[0.06] p-2 ring-1 ring-hm-ink/10 focus-within:ring-hm-lime/60">
                  {baseTags.map((tag) => (
                    <button key={tag} type="button" onClick={() => setTags(baseTags.filter((x) => x !== tag))} aria-label={t("publish.hashtags.remove", { tag })} className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-hm-ink/10 pr-2 pl-3 text-[13px] hover:bg-hm-ink/20">{tag}<Icon name="x" className="size-3" /></button>
                  ))}
                  <input aria-label={t("publish.hashtags.addLabel")} value={tagDraft} placeholder={t("publish.hashtags.placeholder")} onChange={(e) => setTagDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === "," || e.key === " ") { e.preventDefault(); addTag(tagDraft); } else if (e.key === "Backspace" && !tagDraft) setTags(baseTags.slice(0, -1)); }} onBlur={() => tagDraft && addTag(tagDraft)} className="h-8 min-w-[8rem] flex-1 bg-transparent px-2 text-[14px] outline-none placeholder:text-hm-ink/55" />
                </div>
              </Field>

              {platforms.length > 0 && (
                <div className="rounded-2xl bg-hm-ink/[0.04] p-3 ring-1 ring-hm-ink/10">
                  <Segmented label={t("publish.platformTab.label")} value={active ?? platforms[0]} onChange={(v) => setTab(v)} options={platforms.map((p) => ({ value: p, label: PLATFORMS[p].short }))} />
                  {info && active && (
                    <div className="mt-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="m-0 text-[13px] text-hm-ink/60">{settingsBefore}<span className="font-semibold text-hm-ink">{info.name}</span>{settingsAfter}</p>
                        <Btn size="sm" variant={over[active] ? "lime" : "soft"} onClick={() => setOver((o) => { const n = { ...o }; if (n[active]) delete n[active]; else n[active] = { caption: baseCaption, title: "" }; return n; })}>{over[active] ? t("publish.usingCustom") : t("publish.customize")}</Btn>
                      </div>
                      {over[active] && (
                        <Field label={t("publish.captionForPlatform")}>
                          <textarea aria-label={t("publish.platformCaption", { platform: info.short })} rows={3} value={over[active]!.caption} onChange={(e) => setOver((o) => ({ ...o, [active]: { ...o[active]!, caption: e.target.value } }))} className={`${inputCls} h-auto resize-y py-3`} />
                        </Field>
                      )}
                      <p className={`m-0 font-mono text-[11.5px] ${fullLen(active) > info.captionMax ? "text-[#ff8e8e]" : "text-hm-ink/55"}`}>{t("publish.charsWithTags", { count: fullLen(active), max: info.captionMax })}</p>
                      {info.hasTitle && current && (
                        <Field label={t("publish.platformTitle", { platform: info.short })} right={<span className="font-mono text-[11px] text-hm-ink/55">{titleFor(current, active).length}/{info.titleMax}</span>}>
                          <input aria-label={t("publish.platformTitle", { platform: info.short })} maxLength={info.titleMax} value={over[active]?.title || titles[current.id] || current.title} onChange={(e) => (over[active] ? setOver((o) => ({ ...o, [active]: { ...o[active]!, title: e.target.value } })) : setTitles((ts) => ({ ...ts, [current.id]: e.target.value })))} className={inputCls} />
                        </Field>
                      )}
                      {current && warnings(current, active).map((w) => <p key={w} className="m-0 flex items-center gap-2 text-[12.5px] text-lp-sky"><Icon name="alert" className="size-4" />{w}</p>)}
                    </div>
                  )}
                </div>
              )}

              {current && (
                <Field label={chosen.length > 1 ? t("publish.cover.labelFor", { title: current.title }) : t("publish.cover.label")} hint={t("publish.cover.hint")}>
                  <div className="grid grid-cols-4 gap-2">
                    {(frames.length ? frames : [current.thumb ?? current.poster].filter((x): x is string => Boolean(x))).map((f, i) => {
                      const on = (covers[current.id] ?? current.thumb ?? current.poster) === f;
                      return (
                        <button key={i} type="button" aria-pressed={on} aria-label={t("publish.cover.option", { n: i + 1 })} onClick={() => setCovers((c) => ({ ...c, [current.id]: f }))} className={`relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-black ring-2 transition-shadow ${on ? "ring-hm-lime" : "ring-transparent hover:ring-hm-ink/30"}`}>
                          <img src={f} alt="" className="size-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </Field>
              )}
            </div>
          </Panel>

          <Panel title={t("publish.when.title")}>
            <Segmented label={t("publish.when.label")} value={mode} onChange={(m) => { setMode(m); if (m === "later" && !date) preset("tomorrow"); }} options={[{ value: "now", label: t("publish.when.now") }, { value: "later", label: t("publish.when.later") }]} />
            {mode === "later" && (
              <div className="mt-4">
                <div className="grid grid-cols-2 gap-3">
                  <Field label={t("publish.when.date")}><input type="date" aria-label={t("publish.when.dateLabel")} value={date} min={toDate(new Date())} onChange={(e) => setDate(e.target.value)} className={inputCls} /></Field>
                  <Field label={t("publish.when.time")}><input type="time" aria-label={t("publish.when.timeLabel")} value={time} onChange={(e) => setTime(e.target.value)} className={inputCls} /></Field>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn size="sm" variant="soft" onClick={() => preset(1)}>{t("publish.when.inHour")}</Btn>
                  <Btn size="sm" variant="soft" onClick={() => preset("tomorrow")}>{t("publish.when.tomorrow")}</Btn>
                  <Btn size="sm" variant="soft" onClick={() => preset("monday")}>{t("publish.when.monday")}</Btn>
                </div>
                <p className="m-0 mt-3 text-[12px] text-hm-ink/55">{t("publish.when.note")}</p>
              </div>
            )}
          </Panel>
        </div>

        <aside className="min-w-0 min-[1100px]:sticky min-[1100px]:top-20 min-[1100px]:self-start">
          <Panel title={t("publish.preview.title")} action={<Badge tone="amber">{t("common.simulated")}</Badge>}>
            {current && info ? (
              <div>
                {chosen.length > 1 && (
                  <div className="mb-3 flex items-center justify-between">
                    <button type="button" aria-label={t("publish.preview.prev")} onClick={() => setPrev((i) => (i - 1 + chosen.length) % chosen.length)} className="grid size-9 cursor-pointer place-items-center rounded-full bg-hm-ink/10"><Icon name="chevL" className="size-4" /></button>
                    <span className="font-mono text-[11.5px] text-hm-ink/55">{Math.min(prev, chosen.length - 1) + 1} / {chosen.length}</span>
                    <button type="button" aria-label={t("publish.preview.next")} onClick={() => setPrev((i) => (i + 1) % chosen.length)} className="grid size-9 cursor-pointer place-items-center rounded-full bg-hm-ink/10"><Icon name="chevR" className="size-4" /></button>
                  </div>
                )}
                <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl bg-black ring-1 ring-hm-ink/15">
                  <div className="flex items-center gap-2 px-3 py-2.5">
                    <span className="grid size-8 flex-none place-items-center rounded-full text-hm-bg" style={{ background: info.tint }}><PlatformIcon id={info.id} className="size-4" /></span>
                    <div className="min-w-0"><p className="m-0 truncate text-[12.5px] font-semibold">{info.handle}</p><p className="m-0 font-mono text-[10px] text-hm-ink/55">{mode === "later" && date ? t("publish.preview.scheduled", { date, time }) : t("publish.preview.justNow")}</p></div>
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
              <p className="m-0 py-10 text-center text-[13.5px] leading-relaxed text-hm-ink/50">{t("publish.preview.empty")}</p>
            )}
          </Panel>

          <Panel title={t("publish.ready.title")} className="mt-4" action={<Badge tone={ready === checks.length ? "lime" : "amber"}>{t("publish.ready.badge", { ready, total: checks.length })}</Badge>}>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0" aria-label={t("publish.ready.listLabel")}>
              {checks.map(([label, ok]) => (
                <li key={label} className={`flex items-center gap-2.5 text-[13px] ${ok ? "text-hm-ink/80" : "text-hm-ink"}`}>
                  <span className={`grid size-5 flex-none place-items-center rounded-full ${ok ? "bg-lp-blue text-hm-bg" : "ring-1 ring-hm-ink/35 text-hm-ink/70"}`}><Icon name={ok ? "check" : "alert"} className="size-3" /></span>{label}
                </li>
              ))}
            </ul>
          </Panel>

          <div className="mt-4 flex flex-col gap-3">
            {error && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 px-4 py-3 text-[13.5px] text-[#ff9b9b]">{error}</p>}
            <Btn variant="lime" size="lg" icon={mode === "now" ? "send" : "calendar"} onClick={submit} className="h-auto! min-h-12 w-full whitespace-normal! py-3">
              {(() => { const label = t(mode === "now" ? "publish.btn.nowSimulated" : "publish.btn.scheduleSimulated"); return total ? t("publish.btn.withTotal", { label, total }) : label; })()}
            </Btn>
            <p className="m-0 text-center text-[12px] leading-relaxed text-hm-ink/55">{total ? tp("publish.summary", total, { clips: tp("publish.count.clips", chosen.length), platforms: tp("publish.count.platforms", platforms.length) }) : t("publish.summary.none")}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
