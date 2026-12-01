"use client";

/* eslint-disable @next/next/no-img-element -- posters and thumbnails are small local files or data URLs */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { poster } from "@/data/home";
import { useAuth } from "@/lib/auth";
import { useT, type MessageKey } from "@/lib/i18n";
import { ACCEPT, captureFrame, fmtSize, fmtTime, readVideoMeta, validateFile } from "@/lib/studio/media";
import type { GenOpts } from "@/lib/studio/mock";
import { PLATFORMS } from "@/lib/studio/platforms";
import { buildSampleProject, SAMPLE_PREVIEW } from "@/lib/studio/demo-data";
import { clearUpload, deleteProject, finishSample, generateFromUpload, renameProject, selectSample, setProjectFilter, setUpload, useStudio } from "@/lib/studio/store";
import type { Project } from "@/lib/studio/types";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ProjectDetail, fmtLong } from "./ProjectDetail";
import { Badge, Btn, Drawer, Icon, Panel, Segmented, toast } from "./ui";

/** Five stages. Together they last as long as the previous eight did, so the simulation behaves the same. */
const STAGES: { label: MessageKey; detail: MessageKey; ms: number }[] = [
  { label: "dashboard.stage.upload.label", detail: "dashboard.stage.upload.detail", ms: 700 },
  { label: "dashboard.stage.analyze.label", detail: "dashboard.stage.analyze.detail", ms: 1600 },
  { label: "dashboard.stage.find.label", detail: "dashboard.stage.find.detail", ms: 2800 },
  { label: "dashboard.stage.generate.label", detail: "dashboard.stage.generate.detail", ms: 2400 },
  { label: "dashboard.stage.ready.label", detail: "dashboard.stage.ready.detail", ms: 1600 },
];
const TOTAL = STAGES.reduce((n, s) => n + s.ms, 0);
const sampleDuration = 1880;
const compact = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : String(n));
const FRAMES = ["scene-vlogger", "podcast", "ed-interview", "scene-presenter", "gaming", "wall-teacher", "scene-sofa-trio", "scene-lifestyle"];
/** Technical file-format names; these are not translated. */
const FORMATS = ["MP4", "MOV", "WebM", "MKV", "AVI"];
/** A still from the video, drawn in the browser. It stays null if the browser cannot read a frame. */
function useThumb(url: string | null, at = 1.5) {
  const [t, setT] = useState<{ url: string; img: string | null } | null>(null);
  useEffect(() => {
    if (!url) return;
    let live = true;
    void captureFrame(url, at).then((img) => { if (live) setT({ url, img }); });
    return () => { live = false; };
  }, [url, at]);
  return t && t.url === url ? t.img : null;
}

/** What the simulated analysis "finds", in the order it finds it. Titles, categories and scores are made up. */
const FOUND: [MessageKey, string, number][] = [["dashboard.found.opening", "Hook", 94], ["dashboard.found.claim", "Insight", 91], ["dashboard.found.story", "Story", 89], ["dashboard.found.tip", "Tip", 87], ["dashboard.found.funny", "Funny", 84], ["dashboard.found.takeaway", "Takeaway", 92], ["dashboard.found.opinion", "Insight", 86], ["dashboard.found.closing", "Emotional", 83]];
const ring = "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-hm-bg";

export function CreateView() {
  const { t, tm } = useT();
  const s = useStudio();
  const { user } = useAuth();
  const router = useRouter();
  const reduced = useReducedMotion();
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<{ name: string; p: number; size: number; url: string } | null>(null);
  const loadThumb = useThumb(loading?.url ?? null);
  const [run, setRun] = useState<{ t: number } | null>(null);
  const [opts, setOpts] = useState<GenOpts>({ count: 6, length: "medium" });

  const take = useCallback(async (file: File | undefined) => {
    if (!file) return;
    const bad = validateFile(file);
    if (bad) return setError(bad);
    setError(null);
    const url = URL.createObjectURL(file);
    // A short loading animation. The file is not being sent anywhere; it is only opened by the browser.
    const dur = Math.min(2600, 700 + (file.size / 1073741824) * 2400);
    const t0 = performance.now();
    setLoading({ name: file.name, p: 0, size: file.size, url });
    const meta = readVideoMeta(url);
    let id = 0;
    await new Promise<void>((done) => {
      const step = () => {
        const p = Math.min(1, (performance.now() - t0) / dur);
        setLoading({ name: file.name, p, size: file.size, url });
        if (p < 1) id = requestAnimationFrame(step);
        else done();
      };
      id = requestAnimationFrame(step);
    });
    cancelAnimationFrame(id);
    try {
      setUpload(file, url, await meta);
    } catch (e) {
      URL.revokeObjectURL(url);
      setError(e instanceof Error ? e.message : t("dashboard.err.openFailed"));
    }
    setLoading(null);
  }, [t]);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return setError(t("dashboard.err.dropFile"));
    if (files.length > 1) toast(t("dashboard.toast.multipleFiles"));
    void take(files[0]);
  };

  const optsRef = useRef(opts);
  useEffect(() => {
    optsRef.current = opts;
  }, [opts]);
  const tRef = useRef(t);
  useEffect(() => {
    tRef.current = t;
  }, [t]);
  const kindRef = useRef<string | null>(null);
  useEffect(() => {
    kindRef.current = s.source?.kind ?? null;
  }, [s.source]);

  // The simulated analysis clock.
  useEffect(() => {
    if (!run) return;
    const t0 = performance.now() - run.t;
    const id = window.setInterval(() => {
      const t = performance.now() - t0;
      if (t >= TOTAL) {
        window.clearInterval(id);
        setRun(null);
        if (kindRef.current === "upload") generateFromUpload(optsRef.current);
        else finishSample();
        toast(tRef.current("dashboard.toast.clipsReady"));
        router.push("/app/clips");
      } else setRun({ t });
    }, 80);
    return () => window.clearInterval(id);
    // the clock restarts only when a run starts or stops
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run === null]);

  const src = s.source;
  const upThumb = useThumb(src?.kind === "upload" ? s.uploadUrl : null);
  const previewUrl = src?.kind === "upload" ? s.uploadUrl : src?.kind === "sample" ? SAMPLE_PREVIEW : null;
  const pick = () => input.current?.click();

  if (run && src) return <Processing t={run.t} source={src.name} previewUrl={previewUrl} onCancel={() => setRun(null)} reduced={reduced} sample={src.kind === "sample"} duration={src.kind === "upload" ? src.duration : sampleDuration} />;

  if (!s.ready) return <Skeleton />;

  const first = user?.name ? user.name.split(" ")[0] : t("dashboard.greeting.fallbackName");
  const hour = new Date().getHours();
  const greet = t(hour < 12 ? "dashboard.greeting.morning" : hour < 18 ? "dashboard.greeting.afternoon" : "dashboard.greeting.evening", { name: first });
  const needsAnalysis = Boolean(src);
  const scheduled = s.posts.filter((p) => p.status === "scheduled").length;
  const startNew = () => pick();
  const toCreate = () => document.getElementById("create")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });

  return (
    <div className="lp-rise flex flex-col gap-14">
      <input ref={input} type="file" accept={ACCEPT} hidden onChange={(e) => { void take(e.target.files?.[0]); e.target.value = ""; }} />

      <header className="flex flex-col gap-6 min-[1000px]:flex-row min-[1000px]:items-end min-[1000px]:justify-between">
        <div className="min-w-0">
          <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{greet}</p>
          <h1 className="m-0 mt-3 text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance">{t("dashboard.hero.titleBefore")} <span className="text-lp-sky">{t("dashboard.hero.titleHighlight")}</span></h1>
          <p className="m-0 mt-3 max-w-[36rem] text-[16px] leading-relaxed text-lp-text2/80">{t("dashboard.hero.subtitle")}</p>
          <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label={t("dashboard.summary.label")}>
            {([[s.projects.length + (s.source ? 1 : 0), "dashboard.stat.projects"], [s.clips.length, "dashboard.stat.clips"], [scheduled, "dashboard.stat.scheduled"]] as [number, MessageKey][]).map(([n, l]) => (
              <li key={l} className="inline-flex items-baseline gap-2 rounded-full bg-hm-card px-4 py-2 ring-1 ring-lp-line"><span className="font-lp text-[18px] leading-none font-semibold">{n}</span><span className="font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t(l)}</span></li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3">
          <Btn variant="lime" size="lg" icon="plus" onClick={startNew}>{t("dashboard.action.createProject")}</Btn>
          <Btn variant="ghost" size="lg" icon="film" onClick={() => { selectSample(); setError(null); window.setTimeout(toCreate, 60); }}>{t("dashboard.action.useSample")}</Btn>
        </div>
      </header>

      <section id="create" aria-label={t("dashboard.upload.sectionLabel")} className="scroll-mt-24">
        {!src && !loading && (
          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={onDrop}
            className={`relative isolate flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl border bg-hm-card px-6 py-14 text-center shadow-[0_40px_90px_-50px_rgb(0_0_0/0.9)] transition-[border-color,box-shadow,transform] duration-300 motion-reduce:transition-none min-[768px]:min-h-[440px] ${drag ? "scale-[1.01] border-lp-blue2" : "border-lp-line"}`}
          >
            <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[46%] overflow-hidden opacity-[0.2] [mask-image:linear-gradient(180deg,#000,transparent)]">
              <div className="lp-marquee flex w-max gap-3 pt-5">{[...FRAMES, ...FRAMES].map((f, i) => <img key={i} src={poster(f)} alt="" loading="lazy" className="aspect-video h-28 flex-none rounded-lg object-cover grayscale" />)}</div>
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_100%,rgb(255_255_255/0.05),transparent)]" />
            {!reduced && <div aria-hidden="true" className="lp-scan absolute inset-y-0 left-0 -z-10 w-[16%] bg-gradient-to-r from-transparent via-lp-blue2/15 to-transparent" />}
            <div aria-hidden="true" className={`absolute inset-5 -z-10 rounded-2xl border border-dashed transition-colors duration-300 ${drag ? "border-lp-blue2" : "border-hm-ink/15"}`} />
            <span className={`grid size-[72px] place-items-center rounded-2xl bg-lp-blue text-hm-bg transition-transform duration-300 motion-reduce:transition-none ${drag ? "-translate-y-1.5 scale-110" : ""}`}><Icon name="upload" className="size-8" /></span>
            <h2 className="m-0 mt-6 text-[clamp(1.5rem,3vw,2.2rem)] font-semibold tracking-[-0.03em]">{t(drag ? "dashboard.upload.release" : "dashboard.upload.title")}</h2>
            <p className="m-0 mt-2 max-w-[30rem] text-[15px] leading-relaxed text-lp-text2/75">{t("dashboard.upload.body")}</p>
            <div className="mt-7 flex flex-col items-center gap-3 min-[520px]:flex-row">
              <Btn variant="lime" size="lg" icon="upload" onClick={pick} className="min-w-[190px]">{t("dashboard.upload.button")}</Btn>
              <Btn variant="ghost" size="lg" icon="film" onClick={() => { selectSample(); setError(null); }}>{t("dashboard.action.useSample")}</Btn>
            </div>
            <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-1.5 p-0" aria-label={t("dashboard.upload.formats")}>
              {FORMATS.map((f) => <li key={f} className="rounded-md bg-hm-ink/[0.07] px-2 py-1 font-mono text-[10.5px] text-lp-text2">{f}</li>)}
              <li className="rounded-md bg-hm-ink/[0.07] px-2 py-1 font-mono text-[10.5px] text-lp-text2">{t("dashboard.upload.upTo", { size: "4 GB" })}</li>
            </ul>
            <p className="m-0 mt-4 text-[12px] text-lp-muted">{t("dashboard.upload.noLinks")}</p>
            {error && <p role="alert" className="m-0 mt-5 max-w-[30rem] rounded-xl bg-[#ff5b5b]/15 px-4 py-3 text-[13.5px] text-[#ff9b9b]">{tm(error)}</p>}
          </div>
        )}

        {loading && (
          <Panel className="mx-auto max-w-[680px] !p-8">
            <div className="flex items-center gap-4">
              <span className="relative grid h-14 w-24 flex-none place-items-center overflow-hidden rounded-xl bg-lp-blue/15 text-lp-sky ring-1 ring-lp-line">{loadThumb ? <img src={loadThumb} alt="" className="hm-rise size-full object-cover" style={{ animationDuration: "0.4s" }} /> : <Icon name="film" />}</span>
              <div className="min-w-0 flex-1"><p className="m-0 truncate text-[15px] font-medium">{loading.name}</p><p className="m-0 mt-0.5 font-mono text-[12px] text-lp-muted">{t("dashboard.loading.progress", { done: fmtSize(Math.round(loading.size * loading.p)), total: fmtSize(loading.size) })}</p><p className="m-0 mt-0.5 text-[12.5px] text-lp-muted">{t("dashboard.loading.note")}</p></div>
              <span className="font-mono text-[13px] text-lp-text2">{Math.round(loading.p * 100)}%</span>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-hm-ink/10" role="progressbar" aria-label={t("dashboard.loading.progressLabel")} aria-valuenow={Math.round(loading.p * 100)} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-lp-blue2" style={{ width: `${loading.p * 100}%` }} />
            </div>
          </Panel>
        )}

        {src && !loading && (
          <div className="grid gap-5 min-[1100px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="min-w-0 overflow-hidden rounded-2xl bg-hm-card ring-1 ring-lp-line">
              <div className="relative aspect-video bg-black">
                {previewUrl ? <video key={previewUrl} src={previewUrl} controls playsInline preload="metadata" className="absolute inset-0 size-full object-contain" aria-label={t("dashboard.source.previewLabel")} /> : (
                  <div className="absolute inset-0 grid place-items-center p-6 text-center text-[13.5px] text-lp-text2/70">{t("dashboard.source.notLoaded")}</div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 p-4">
                <Badge tone="lime">{t(src.kind === "upload" ? "dashboard.source.badgeUpload" : "dashboard.source.badgeSample")}</Badge>
                <p className="m-0 min-w-0 flex-1 truncate text-[15px] font-medium">{src.name}</p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <Panel title={t("dashboard.details.title")}>
                {src.kind === "upload" && (
                  <div className="mb-3 flex items-center gap-3 rounded-xl bg-hm-ink/[0.05] p-2.5">
                    <span className="relative grid h-14 w-24 flex-none place-items-center overflow-hidden rounded-lg bg-black ring-1 ring-lp-line">{upThumb ? <img src={upThumb} alt="" className="size-full object-cover" /> : <Icon name="film" className="size-5 text-lp-muted" />}</span>
                    <span className="min-w-0"><span className="block truncate text-[14px] font-medium">{src.name}</span><span className="block font-mono text-[11px] text-lp-muted">{(src.name.split(".").pop() ?? "video").toUpperCase()} / {fmtTime(src.duration)} / {fmtSize(src.size)}</span></span>
                  </div>
                )}
                <dl className="m-0 grid grid-cols-2 gap-2.5">
                  {(src.kind === "upload"
                    ? [["dashboard.details.size", fmtSize(src.size)], ["dashboard.details.length", fmtTime(src.duration)], ["dashboard.details.resolution", `${src.width} x ${src.height}`], ["dashboard.details.location", t("dashboard.details.thisBrowser")]]
                    : [["dashboard.details.size", t("dashboard.details.bundled")], ["dashboard.details.length", t("dashboard.details.condensed")], ["dashboard.details.resolution", "720p"], ["dashboard.details.location", t("dashboard.details.thisWebsite")]]
                  ).map(([k, v]) => (
                    <div key={k} className="min-w-0 rounded-xl bg-hm-ink/[0.05] p-3"><dt className="font-mono text-[10.5px] tracking-wide [overflow-wrap:anywhere] text-lp-muted uppercase">{t(k as MessageKey)}</dt><dd className="m-0 mt-1 text-[14.5px] font-medium [overflow-wrap:anywhere]">{v}</dd></div>
                  ))}
                </dl>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn size="sm" variant="ghost" icon="retry" onClick={pick}>{t("dashboard.details.replace")}</Btn>
                  <Btn size="sm" variant="danger" icon="trash" onClick={() => { clearUpload(); setError(null); }}>{t("dashboard.details.remove")}</Btn>
                </div>
              </Panel>

              {src.kind === "upload" && (
                <Panel title={t("dashboard.options.title")} hint={t("dashboard.options.hint")}>
                  <div className="flex flex-col gap-3">
                    <Segmented label={t("dashboard.options.countLabel")} value={String(opts.count)} onChange={(v) => setOpts({ ...opts, count: Number(v) })} options={[{ value: "4", label: t("dashboard.options.count", { n: 4 }) }, { value: "6", label: t("dashboard.options.count", { n: 6 }) }, { value: "8", label: t("dashboard.options.count", { n: 8 }) }]} />
                    <Segmented label={t("dashboard.options.lengthLabel")} value={opts.length} onChange={(v) => setOpts({ ...opts, length: v })} options={[{ value: "short", label: t("dashboard.options.short") }, { value: "medium", label: t("dashboard.options.medium") }, { value: "long", label: t("dashboard.options.long") }]} />
                  </div>
                </Panel>
              )}

              <Btn variant="lime" size="lg" icon="sparkles" disabled={!previewUrl && src.kind === "upload"} onClick={() => setRun({ t: 0 })} className="w-full">{t("dashboard.analyze.button")}</Btn>
              <p className="m-0 text-center text-[12px] text-lp-muted">{t("dashboard.analyze.note")}</p>
            </div>
          </div>
        )}
      </section>

      <Workflow hasSource={Boolean(src) || s.projects.length > 0} hasClips={s.clips.length > 0} reviewed={s.selection.length > 0 || s.posts.length > 0} published={s.posts.length > 0} />

      <Actions needsAnalysis={needsAnalysis} onGenerate={() => (needsAnalysis ? setRun({ t: 0 }) : startNew())} topId={[...s.clips].sort((a, b) => b.score - a.score)[0]?.id} clips={s.clips.length} scheduled={scheduled} />

      <Projects onUpload={pick} onAnalyze={() => src && setRun({ t: 0 })} onSample={() => { selectSample(); setError(null); window.setTimeout(toCreate, 60); }} thumb={upThumb} />

      <RecentClips onUpload={pick} onSample={() => { selectSample(); setError(null); window.setTimeout(toCreate, 60); }} />

      <Activity />
    </div>
  );
}

const hrefBtn = `inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-2 py-1.5 text-center bg-lp-blue text-[14px] font-semibold text-hm-bg transition-[background-color,transform] duration-200 hover:bg-lp-blue2 active:scale-[0.98] ${ring}`;

/** Loading placeholder while the saved demo data is read. */
function Skeleton() {
  const { t } = useT();
  return (
    <div aria-busy="true" aria-label={t("dashboard.skeleton.label")} className="flex animate-pulse flex-col gap-10 motion-reduce:animate-none">
      <div className="h-24 max-w-[34rem] rounded-2xl bg-hm-card" />
      <div className="h-[380px] rounded-3xl bg-hm-card" />
      <div className="grid gap-3 min-[900px]:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl bg-hm-card" />)}</div>
    </div>
  );
}

/** Where the project stands: each step is done only when your own data says so. */
function Workflow({ hasSource, hasClips, reviewed, published }: { hasSource: boolean; hasClips: boolean; reviewed: boolean; published: boolean }) {
  const { t } = useT();
  const steps: { label: MessageKey; text: MessageKey; done: boolean; href: string; icon: string }[] = [
    { label: "dashboard.workflow.add.label", text: "dashboard.workflow.add.text", done: hasSource, href: "#create", icon: "upload" },
    { label: "dashboard.workflow.analyze.label", text: "dashboard.workflow.analyze.text", done: hasClips, href: "#create", icon: "sparkles" },
    { label: "dashboard.workflow.review.label", text: "dashboard.workflow.review.text", done: reviewed, href: "/app/clips", icon: "scissors" },
    { label: "dashboard.workflow.publish.label", text: "dashboard.workflow.publish.text", done: published, href: "/app/publish", icon: "send" },
  ];
  const now = steps.findIndex((x) => !x.done);
  return (
    <section aria-labelledby="wf-h">
      <h2 id="wf-h" className="m-0 mb-4 text-[18px] font-semibold tracking-tight">{t("dashboard.workflow.title")}</h2>
      <ol className="m-0 grid list-none gap-3 p-0 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
        {steps.map((st, i) => {
          const cur = i === now;
          const body = (
            <>
              <span className={`grid size-10 flex-none place-items-center rounded-xl transition-colors duration-300 ${st.done ? "bg-lp-blue text-hm-bg" : cur ? "bg-lp-blue2/20 text-lp-sky ring-1 ring-lp-blue2" : "bg-hm-ink/[0.07] text-lp-muted"}`}><Icon name={st.done ? "check" : st.icon} className="size-5" /></span>
              <span className="min-w-0"><span className="block font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t(st.done ? "dashboard.workflow.stepDone" : cur ? "dashboard.workflow.stepNext" : "dashboard.workflow.step", { n: i + 1 })}</span><span className="mt-0.5 block text-[14.5px] font-semibold">{t(st.label)}</span><span className="block text-[12.5px] leading-snug text-lp-muted">{t(st.text)}</span></span>
            </>
          );
          const cls = `flex items-start gap-3.5 rounded-2xl bg-hm-card p-4 ring-1 transition-[background-color,box-shadow] duration-300 ${cur ? "ring-lp-blue2" : "ring-lp-line"} ${ring}`;
          return (
            <li key={st.label}>
              {st.href.startsWith("#") ? <a href={st.href} className={`${cls} hover:bg-hm-bg2`}>{body}</a> : <Link href={st.href} className={`${cls} hover:bg-hm-bg2`}>{body}</Link>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** The four things people come here to do. */
function Actions({ needsAnalysis, onGenerate, topId, clips, scheduled }: { needsAnalysis: boolean; onGenerate: () => void; topId?: string; clips: number; scheduled: number }) {
  const { t } = useT();
  const tile = `group flex items-center gap-3.5 rounded-2xl bg-hm-card p-4 text-left ring-1 ring-lp-line transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-hm-bg2 hover:ring-lp-ink/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${ring}`;
  const icon = (n: string) => <span className="grid size-11 flex-none place-items-center rounded-xl bg-hm-ink/[0.07] text-lp-sky transition-colors duration-300 group-hover:bg-lp-blue group-hover:text-hm-bg"><Icon name={n} className="size-5" /></span>;
  const txt = (title: string, d: string) => <span className="min-w-0"><span className="block text-[14.5px] font-semibold">{title}</span><span className="block text-[12.5px] text-lp-muted">{d}</span></span>;
  return (
    <section aria-labelledby="qa">
      <h2 id="qa" className="m-0 mb-4 text-[18px] font-semibold tracking-tight">{t("dashboard.quick.title")}</h2>
      <div className="grid gap-3 min-[560px]:grid-cols-2 min-[1100px]:grid-cols-4">
        <button type="button" onClick={onGenerate} className={tile}>{icon("sparkles")}{txt(t("dashboard.quick.generate"), t(needsAnalysis ? "dashboard.quick.generateAnalyze" : "dashboard.quick.generateNew"))}</button>
        <Link href={topId ? `/app/clips/${topId}` : "/app/clips"} className={tile}>{icon("scissors")}{txt(t("dashboard.quick.edit"), t(topId ? "dashboard.quick.editTop" : "dashboard.quick.editNone"))}</Link>
        <Link href="/app/clips" className={tile}>{icon("film")}{txt(t("dashboard.quick.review"), clips ? t("dashboard.quick.reviewReady", { count: clips }) : t("dashboard.quick.reviewNone"))}</Link>
        <Link href="/app/publish" className={tile}>{icon("calendar")}{txt(t("dashboard.quick.schedule"), scheduled ? t("dashboard.quick.scheduleCount", { count: scheduled }) : t("dashboard.quick.scheduleNone"))}</Link>
      </div>
    </section>
  );
}

/** One card per project in the workspace, plus a card for the video that is waiting to be analysed. Open, review the analysis, rename or delete. */
function Projects({ onUpload, onAnalyze, onSample, thumb }: { onUpload: () => void; onAnalyze: () => void; onSample: () => void; thumb: string | null }) {
  const { t, tp, locale } = useT();
  const s = useStudio();
  const router = useRouter();
  const [renaming, setRenaming] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [menu, setMenu] = useState<string | null>(null);
  const [detail, setDetail] = useState<string | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const down = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setMenu(null);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [menu]);

  const src = s.source;
  const open = (p: Project) => { setProjectFilter(p.id); router.push("/app/clips"); };
  const commit = (p: Project) => {
    if (draft.trim() && draft.trim() !== p.name) { renameProject(p.id, draft); toast(t("dashboard.toast.renamed")); }
    setRenaming(null);
  };
  const detailProject = s.projects.find((p) => p.id === detail);
  const item = "flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[13.5px] text-lp-text2 hover:bg-hm-ink/[0.07] hover:text-hm-ink";
  const draftImg = src?.kind === "sample" ? poster("ed-interview") : thumb;

  return (
    <section id="projects" aria-labelledby="pj-h" className="scroll-mt-24">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="pj-h" className="m-0 text-[18px] font-semibold tracking-tight">{t("dashboard.projects.title")}</h2>
        {s.clips.length > 0 && <Link href="/app/clips" onClick={() => setProjectFilter("all")} className={`rounded text-[13.5px] font-medium text-lp-sky hover:underline ${ring}`}>{t("dashboard.projects.allClips")}</Link>}
      </div>

      {s.projects.length === 0 && !src ? (
        <div className="relative overflow-hidden rounded-2xl bg-hm-card px-6 py-14 text-center ring-1 ring-lp-line">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,rgb(255_255_255/0.05),transparent)]" />
          <div aria-hidden="true" className="relative mx-auto flex h-28 w-[260px] items-end justify-center">
            {["scene-vlogger", "podcast", "ed-interview"].map((f, i) => (
              <span key={f} className="absolute aspect-[9/16] w-[72px] overflow-hidden rounded-xl bg-black ring-1 ring-lp-line" style={{ transform: `translateX(${(i - 1) * 62}px) rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -8 : 4}px)`, zIndex: i === 1 ? 2 : 1 }}><img src={poster(f)} alt="" className="size-full object-cover opacity-80" /></span>
            ))}
          </div>
          <h3 className="relative m-0 mt-5 text-[20px] font-semibold tracking-tight">{t("dashboard.projects.emptyTitle")}</h3>
          <p className="relative mx-auto m-0 mt-2 max-w-[26rem] text-[14.5px] leading-relaxed text-lp-text2/75">{t("dashboard.projects.emptyBody")}</p>
          <div className="relative mt-6 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row">
            <Btn variant="lime" size="lg" icon="upload" onClick={onUpload}>{t("dashboard.projects.emptyUpload")}</Btn>
            <Btn variant="ghost" size="lg" onClick={onSample}>{t("dashboard.action.useSample")}</Btn>
          </div>
          <p className="relative m-0 mt-4 text-[12.5px] text-lp-muted">{t("dashboard.projects.emptyRestore")}</p>
        </div>
      ) : (
        <div className="grid gap-4 min-[760px]:grid-cols-2 min-[1100px]:grid-cols-3">
          {src && (
            <article className="flex flex-col overflow-hidden rounded-2xl bg-hm-card ring-1 ring-lp-line">
              <div className="relative aspect-video bg-hm-bg2">
                {draftImg ? <img src={draftImg} alt="" className="size-full object-cover" /> : <span className="absolute inset-0 grid place-items-center text-lp-muted"><Icon name="film" className="size-9" /></span>}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3"><Badge>{t("dashboard.projects.notAnalyzed")}</Badge></span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="m-0 truncate text-[15.5px] font-semibold" title={src.name}>{src.name}</h3>
                <p className="m-0 mt-1 text-[12.5px] text-lp-muted">{t(src.kind === "upload" ? "dashboard.projects.waitingUpload" : "dashboard.projects.waitingSample")}</p>
                <div className="mt-auto flex gap-2 pt-4"><Btn variant="lime" icon="sparkles" onClick={onAnalyze} className="flex-1 !rounded-lg">{t("dashboard.analyze.button")}</Btn><Btn variant="danger" aria-label={t("dashboard.projects.removeVideo")} onClick={() => { clearUpload(); toast(t("dashboard.toast.videoRemoved")); }}><Icon name="trash" className="size-4" /></Btn></div>
              </div>
            </article>
          )}

          {s.projects.map((p) => {
            const mine = s.clips.filter((c) => c.projectId === p.id);
            const avg = mine.length ? Math.round(mine.reduce((n, c) => n + c.score, 0) / mine.length) : 0;
            const posted = s.posts.filter((x) => x.projectId === p.id && x.status === "published").length;
            const next = s.posts.filter((x) => x.projectId === p.id && x.status === "scheduled").length;
            const date = new Date(p.createdAt).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" });
            return (
              <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl bg-hm-card ring-1 ring-lp-line transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:ring-lp-ink/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="relative aspect-video bg-hm-bg2">
                  {p.cover ? <img src={p.cover} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" /> : <span className="absolute inset-0 grid place-items-center text-lp-muted"><Icon name="film" className="size-9" /></span>}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3"><Badge tone="lime">{t("dashboard.projects.ready")}</Badge></span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-black/60 px-2 py-1 font-mono text-[11px]">{fmtLong(p.duration)}</span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start gap-2">
                    <div className="min-w-0 flex-1">
                      {renaming === p.id ? (
                        <input autoFocus aria-label={t("dashboard.projects.nameLabel")} value={draft} maxLength={80} onChange={(e) => setDraft(e.target.value)} onBlur={() => commit(p)} onKeyDown={(e) => { if (e.key === "Enter") commit(p); if (e.key === "Escape") setRenaming(null); }} className="h-9 w-full rounded-lg bg-hm-ink/[0.08] px-2.5 text-[15px] font-semibold ring-1 ring-lp-blue2 outline-none" />
                      ) : (
                        <h3 className="m-0 line-clamp-2 text-[15.5px] leading-snug font-semibold" title={p.name}>{p.name}</h3>
                      )}
                      <p className="m-0 mt-1 text-[12.5px] text-lp-muted">{t(p.kind === "upload" ? "dashboard.projects.metaUpload" : "dashboard.projects.metaSample", { date })}</p>
                    </div>
                    <div ref={menu === p.id ? wrap : undefined} className="relative">
                      <button type="button" aria-label={t("dashboard.projects.optionsFor", { name: p.name })} aria-haspopup="menu" aria-expanded={menu === p.id} onClick={() => setMenu(menu === p.id ? null : p.id)} className={`grid size-9 cursor-pointer place-items-center rounded-lg text-lp-muted transition-colors hover:bg-hm-ink/[0.08] hover:text-hm-ink ${ring}`}><Icon name="drag" className="size-4" /></button>
                      {menu === p.id && (
                        <div role="menu" className="absolute top-full right-0 z-10 mt-1 w-max min-w-52 max-w-[16rem] rounded-xl border border-lp-line bg-hm-bg2 p-1.5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)]">
                          <button role="menuitem" type="button" onClick={() => { setMenu(null); open(p); }} className={item}>{t("dashboard.projects.menuOpenClips")}</button>
                          <button role="menuitem" type="button" onClick={() => { setMenu(null); setDetail(p.id); }} className={item}>{t("dashboard.projects.menuViewAnalysis")}</button>
                          <button role="menuitem" type="button" onClick={() => { setMenu(null); setDraft(p.name); setRenaming(p.id); }} className={item}>{t("dashboard.projects.menuRename")}</button>
                          <button role="menuitem" type="button" onClick={() => { setMenu(null); onUpload(); }} className={item}>{t("dashboard.projects.menuAddVideo")}</button>
                          <button role="menuitem" type="button" onClick={() => { setMenu(null); if (window.confirm(tp("dashboard.projects.confirmDelete", mine.length, { name: p.name }))) { deleteProject(p.id); toast(t("dashboard.toast.projectDeleted")); } }} className={`${item} !text-[#ff9b9b] hover:!bg-[#ff5b5b]/10`}>{t("dashboard.projects.menuDelete")}</button>
                        </div>
                      )}
                    </div>
                  </div>
                  <dl className="m-0 mt-4 grid grid-cols-4 gap-2 text-center">
                    {([[mine.length, "dashboard.stat.clips"], [avg || "-", "dashboard.stat.avgScore"], [posted, "dashboard.stat.posted"], [next, "dashboard.stat.queued"]] as [string | number, MessageKey][]).map(([n, l]) => (
                      <div key={l} className="min-w-0 rounded-lg bg-hm-ink/[0.05] px-0.5 py-2"><dd className="m-0 text-[14px] font-semibold">{n}</dd><dt className="font-mono text-[9px] leading-tight tracking-wide [overflow-wrap:anywhere] text-lp-muted uppercase">{t(l)}</dt></div>
                    ))}
                  </dl>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button type="button" onClick={() => open(p)} className={hrefBtn}><Icon name="film" className="size-4" />{t("dashboard.projects.openProject")}</button>
                    <Btn variant="ghost" icon="sparkles" onClick={() => setDetail(p.id)} className="!min-h-11 !h-auto !rounded-lg !whitespace-normal">{t("dashboard.projects.analysis")}</Btn>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <Drawer open={Boolean(detailProject)} onClose={() => setDetail(null)} title={t("dashboard.projects.drawerTitle")}>{detailProject && <ProjectDetail project={detailProject} onClose={() => setDetail(null)} />}</Drawer>
    </section>
  );
}

/** The newest clips, each opening in the editor. */
function RecentClips({ onUpload, onSample }: { onUpload: () => void; onSample: () => void }) {
  const { t } = useT();
  const s = useStudio();
  const recent = [...s.clips].sort((a, b) => b.createdAt - a.createdAt).slice(0, 8);
  const projectName = (id?: string) => s.projects.find((p) => p.id === id)?.name;
  return (
    <section aria-labelledby="rc-h">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="rc-h" className="m-0 text-[18px] font-semibold tracking-tight">{t("dashboard.recent.title")}</h2>
        {s.clips.length > 0 && <Link href="/app/clips" className={`rounded text-[13.5px] font-medium text-lp-sky hover:underline ${ring}`}>{t("dashboard.recent.viewAll")}</Link>}
      </div>
      {recent.length === 0 ? (
        <div className="rounded-2xl bg-hm-card px-6 py-10 text-center ring-1 ring-lp-line">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-hm-ink/[0.07] text-lp-sky"><Icon name="film" className="size-6" /></span>
          <p className="m-0 mt-4 text-[16px] font-semibold">{t("dashboard.recent.emptyTitle")}</p>
          <p className="m-0 mt-1.5 text-[14px] text-lp-muted">{t("dashboard.recent.emptyBody")}</p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row"><Btn variant="lime" icon="upload" onClick={onUpload}>{t("dashboard.recent.upload")}</Btn><Btn variant="ghost" onClick={onSample}>{t("dashboard.recent.useSample")}</Btn></div>
        </div>
      ) : (
        <ul className="-mx-4 m-0 flex snap-x list-none gap-3 overflow-x-auto px-4 pb-2 [&::-webkit-scrollbar]:hidden min-[768px]:mx-0 min-[768px]:px-0">
          {recent.map((c) => {
            const img = c.thumb ?? c.poster;
            return (
              <li key={c.id} className="w-[170px] flex-none snap-start min-[768px]:w-[190px]">
                <Link href={`/app/clips/${c.id}`} className={`group block overflow-hidden rounded-2xl bg-hm-card ring-1 ring-lp-line transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:ring-lp-ink/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${ring}`}>
                  <div className="relative aspect-[3/4] bg-black">
                    {img ? <img src={img} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" /> : <span className="absolute inset-0 grid place-items-center text-lp-muted"><Icon name="film" className="size-7" /></span>}
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute top-2 left-2 rounded-md bg-black/60 px-1.5 py-0.5 font-mono text-[10.5px]">{c.aspect}</span>
                    <span className="absolute right-2 bottom-2 rounded-md bg-black/60 px-1.5 py-0.5 font-mono text-[10.5px]">{fmtTime(c.end - c.start)}</span>
                  </div>
                  <div className="p-3"><p className="m-0 line-clamp-2 text-[13px] leading-snug font-medium">{c.title}</p><p className="m-0 mt-1 font-mono text-[10.5px] text-lp-muted">{t("dashboard.recent.meta", { category: t(`category.${c.category}`), score: c.score })}</p>{projectName(c.projectId) && <p className="m-0 mt-1 truncate text-[11px] text-lp-muted/80">{projectName(c.projectId)}</p>}</div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/** Counts of the simulated posts, what is coming up next and what went out most recently. */
function Activity() {
  const { t, locale } = useT();
  const s = useStudio();
  const counts = useMemo(() => ({ scheduled: s.posts.filter((p) => p.status === "scheduled").length, published: s.posts.filter((p) => p.status === "published").length, failed: s.posts.filter((p) => p.status === "failed").length }), [s.posts]);
  const upcoming = useMemo(() => s.posts.filter((p) => p.status === "scheduled").sort((a, b) => a.at - b.at).slice(0, 4), [s.posts]);
  const recent = useMemo(() => s.posts.filter((p) => p.status === "published").sort((a, b) => b.at - a.at).slice(0, 4), [s.posts]);
  const when = (at: number) => new Date(at).toLocaleString(locale, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const row = (p: (typeof s.posts)[number], tail: string) => {
    const img = p.thumbUrl ?? p.snap.thumb ?? p.snap.poster;
    return (
      <li key={p.id} className="flex items-center gap-3 rounded-xl bg-hm-ink/[0.05] p-2.5">
        <span className="relative h-12 w-9 flex-none overflow-hidden rounded-lg bg-black">{img && <img src={img} alt="" className="size-full object-cover" />}</span>
        <span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-medium">{p.title || p.clipTitle}</span><span className="block truncate font-mono text-[10.5px] text-lp-muted">{PLATFORMS[p.platform].short} / {tail}</span></span>
      </li>
    );
  };
  return (
    <section aria-labelledby="pa-h">
      <h2 id="pa-h" className="m-0 mb-4 text-[18px] font-semibold tracking-tight">{t("dashboard.activity.title")}</h2>
      {s.posts.length === 0 ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-hm-card p-5 ring-1 ring-lp-line min-[640px]:flex-row min-[640px]:items-center">
          <div><p className="m-0 text-[15px] font-semibold">{t("dashboard.activity.emptyTitle")}</p><p className="m-0 mt-1 text-[13.5px] text-lp-muted">{t("dashboard.activity.emptyBody")}</p></div>
          <Link href="/app/publish" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-1.5 text-[14px] font-medium ring-1 ring-lp-ink/25 transition-colors hover:bg-hm-ink/[0.07]">{t("dashboard.activity.openPublishing")}</Link>
        </div>
      ) : (
        <>
          <div className="grid gap-3 min-[640px]:grid-cols-3">
            {([["dashboard.activity.scheduled", counts.scheduled, "/app/calendar", "calendar"], ["dashboard.activity.published", counts.published, "/app/history", "check"], ["dashboard.activity.failed", counts.failed, "/app/history", "alert"]] as [MessageKey, number, string, string][]).map(([l, n, h, i]) => (
              <Link key={l} href={h} className={`group rounded-2xl bg-hm-card p-5 ring-1 ring-lp-line transition-colors hover:bg-hm-bg2 ${ring}`}>
                <Icon name={i} className="size-5 text-lp-sky" />
                <p className="m-0 mt-3 font-lp text-[28px] leading-none font-semibold">{n}</p>
                <p className="m-0 mt-1.5 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t(l)}</p>
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 min-[900px]:grid-cols-2">
            <div className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><h3 className="m-0 text-[14.5px] font-semibold">{t("dashboard.activity.upNext")}</h3><Link href="/app/calendar" className={`rounded text-[12.5px] font-medium text-lp-sky hover:underline ${ring}`}>{t("dashboard.activity.calendar")}</Link></div>
              {upcoming.length ? <ul className="m-0 flex list-none flex-col gap-2 p-0">{upcoming.map((p) => row(p, when(p.at)))}</ul> : <p className="m-0 text-[13px] text-lp-muted">{t("dashboard.activity.nothingScheduled")}</p>}
            </div>
            <div className="rounded-2xl bg-hm-card p-4 ring-1 ring-lp-line">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><h3 className="m-0 text-[14.5px] font-semibold">{t("dashboard.activity.recentlyPublished")}</h3><Link href="/app/history" className={`rounded text-[12.5px] font-medium text-lp-sky hover:underline ${ring}`}>{t("dashboard.activity.history")}</Link></div>
              {recent.length ? <ul className="m-0 flex list-none flex-col gap-2 p-0">{recent.map((p) => row(p, p.metrics ? t("dashboard.activity.views", { views: compact(p.metrics.views) }) : when(p.at)))}</ul> : <p className="m-0 text-[13px] text-lp-muted">{t("dashboard.activity.nothingPublished")}</p>}
            </div>
          </div>
        </>
      )}
      <p className="m-0 mt-3 text-[12.5px] text-lp-muted">{t("dashboard.activity.disclaimer")}</p>
    </section>
  );
}

function Processing({ t: elapsed, source, previewUrl, onCancel, reduced, duration, sample }: { t: number; source: string; previewUrl: string | null; onCancel: () => void; reduced: boolean; duration: number; sample: boolean }) {
  const { t, tp } = useT();
  // For the sample video the "found" moments are the sample project's real clips, so the preview matches what you get.
  const sampleProject = useMemo(() => (sample ? buildSampleProject(0) : null), [sample]);
  let acc = 0;
  let idx = STAGES.length - 1;
  let within = 1;
  for (let i = 0; i < STAGES.length; i++) {
    if (elapsed < acc + STAGES[i].ms) {
      idx = i;
      within = (elapsed - acc) / STAGES[i].ms;
      break;
    }
    acc += STAGES[i].ms;
  }
  const pct = Math.min(100, Math.round((elapsed / TOTAL) * 100));
  const moments: [string, string, number, number][] = sampleProject
    ? sampleProject.clips.map((c) => [c.title, c.category, c.score, (c.srcStart ?? 0) / duration])
    : FOUND.map(([title, cat, score], k) => [t(title), cat, score, [0.07, 0.19, 0.31, 0.44, 0.55, 0.68, 0.8, 0.92][k]]);
  const found = idx < 2 ? 0 : Math.min(moments.length, Math.round((idx - 2 + within) * (moments.length / 2.6)));
  const markers = moments.map((m) => m[3]);
  const speakers: [string, number][] = sampleProject ? sampleProject.project.speakers.map((sp) => [sp.name, sp.share]) : [[t("dashboard.processing.speakerN", { n: 1 }), 58], [t("dashboard.processing.speakerN", { n: 2 }), 42]];
  const scan = (elapsed % 3200) / 3200;
  return (
    <div className="lp-rise">
      <header className="mb-6">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{t("dashboard.processing.eyebrow")}</p>
        <h1 className="m-0 mt-2 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.04em]">{t(STAGES[idx].label)}<span className="text-lp-sky">.</span></h1>
        <p className="m-0 mt-2 text-[15px] text-lp-text2/75">{t(STAGES[idx].detail)}</p>
      </header>

      <div className="grid gap-5 min-[1000px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0 overflow-hidden rounded-2xl bg-hm-card ring-1 ring-lp-line">
          <div className="relative aspect-video bg-black">
            {previewUrl ? <video src={previewUrl} muted loop playsInline autoPlay={!reduced} className="absolute inset-0 size-full object-cover opacity-90" aria-hidden="true" /> : <div className="absolute inset-0 bg-hm-bg2" />}
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
            {[["top-3 left-3", "border-t-2 border-l-2"], ["top-3 right-3", "border-t-2 border-r-2"], ["bottom-3 left-3", "border-b-2 border-l-2"], ["bottom-3 right-3", "border-b-2 border-r-2"]].map(([p, b]) => <span key={p} aria-hidden="true" className={`absolute size-5 border-lp-blue2 ${p} ${b}`} />)}
            {!reduced && idx > 0 && idx < 4 && <div aria-hidden="true" className="absolute inset-y-0 w-[3px] bg-lp-blue2 shadow-[0_0_22px_5px_rgb(59_130_246/0.55)]" style={{ left: `${scan * 100}%` }} />}
            <div className="absolute top-3 left-1/2 flex max-w-[92%] -translate-x-1/2 items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-center font-mono text-[11px] backdrop-blur-sm"><span className="hm-glow size-1.5 flex-none rounded-full bg-lp-blue2" />{tp("dashboard.processing.found", found)}</div>
            <span className="absolute bottom-3 left-4 max-w-[60%] truncate font-mono text-[11px] text-hm-ink/80">{source}</span>
            <span className="absolute right-4 bottom-3"><Badge tone="lime">{t("dashboard.processing.simulation")}</Badge></span>
          </div>
          <div className="p-4">
            <div className="relative h-14 overflow-hidden rounded-xl bg-hm-ink/[0.05]">
              <div className="absolute inset-0 flex items-center gap-[3px] px-2" aria-hidden="true">
                {Array.from({ length: 64 }, (_, i) => <span key={i} className="flex-1 rounded-full bg-hm-ink/25" style={{ height: `${Math.round(22 + Math.abs(Math.sin(i * 0.5) * 40 + Math.sin(i * 1.3) * 22))}%` }} />)}
              </div>
              {markers.slice(0, found).map((m) => <span key={m} className="absolute inset-y-1 w-[6%] -translate-x-1/2 rounded-md bg-lp-blue/45 ring-1 ring-lp-blue2" style={{ left: `${m * 100}%` }} />)}
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-lp-muted"><span>0:00</span><span>{fmtTime(duration)}</span></div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Panel>
            <div className="flex items-end justify-between"><p className="m-0 font-mono text-[11px] tracking-wide text-lp-muted uppercase">{t("dashboard.processing.progress")}</p><p className="m-0 font-lp text-[34px] leading-none font-semibold">{pct}<span className="text-[15px] text-lp-muted">%</span></p></div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-hm-ink/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={t("dashboard.processing.progressLabel")}><div className="h-full rounded-full bg-lp-blue2" style={{ width: `${pct}%` }} /></div>
            <ol className="m-0 mt-5 flex list-none flex-col gap-1 p-0" aria-label={t("dashboard.processing.stagesLabel")}>
              {STAGES.map((st, i) => {
                const done = i < idx;
                const cur = i === idx;
                return (
                  <li key={st.label} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-300 ${cur ? "bg-lp-blue/12" : ""}`}>
                    <span className={`grid size-6 flex-none place-items-center rounded-full transition-colors duration-300 ${done ? "bg-lp-blue text-hm-bg" : cur ? "ring-2 ring-lp-blue2" : "ring-1 ring-hm-ink/20"}`}>
                      {done ? <Icon name="check" className="size-3.5" /> : cur && !reduced ? <span className="hm-glow size-2 rounded-full bg-lp-blue2" /> : null}
                    </span>
                    <span className={`text-[14px] ${done ? "text-lp-muted" : cur ? "font-medium" : "text-lp-muted/70"}`}>{t(st.label)}</span>
                  </li>
                );
              })}
            </ol>
          </Panel>
          <Panel title={t("dashboard.processing.detectedTitle")} hint={t("dashboard.processing.detectedHint")}>
            <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t("dashboard.processing.speakers")}</p>
            {idx >= 1 ? (
              <ul className="m-0 mb-4 flex list-none flex-col gap-2 p-0">
                {speakers.map(([n, v]) => (
                  <li key={String(n)} className="hm-rise" style={{ animationDuration: "0.4s" }}>
                    <div className="mb-1 flex justify-between text-[12.5px]"><span>{n}</span><span className="font-mono text-lp-muted">{t("dashboard.processing.talkTime", { percent: v })}</span></div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-hm-ink/10"><div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${idx >= 2 ? v : 0}%` }} /></div>
                  </li>
                ))}
              </ul>
            ) : <p className="m-0 mb-4 text-[13px] text-lp-muted">{t("dashboard.processing.listening")}</p>}
            <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{t("dashboard.processing.highlights", { count: found })}</p>
            {found > 0 ? (
              <ul className="m-0 flex max-h-[240px] list-none flex-col gap-1.5 overflow-y-auto p-0">
                {moments.slice(0, found).map(([title, cat, score], k) => (
                  <li key={title} className="hm-rise flex items-center gap-2.5 rounded-lg bg-hm-ink/[0.05] px-2.5 py-2" style={{ animationDuration: "0.35s" }}>
                    <span className="grid size-8 flex-none place-items-center rounded-md bg-lp-blue2/20 font-mono text-[11.5px] font-semibold text-lp-sky">{score}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-[13px] font-medium">{title}</span><span className="block font-mono text-[10.5px] text-lp-muted">{t("dashboard.processing.momentAt", { category: t(`category.${cat}` as MessageKey), time: fmtLong(markers[k] * duration) })}</span></span>
                  </li>
                ))}
              </ul>
            ) : <p className="m-0 text-[13px] text-lp-muted">{t("dashboard.processing.nothingYet")}</p>}
          </Panel>
          <p className="m-0 rounded-xl bg-lp-blue/10 p-4 text-[13px] leading-relaxed text-lp-text2 ring-1 ring-lp-blue/25">{t("dashboard.processing.demoNote")}</p>
          <Btn variant="ghost" onClick={onCancel}>{t("common.cancel")}</Btn>
        </div>
      </div>
    </div>
  );
}
