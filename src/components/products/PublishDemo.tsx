"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { HVideo, PlatformIcon } from "@/components/home/primitives";
import { PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Note } from "./kit";
import { CARD } from "./styles";

const FIVE: PlatformId[] = ["instagram", "tiktok", "youtube", "facebook", "linkedin"];
const VID: Record<string, [string, string]> = { instagram: ["scene-vlogger", "50%"], tiktok: ["podcast", "30%"], youtube: ["scene-speaker", "50%"], facebook: ["auto-edit", "50%"], linkedin: ["ed-interview", "40%"] };

const Dot = ({ n }: { n: number }) => <span className="flex flex-col items-center gap-0.5"><span className="size-7 rounded-full bg-white/20 backdrop-blur-sm" /><span className="font-mono text-[8px] text-white/80">{n}</span></span>;
const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n) : s);

function Shell({ id, children, tall = true }: { id: PlatformId; children: ReactNode; tall?: boolean }) {
  const p = PLATFORMS[id];
  return (
    <figure className="m-0 flex w-[210px] flex-none flex-col items-center gap-3 snap-center min-[900px]:w-auto">
      <div className={`relative w-full overflow-hidden rounded-[22px] bg-black ring-1 ring-lp-line ${tall ? "" : "bg-[#f4f2ee] text-[#1a1a1a]"}`}>{children}</div>
      <figcaption className="flex items-center gap-1.5 font-mono text-[11px] text-lp-text2"><PlatformIcon id={id} className="size-3.5" />{p.short}<span className="text-lp-muted">/ {p.bestAspect}</span></figcaption>
    </figure>
  );
}

/** One clip, one caption, five posts drawn the way each feed lays them out. Nothing is sent anywhere. */
export function NativePreviews() {
  const [cap, setCap] = useState("The one habit that changed how I plan my week. Save this for Monday.");
  const [title, setTitle] = useState("How a bad first draft became the whole business");
  const [tags, setTags] = useState(true);
  const text = (id: PlatformId) => clip(cap, PLATFORMS[id].captionMax) + (tags && id !== "youtube" ? " #planning #creator" : "");
  const over = FIVE.filter((id) => cap.length > PLATFORMS[id].captionMax);
  const vid = (id: string, cls: string) => <HVideo name={VID[id][0]} pos={VID[id][1]} className={`absolute inset-0 ${cls}`} />;
  return (
    <Window title="Studio / Publish / Previews" tag={<Tag kind="demo" />}>
      <div className="grid gap-6 p-4 md:p-6">
        <div className="grid gap-4 min-[900px]:grid-cols-[1.6fr_1fr_auto] min-[900px]:items-end">
          <div><label htmlFor="np-cap" className="mb-2 block text-[13px] text-lp-muted">Caption</label><textarea id="np-cap" rows={3} value={cap} onChange={(e) => setCap(e.target.value)} className="w-full resize-none rounded-xl bg-lp-bg p-3.5 text-[14px] leading-relaxed text-lp-ink outline-none ring-1 ring-lp-line focus:ring-2 focus:ring-lp-blue2" /></div>
          <div><label htmlFor="np-title" className="mb-2 block text-[13px] text-lp-muted">Title (YouTube)</label><input id="np-title" value={title} maxLength={PLATFORMS.youtube.titleMax} onChange={(e) => setTitle(e.target.value)} className="h-11 w-full rounded-xl bg-lp-bg px-3.5 text-[14px] text-lp-ink outline-none ring-1 ring-lp-line focus:ring-2 focus:ring-lp-blue2" /></div>
          <button type="button" role="switch" aria-checked={tags} onClick={() => setTags((v) => !v)} className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[13.5px] text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2"><span className={`h-4 w-7 rounded-full p-0.5 transition-colors ${tags ? "bg-lp-blue2" : "bg-lp-ink/20"}`}><span className={`block size-3 rounded-full bg-lp-bg transition-transform motion-reduce:transition-none ${tags ? "translate-x-3" : ""}`} /></span>Hashtags</button>
        </div>
        <p aria-live="polite" className={`m-0 font-mono text-[11.5px] ${over.length ? "text-lp-sky" : "text-lp-muted"}`}>{over.length ? `Too long for ${over.map((i) => PLATFORMS[i].short).join(", ")}. It is cut off in the preview.` : `${cap.length} characters. Within every limit.`}</p>

        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 min-[900px]:mx-0 min-[900px]:grid min-[900px]:grid-cols-5 min-[900px]:overflow-visible min-[900px]:px-0 [&::-webkit-scrollbar]:hidden">
          <Shell id="instagram">
            <div className="relative aspect-[9/16]">{vid("instagram", "")}<span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
              <span className="absolute top-3 left-3 text-[12px] font-semibold text-white">Reels</span>
              <div className="absolute right-2 bottom-16 flex flex-col gap-3"><Dot n={2} /><Dot n={1} /><Dot n={0} /></div>
              <div className="absolute inset-x-3 bottom-3 pr-10 text-white"><p className="m-0 text-[11px] font-semibold">@makerhour.studio</p><p className="m-0 mt-1 line-clamp-3 text-[10.5px] leading-snug">{text("instagram")}</p></div></div>
          </Shell>
          <Shell id="tiktok">
            <div className="relative aspect-[9/16]">{vid("tiktok", "")}<span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
              <span className="absolute top-3 inset-x-0 text-center text-[11px] text-white/80">Following <span className="mx-1 text-white/40">|</span> <b className="text-white">For You</b></span>
              <div className="absolute right-2 bottom-20 flex flex-col gap-3"><span className="size-9 rounded-full bg-white/80" /><Dot n={2} /><Dot n={1} /><Dot n={0} /></div>
              <div className="absolute inset-x-3 bottom-3 pr-12 text-white"><p className="m-0 text-[11px] font-semibold">@makerhour</p><p className="m-0 mt-1 line-clamp-3 text-[10.5px] leading-snug">{text("tiktok")}</p></div></div>
          </Shell>
          <Shell id="youtube">
            <div className="relative aspect-[9/16]">{vid("youtube", "")}<span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
              <span className="absolute top-3 left-3 text-[12px] font-semibold text-white">Shorts</span>
              <div className="absolute right-2 bottom-20 flex flex-col gap-3"><Dot n={2} /><Dot n={1} /><Dot n={0} /></div>
              <div className="absolute inset-x-3 bottom-3 pr-10 text-white"><p className="m-0 flex items-center gap-2 text-[11px] font-semibold"><span className="size-5 rounded-full bg-white/70" />Maker Hour<span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-black">Subscribe</span></p><p className="m-0 mt-1.5 line-clamp-2 text-[11px] leading-snug font-semibold">{title || "Untitled"}</p></div></div>
          </Shell>
          <Shell id="facebook" tall={false}>
            <div className="p-2.5"><p className="m-0 flex items-center gap-2 text-[10.5px] font-semibold"><span className="size-6 rounded-full bg-black/20" />Maker Hour Page</p><p className="m-0 mt-1.5 line-clamp-3 text-[10.5px] leading-snug">{text("facebook")}</p></div>
            <div className="relative aspect-[4/5] bg-black">{vid("facebook", "")}</div>
            <p className="m-0 flex justify-around p-2 text-[10px] text-black/60"><span>Like</span><span>Comment</span><span>Share</span></p>
          </Shell>
          <Shell id="linkedin" tall={false}>
            <div className="p-2.5"><p className="m-0 flex items-center gap-2 text-[10.5px] font-semibold"><span className="size-6 rounded-full bg-black/20" />Maker Hour</p><p className="m-0 mt-1.5 line-clamp-4 text-[10.5px] leading-snug">{text("linkedin")}</p></div>
            <div className="relative aspect-square bg-black">{vid("linkedin", "")}</div>
            <p className="m-0 flex justify-around p-2 text-[10px] text-black/60"><span>Like</span><span>Comment</span><span>Repost</span><span>Send</span></p>
          </Shell>
        </div>
        <Note>Simplified drawings of each feed, not copies of any app. The caption is cut where a platform&apos;s limit would cut it. Nothing is posted.</Note>
      </div>
    </Window>
  );
}

const FLOW: { id: string; label: string; text: string }[] = [
  { id: "draft", label: "Draft", text: "The post is being written. Nothing is queued yet." },
  { id: "scheduled", label: "Scheduled (Demo)", text: "A day and time are set. The post waits on the content calendar and can be moved or cancelled." },
  { id: "publishing", label: "Publishing", text: "The time has come. In the demo this is a short simulated step per platform." },
  { id: "published", label: "Published (Demo)", text: "The simulated send finished. The post keeps its status in History. Nothing left your browser." },
  { id: "failed", label: "Needs a retry", text: "If a step fails, the post says so and you can send it again." },
];

/** The life of a post, one status at a time. Plays by itself until you pick one. */
export function StatusFlow() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(1);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % 4), 2600);
    return () => window.clearInterval(id);
  }, [auto, reduced]);
  return (
    <div className={`${CARD} p-4 md:p-8`}>
      <ol role="list" className="m-0 grid list-none gap-2 p-0 min-[800px]:grid-cols-5">
        {FLOW.map((s, k) => (
          <li key={s.id}>
            <button type="button" aria-pressed={i === k} onClick={() => { setAuto(false); setI(k); }} className={`flex h-full w-full cursor-pointer flex-col gap-2 rounded-xl p-4 text-left outline-none ring-1 transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${i === k ? "bg-lp-card2 ring-lp-blue" : "bg-lp-bg ring-lp-line hover:bg-lp-card2/60"}`}>
              <span className={`font-mono text-[10.5px] ${i === k ? "text-lp-sky" : "text-lp-muted"}`}>{String(k + 1).padStart(2, "0")}</span>
              <span className="text-[14px] font-medium">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <p key={i} aria-live="polite" className="hm-rise m-0 mt-6 max-w-[40rem] text-[15.5px] leading-relaxed text-lp-text2" style={{ animationDuration: "0.4s" }}><span className="font-semibold text-lp-ink">{FLOW[i].label}. </span>{FLOW[i].text}</p>
    </div>
  );
}
