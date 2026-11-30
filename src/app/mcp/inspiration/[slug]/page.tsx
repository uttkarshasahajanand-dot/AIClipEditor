import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientPanel, CopyButton, H2 } from "@/components/devpages/Common";
import { Navbar } from "@/components/layout/Navbar";
import { Avatar, WorkflowArt, WorkflowCard } from "@/components/mcp-inspiration/WorkflowCard";
import { Footer } from "@/components/sections/Footer";
import { WORKFLOWS, findWorkflow } from "@/data/mcp-workflows";

export function generateStaticParams() {
  return WORKFLOWS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = findWorkflow((await params).slug);
  return w ? { title: `${w.title} | ClipForge AI`, description: w.description } : {};
}

const h3 = "m-0 text-[26px] leading-9 font-semibold tracking-[-0.03em] text-white min-[768px]:text-4xl min-[768px]:leading-10";
const p = "m-0 text-base leading-7 text-white/60";

export default async function WorkflowPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = findWorkflow((await params).slug);
  if (!w) notFound();
  const more = WORKFLOWS.filter((x) => x.slug !== w.slug && x.category !== w.category).concat(WORKFLOWS.filter((x) => x.slug !== w.slug && x.category === w.category)).slice(0, 3);
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <article className="mx-auto flex w-full max-w-[800px] flex-col gap-12 px-6 pt-12 pb-16 min-[768px]:pt-[80px] min-[768px]:pb-[100px]">
          <header className="flex flex-col items-center gap-5 text-center">
            <Link href="/mcp/inspiration" className="text-sm leading-4 text-white/55 transition-colors hover:text-white">Inspiration gallery ›</Link>
            <p className="m-0 text-sm leading-4 text-white/50">{w.category}</p>
            <h1 className="m-0 text-[clamp(28px,7vw,48px)] leading-[1.1] font-semibold tracking-[-0.05em] text-white min-[768px]:leading-[51.84px]">{w.title}</h1>
            <p className="m-0 max-w-[700px] text-base leading-7 text-white/60 min-[768px]:text-lg">{w.description}</p>
            <div className="flex items-center gap-3 text-left">
              <Avatar name={w.author.name} color={w.author.color} size={48} />
              <div><p className="m-0 text-sm leading-5 font-semibold text-white">{w.author.name}</p><p className="m-0 text-xs leading-4 text-white/50">{w.author.role}</p></div>
            </div>
          </header>
          <div className="w-full"><WorkflowArt w={w} big /></div>
          <section aria-labelledby="run" className="flex flex-col items-center gap-6">
            <H2 id="run" className="!text-[28px] min-[768px]:!text-4xl min-[768px]:!leading-10">Run it with your agent</H2>
            <ClientPanel initial="claude" />
          </section>
          <section className="flex flex-col gap-3"><h3 className={h3}>What this workflow does</h3><p className={p}>{w.what}</p></section>
          <section className="flex flex-col gap-3"><h3 className={h3}>Why it works</h3><p className={p}>{w.why}</p></section>
          <section className="flex flex-col gap-3"><h3 className={h3}>What you need</h3><ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-base leading-7 text-white/60">{w.needs.map((n) => <li key={n}>{n}</li>)}</ul></section>
          <section className="flex flex-col gap-3"><h3 className={h3}>How it works</h3><ol className="m-0 flex list-none flex-col gap-3 p-0">{w.steps.map((s, i) => <li key={s} className="flex gap-3 text-base leading-7 text-white/60"><span aria-hidden="true" className="mt-1 grid size-6 flex-none place-items-center rounded-full bg-white/10 text-xs font-semibold text-white">{i + 1}</span>{s}</li>)}</ol></section>
          <section className="flex flex-col gap-3">
            <h3 className={h3}>Try this prompt</h3>
            <div className="rounded-xl border border-white/10 bg-[#141416]">
              <div className="flex justify-end border-b border-white/10 px-4 py-2"><CopyButton text={w.prompt} label="Copy prompt" /></div>
              <p className="m-0 p-4 text-base leading-7 text-white/80">{w.prompt}</p>
            </div>
            <p className="m-0 text-xs leading-4 text-white/35">ClipForge has no MCP server yet: the prompt is an idea to adapt to the tools you have today.</p>
          </section>
          <section className="flex flex-col gap-3"><h3 className={h3}>Tips</h3><ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-base leading-7 text-white/60">{w.tips.map((t) => <li key={t}>{t}</li>)}</ul></section>
        </article>
        <section aria-labelledby="more" className="mx-auto flex w-full max-w-[1248px] flex-col items-center gap-10 px-6 pb-16 min-[768px]:pb-[100px]">
          <H2 id="more">What else you can do</H2>
          <ul className="m-0 grid w-full list-none grid-cols-1 gap-x-6 gap-y-10 p-0 min-[640px]:grid-cols-2 min-[992px]:grid-cols-3">
            {more.map((x) => <li key={x.slug}><WorkflowCard w={x} /></li>)}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
