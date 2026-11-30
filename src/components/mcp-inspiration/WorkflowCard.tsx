"use client";

import Link from "next/link";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { clipOf } from "@/components/devpages/Common";
import { LogoMark } from "@/components/ui/Logo";
import type { Workflow } from "@/data/mcp-workflows";

const clip = (n: string) => <ClipVideo {...clipOf("mcp-inspiration", n)} className="size-full" />;
const chip = "rounded-md bg-[#2c2d31]/95 px-2 py-1 text-[10px] leading-none font-medium text-white shadow-md ring-1 ring-white/10";
const shell = "relative overflow-hidden rounded-xl shadow-[0_10px_30px_rgb(0_0_0/0.45)] ring-1 ring-white/10";

/** The card picture: a React composition over local clips, chosen by the workflow's `art.kind`. */
export function WorkflowArt({ w, big = false }: { w: Workflow; big?: boolean }) {
  const { kind, clips, chips } = w.art;
  let body;
  if (kind === "pair") {
    body = (
      <div className="flex items-center gap-4">
        <span className="grid size-[88px] place-items-center rounded-2xl border border-white/15 bg-[#2a2b2f] text-white shadow-lg min-[480px]:size-[120px]"><LogoMark className="size-12 min-[480px]:size-16" /></span>
        <span aria-hidden="true" className="flex gap-1"><i className="size-1 rounded-full bg-white/30" /><i className="size-1 rounded-full bg-white/60" /><i className="size-1 rounded-full bg-white/30" /></span>
        <span className="grid size-[88px] place-items-center rounded-2xl border border-white/15 bg-[#2a2b2f] text-center text-[10px] leading-3 font-semibold tracking-wide text-white uppercase shadow-lg min-[480px]:size-[120px]">{chips[1]}</span>
      </div>
    );
  } else if (kind === "phone") {
    body = (
      <div className="relative flex size-full items-center justify-center overflow-hidden">
        <span aria-hidden="true" className="absolute left-0 text-xl font-extrabold tracking-wide whitespace-nowrap text-white/25 uppercase">{chips[0]}</span>
        <span aria-hidden="true" className="absolute right-[-10px] text-xl font-extrabold tracking-wide whitespace-nowrap text-white/25 uppercase">{chips[2] ?? ""}</span>
        <div className={`${shell} relative z-10 aspect-[9/16] ${big ? "h-[84%]" : "h-[92%]"} border border-white/25`}>
          {clip(clips[0])}
          <span className="absolute inset-0 grid place-items-center"><span className="grid size-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm">▶</span></span>
          <span className="absolute inset-x-0 bottom-3 text-center text-[11px] font-extrabold tracking-wide text-white uppercase [text-shadow:0_1px_3px_#000]">{chips[1]}</span>
        </div>
      </div>
    );
  } else if (kind === "strip") {
    body = (
      <div className="flex items-center gap-2">
        {clips.map((n, i) => (
          <div key={n} className={`${shell} relative aspect-[9/14] ${i === 1 ? "h-[150px] min-[480px]:h-[170px]" : "h-[110px] min-[480px]:h-[130px]"}`}>
            {clip(n)}
            <span className={`${chip} absolute -top-0 left-1/2 -translate-x-1/2 translate-y-2 whitespace-nowrap`}>{chips[i] ?? ""}</span>
          </div>
        ))}
      </div>
    );
  } else if (kind === "chat") {
    body = (
      <div className="relative flex w-full items-center justify-center gap-3 px-4">
        {clips.map((n, i) => (
          <div key={n} className={`${shell} relative aspect-[16/10] w-[44%] max-w-[190px] ${i === 1 ? "mt-10" : "mb-10"}`}>
            {clip(n)}
            <span className={`${chip} absolute bottom-2 left-2`}>{chips[i] ?? ""}</span>
          </div>
        ))}
      </div>
    );
  } else {
    body = (
      <div className="relative">
        <div className={`${shell} aspect-[9/12] h-[190px] min-[480px]:h-[210px]`}>{clip(clips[0])}</div>
        {chips.map((c, i) => <span key={c} className={`${chip} absolute whitespace-nowrap ${["-left-24 top-4", "-right-24 top-16", "-left-20 bottom-8"][i]}`}>{c}</span>)}
      </div>
    );
  }
  return (
    <div className={`relative grid w-full place-items-center overflow-hidden bg-[linear-gradient(#1e1f22,#2c2d32)] ${big ? "h-[340px] min-[1100px]:h-[340px]" : "h-[216px]"} rounded-[20px]`}>
      {body}
    </div>
  );
}

export function Avatar({ name, color, size = 27 }: { name: string; color: string; size?: number }) {
  return <span aria-hidden="true" className="grid flex-none place-items-center rounded-full font-bold text-black" style={{ width: size, height: size, background: color, fontSize: size * 0.42 }}>{name.charAt(0)}</span>;
}

/** One workflow card: picture, category, title and author. The whole card links to its detail page. */
export function WorkflowCard({ w, big = false }: { w: Workflow; big?: boolean }) {
  return (
    <Link href={`/mcp/inspiration/${w.slug}`} className="group flex flex-col gap-4 rounded-[20px] outline-offset-4">
      <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1"><WorkflowArt w={w} big={big} /></div>
      <div className="flex flex-col gap-1.5 px-1">
        <p className="m-0 text-xs leading-4 text-white/50">{w.category}</p>
        <h3 className="m-0 text-lg leading-[21.8px] font-semibold text-white group-hover:underline group-hover:underline-offset-4">{w.title}</h3>
        <p className="m-0 mt-1 flex items-center gap-2 text-sm leading-5 text-white/55"><Avatar name={w.author.name} color={w.author.color} />{w.author.name}</p>
      </div>
    </Link>
  );
}
