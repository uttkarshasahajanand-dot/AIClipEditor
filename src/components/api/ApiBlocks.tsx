"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PLATFORMS, PlatformIcon } from "@/components/calendar/Platforms";
import { Backdrop, CopyButton, DevSection, H2, PreviewButton, btnDark, btnLight } from "@/components/devpages/Common";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";

export function ApiHero() {
  return (
    <header className="relative overflow-hidden pt-12 pb-10 min-[768px]:pt-[72px] min-[768px]:pb-[60px]">
      <Backdrop folder="api" className="max-[767px]:hidden" />
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-6 px-6 text-center">
        <p className="animate-fade-up m-0 rounded-full bg-[#1c1c1e] px-4 py-2 text-sm leading-5 font-medium text-white/85 motion-reduce:animate-none">API preview · planned, not available yet</p>
        <h1 className="animate-fade-up m-0 max-w-[800px] text-[clamp(32px,9vw,64px)] leading-[1.08] font-semibold tracking-[-0.05em] text-white motion-reduce:animate-none min-[768px]:leading-[69.2px]" style={{ animationDelay: "80ms" }}>The video API every AI agent can call</h1>
        <p className="animate-fade-up m-0 max-w-[640px] text-base leading-6 text-white/55 motion-reduce:animate-none min-[768px]:text-lg min-[768px]:leading-[28px]" style={{ animationDelay: "140ms" }}>
          Turn long video into ready-to-post clips, captions, reframes, and translations — from your code, or inside Claude, Cursor, and ChatGPT. One API, every agent.
        </p>
        <div className="animate-fade-up mt-2 flex flex-wrap justify-center gap-4 motion-reduce:animate-none" style={{ animationDelay: "200ms" }}>
          <PreviewButton className={btnLight} notice="Preview only: ClipForge has no API keys yet, so nothing was created.">Get API key</PreviewButton>
          <PreviewButton className={btnDark} notice="Preview only: there is no sales contact yet.">Talk to sales</PreviewButton>
        </div>
      </div>
    </header>
  );
}

const card = "relative flex flex-col overflow-hidden rounded-[20px] border border-white/[0.06] bg-[linear-gradient(#1b1b1d,#121214)]";
const mini = "rounded-lg bg-black/50 p-3 font-mono text-[10px] leading-4 text-white/65";

function Who({ art, title, text }: { art: ReactNode; title: string; text: string }) {
  return (
    <li className="group flex flex-col gap-4">
      <div className={`${card} h-[250px] items-center justify-center p-5 transition-transform duration-300 group-hover:-translate-y-1`}>{art}</div>
      <div className="flex flex-col gap-1">
        <h3 className="m-0 text-base leading-6 font-semibold text-white">{title}</h3>
        <p className="m-0 text-sm leading-5 text-white/50">{text}</p>
      </div>
    </li>
  );
}

export function ApiWho() {
  return (
    <DevSection id="api-who" title="Who is ClipForge API for?" className="min-[768px]:pb-[96px]">
      <div className="flex w-full flex-col items-center gap-10">
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-8 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4 min-[992px]:gap-5">
          <Who title="Developers" text="Build autonomous video pipelines" art={<pre className={`${mini} m-0 w-full`}>{`curl --request POST \\\n  --url api.clipforge\n  .example/v1/clip-\n  projects \\\n  --data '{\n   "videoUrl": "…"\n  }'`}</pre>} />
          <Who title="Media companies" text="Scale video creation, grab mindshare" art={<div className="flex flex-col items-center gap-3"><span className="rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white">CMS/MAM</span><LogoMark className="size-7 text-white" /><span className="rounded-lg bg-white/10 px-4 py-2 text-xs text-white">Generate clips</span></div>} />
          <Who title="Professional creators" text="Build your media network" art={<div className="flex flex-col items-center gap-3"><span className="rounded-lg border border-white/20 px-4 py-3 text-center text-[11px] leading-4 font-semibold tracking-wide text-white uppercase">So here&apos;s what<br />happened</span><span className="rounded-lg bg-white/10 px-3 py-2 text-xs text-white">Add captions in my brand style</span></div>} />
          <Who title="Agencies" text="Boost output without extra hires" art={<div className="flex flex-col items-center gap-3"><span className="rounded-lg bg-white/10 px-3 py-2 text-xs text-white">Schedule posts in 10 mins</span><div className="flex gap-1.5">{PLATFORMS.slice(0, 5).map((p) => <span key={p.id} className="grid size-8 place-items-center rounded-full bg-[#2a2a2d]"><PlatformIcon id={p.id} size={16} /></span>)}</div></div>} />
        </ul>
        <PreviewButton className={btnLight} notice="Preview only: there is no sales contact yet.">Talk to sales</PreviewButton>
      </div>
    </DevSection>
  );
}

export function ApiWhy() {
  return (
    <DevSection id="api-why" title="Why choose ClipForge API?" className="min-[768px]:pb-[119px]">
      <div className="grid w-full grid-cols-1 gap-5 min-[768px]:grid-cols-2">
        <Reveal className="h-full">
          <div className={`${card} h-full min-h-[400px] items-center justify-between gap-6 p-8`}>
            <div className="relative grid size-[230px] max-w-full place-items-center" aria-hidden="true">
              <svg viewBox="0 0 230 230" className="absolute inset-0 size-full"><circle cx="115" cy="115" r="100" fill="none" stroke="rgb(255 255 255 / 0.2)" strokeDasharray="4 5" /></svg>
              <LogoMark className="size-16 text-white" />
              {["left-0 top-[40%]", "right-0 top-[40%]", "left-[40%] top-0", "left-[40%] bottom-0"].map((p) => <span key={p} className={`absolute grid size-11 place-items-center rounded-full bg-[#2a2a2d] text-white ${p}`}>▶</span>)}
            </div>
            <div className="w-full">
              <h3 className="m-0 text-xl leading-7 font-semibold text-white">One API for the whole video job</h3>
              <p className="m-0 mt-2 text-sm leading-5 text-white/50">With our API you will be able to plug ClipForge into your existing workflow: submit a video, collect clips. Planned, not available yet.</p>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-col gap-5">
          <Reveal className="flex-1">
            <div className={`${card} h-full justify-center gap-2 p-8`}>
              <h3 className="m-0 text-xl leading-7 font-semibold text-white">Built for teams that publish at scale</h3>
              <p className="m-0 text-sm leading-5 text-white/50">Customer names and logos will appear here once ClipForge has customers. This preview does not list any.</p>
            </div>
          </Reveal>
          <Reveal className="flex-1">
            <div className={`${card} h-full justify-center gap-3 p-8`}>
              <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-white" aria-hidden="true">⛨</span>
              <h3 className="m-0 text-xl leading-7 font-semibold text-white">Security and compliance</h3>
              <p className="m-0 text-sm leading-5 text-white/50">No certifications are claimed for this preview. Security details will be published before launch.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </DevSection>
  );
}

function AgentCard({ art, title, text, href }: { art: ReactNode; title: ReactNode; text: string; href?: string }) {
  const body = (
    <>
      <div className={`${card} h-[210px] items-center justify-center p-4 transition-transform duration-300 group-hover:-translate-y-1`}>{art}</div>
      <div className="flex flex-col gap-1 pt-4">
        <h3 className="m-0 text-base leading-6 font-semibold text-white">{title}</h3>
        <p className="m-0 text-sm leading-5 text-white/50">{text}</p>
      </div>
    </>
  );
  return <li className="group">{href ? <Link href={href} className="block">{body}</Link> : body}</li>;
}

export function ApiAgents() {
  return (
    <DevSection id="api-for-agents" title="Built for agents and the developers" className="min-[768px]:pb-[83px]">
      <ul className="m-0 grid w-full list-none grid-cols-1 gap-8 p-0 min-[560px]:grid-cols-2 min-[992px]:grid-cols-4 min-[992px]:gap-5">
        <AgentCard href="/mcp" title={<>ClipForge MCP for AI Agents <span aria-hidden="true">↗</span></>} text="Video clipping and editing MCP (planned)" art={
          <div className="flex w-full items-center gap-2 rounded-lg bg-black/50 px-3 py-2 font-mono text-[11px] text-white/80"><span className="rounded bg-white/15 px-1.5 py-0.5 text-[9px]">POST</span><span className="min-w-0 flex-1 truncate">/v1/clip-projects</span><span onClick={(e) => e.preventDefault()}><CopyButton text="POST /v1/clip-projects" label="" /></span></div>
        } />
        <AgentCard title="SDKs" text="Node, Python and more: planned" art={
          <ul className="m-0 flex w-full list-none flex-col gap-1.5 p-0 text-xs text-white/70">{["cURL", "Python", "JavaScript", "PHP"].map((l, i) => <li key={l} className={`rounded-md px-3 py-1.5 ${i === 0 ? "bg-white/15 text-white" : "bg-white/[0.05]"}`}>{l}</li>)}</ul>
        } />
        <AgentCard title="Public OpenAPI + llms.txt" text="Planned: built to be read by agents" art={
          <div className="relative grid size-full place-items-center"><span className="rounded-full border border-white/25 px-5 py-2 text-sm text-white">API Access</span>{["left-2 top-4", "right-2 top-4", "left-2 bottom-4", "right-2 bottom-4"].map((p) => <span key={p} className={`absolute h-px w-12 bg-white/25 ${p}`} />)}</div>
        } />
        <AgentCard title="Self-serve free tier" text="Planned: start building without a sales call" art={
          <div className="w-full rounded-xl border border-white/10 bg-[#222225] p-3 text-center"><p className="m-0 mb-2 text-xs text-white/70">⚡ ClipForge API</p><PreviewButton className="h-9 w-full cursor-pointer rounded-lg bg-white/15 text-xs text-white hover:bg-white/25" notice="Preview only: there is no free tier or sign-up yet.">Start for free</PreviewButton></div>
        } />
      </ul>
    </DevSection>
  );
}

export function ApiCta() {
  return (
    <section aria-labelledby="api-cta" className="relative overflow-hidden py-16 min-[768px]:py-[124px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6 text-center">
        <H2 id="api-cta" className="max-w-[800px]">Build scalable, efficient video workflows faster with ClipForge API.</H2>
        <div className="flex flex-wrap justify-center gap-4">
          <PreviewButton className={btnLight} notice="Preview only: ClipForge has no API keys yet.">Get your API key</PreviewButton>
          <PreviewButton className={btnDark} notice="Preview only: there is no sales contact yet.">Talk to sales</PreviewButton>
        </div>
      </div>
    </section>
  );
}
