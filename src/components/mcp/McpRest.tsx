"use client";

import Link from "next/link";
import { AudioFaq, type Faq } from "@/components/enhance-audio/AudioRest";
import { Backdrop, CopyButton, DevSection, H2, PreviewButton, btnDark, btnLight } from "@/components/devpages/Common";
import { WorkflowCard } from "@/components/mcp-inspiration/WorkflowCard";
import { MCP_HOST } from "@/data/mcp-clients";
import { findWorkflow } from "@/data/mcp-workflows";

const PROMPTS: { label: string; text: string }[] = [
  { label: "Clip", text: "Turn this YouTube video into 10 viral clips." },
  { label: "Reframe and caption", text: "Reframe my webinar to 9:16 and caption it." },
  { label: "Find viral moments", text: "Find the best moment in this podcast and translate it to Spanish." },
];

export function McpPrompts() {
  return (
    <section aria-labelledby="mcp-prompts" className="py-10 min-[768px]:pt-[60px] min-[768px]:pb-[122px]">
      <div className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-4 px-6">
        <H2 id="mcp-prompts">Try it with one prompt</H2>
        <p className="m-0 mb-6 text-center text-base leading-6 text-white/55 min-[768px]:text-lg">Ask in plain language. Works on podcasts, webinars, sales calls, and livestreams.</p>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-5 p-0 min-[768px]:grid-cols-3">
          {PROMPTS.map((p) => (
            <li key={p.label} className="flex flex-col gap-3 rounded-[20px] border border-white/[0.06] bg-[#141416] p-5">
              <p className="m-0 text-xs leading-4 font-semibold tracking-wide text-white uppercase">{p.label}</p>
              <p className="m-0 flex-1 text-sm leading-5 text-white/55">{p.text}</p>
              <span className="w-fit rounded-lg border border-white/15 px-3 py-2"><CopyButton text={p.text} label="Copy prompt" /></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function McpBuilding() {
  const picks = ["turn-any-longform-video-into-an-email-newsletter", "clip-old-video-while-its-hot", "clip-the-moments-your-live-chat-exploded"].flatMap((s) => findWorkflow(s) ?? []);
  return (
    <DevSection id="mcp-building" title="What people are building">
      <div className="flex w-full flex-col items-center gap-10">
        <p className="m-0 -mt-6 max-w-[520px] text-center text-base leading-6 text-white/55 min-[768px]:-mt-8 min-[768px]:text-lg">Try these copy and paste templates for the most popular workflows with our MCP.</p>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-x-6 gap-y-10 p-0 min-[640px]:grid-cols-2 min-[992px]:grid-cols-3">
          {picks.map((w) => <li key={w.slug}><WorkflowCard w={w} /></li>)}
        </ul>
        <Link href="/mcp/inspiration" className={`${btnLight} !h-[38px] !px-5 !text-sm`}>View all templates</Link>
      </div>
    </DevSection>
  );
}

const ROWS: string[][] = [
  ["ClipForge MCP (planned)", "Yes (planned)", "OAuth sign-in (planned)", "Planned", "Claude, Cursor, ChatGPT (planned)"],
  ["Video generation MCPs", "No: they create new video", "Varies", "Varies", "Varies"],
  ["Other clipping tools", "Varies", "Varies", "Varies", "Varies"],
  ["DIY FFmpeg scripts", "No: manual", "Not applicable", "Self-host", "Not applicable"],
];

export function McpCompare() {
  const head = ["Approach", "Clipping intelligence", "Sign-in", "Free tier", "Clients"];
  return (
    <DevSection id="mcp-compare" title="Choosing a video MCP" className="min-[768px]:pb-[140px]">
      <div className="flex w-full flex-col gap-3">
        <div className="w-full overflow-x-auto rounded-[20px] border border-white/10">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm leading-5">
            <thead>
              <tr className="bg-white/[0.05]">{head.map((h) => <th key={h} scope="col" className="px-5 py-6 font-semibold text-white">{h}</th>)}</tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={r[0]} className={`border-t border-white/10 ${i === 0 ? "bg-white/[0.03]" : ""}`}>
                  {r.map((c, k) => <td key={k} className={`px-5 py-6 ${k === 0 ? "font-semibold text-white" : "text-white/60"}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 text-center text-xs leading-4 text-white/35">Categories of tool, not claims about named products. ClipForge&apos;s row describes plans: no MCP server exists yet.</p>
      </div>
    </DevSection>
  );
}

export function McpScale() {
  const figs: [string, string][] = [["~90s", "target for 10 clips"], ["10x", "goal: faster than real time"], ["1", "prompt to start a job"]];
  return (
    <DevSection id="mcp-scale" title="Built for speed" className="min-[768px]:pb-[80px]">
      <div className="flex w-full flex-col items-center gap-10">
        <p className="m-0 -mt-6 max-w-[560px] text-center text-base leading-6 text-white/55 min-[768px]:-mt-8 min-[768px]:text-lg">What the full release aims for. These are goals, not results measured in this preview.</p>
        <ul className="m-0 grid w-full list-none grid-cols-1 gap-5 p-0 min-[768px]:grid-cols-3">
          {figs.map(([big, label]) => (
            <li key={label} className="flex h-[168px] flex-col items-center justify-center gap-1 rounded-[20px] border border-white/[0.08] bg-[#0f0f11]">
              <span className="text-[46px] leading-[50px] font-bold text-white">{big}</span>
              <span className="text-lg leading-6 text-white/50">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </DevSection>
  );
}

export function McpCta() {
  return (
    <section aria-labelledby="mcp-cta" className="relative overflow-hidden py-16 min-[768px]:py-[164px]">
      <Backdrop folder="mcp" />
      <div className="relative mx-auto flex w-full max-w-[772px] flex-col items-center gap-6 px-6 text-center">
        <H2 id="mcp-cta">Connect your AI agent to video clipping and editing</H2>
        <p className="m-0 text-base leading-6 text-white/55 min-[768px]:text-lg">The MCP server for turning long video into viral-ready shorts</p>
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          <PreviewButton className={btnLight} notice="Preview only: ClipForge has no MCP connection yet.">Connect now</PreviewButton>
          <Link href="/api" className={btnDark}>View documentation</Link>
        </div>
      </div>
    </section>
  );
}

export const MCP_FAQS: Faq[] = [
  { q: "What is the ClipForge MCP server?", a: ["It is planned as a Model Context Protocol server that exposes ClipForge's video tools (clip, caption, reframe, edit, repurpose, schedule) to AI agents, so any MCP-compatible client could turn long video into short clips in one conversation.", "This site is a front-end preview: no MCP server exists yet."] },
  { q: "What is a video MCP (and why use one)?", a: ["A video MCP server lets an AI agent create or edit video by calling a standard protocol instead of a custom integration. You install it once and the agent gains video tools it can call on command, without leaving the chat or editor."] },
  { q: "How do I install the ClipForge MCP server?", a: [`Once it exists, installing would be one command, for example in Claude Code: claude mcp add --transport http clipforge ${MCP_HOST}, or adding the URL in your client's MCP settings. That host is a placeholder: nothing runs there today.`] },
  { q: "Which clients and agents are supported?", a: ["The plan is Claude (Desktop, web and Code), Cursor, ChatGPT and VS Code, plus any MCP-compatible client. Only the install step would differ per client; the tabs at the top of this page show placeholder steps for each."] },
  { q: "Do I need an API key?", a: ["The plan is for the MCP connection to use OAuth sign-in, so no key is needed inside an MCP client. API keys would only matter if you call a REST API directly. Neither exists in this preview."] },
  { q: "What tools will the ClipForge MCP expose?", a: ["The six on this page: clip viral moments, caption, reframe, edit, repurpose and schedule. The final tool list is not decided."] },
  { q: "Is the ClipForge MCP server free?", a: ["No pricing exists yet. A free tier is planned, but no plan, limit or price is final."] },
  { q: "What's the difference between a video clipping/editing MCP and a generation MCP?", a: ["A clipping and editing MCP turns video you already have into short, ready-to-post clips. A generation MCP creates new video from prompts. ClipForge is aimed at the first kind."] },
  { q: "How would ClipForge's MCP differ from other video MCPs?", a: ["The goal is repurposing existing long video: finding the best moments, captioning, reframing and scheduling. Other tools focus on other jobs, and this preview makes no claims about any named product."] },
  { q: "What are the rate limits and pricing?", a: ["Not decided. They will be published before launch."] },
  { q: "Is my video data private?", a: ["Nothing is uploaded or stored in this preview. Data-handling terms will be published before any real service launches."] },
  { q: "How do I use the ClipForge MCP in my own agent?", a: ["Once a server exists, you would point an MCP-compatible framework at its URL and authenticate; the server would advertise its tools automatically. Today there is nothing to connect to."] },
];

export function McpFaq() {
  return <AudioFaq faqs={MCP_FAQS} />;
}
