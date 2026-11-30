/* eslint-disable @next/next/no-img-element -- the cover is a plain file in /public */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Glow } from "@/components/landing/shared";
import { CtaBand } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { ArticleRail } from "@/components/resources/blog/ArticleRail";
import { AuthorRow, Related } from "@/components/resources/blog/BlogParts";
import { POSTS, findPost, fmtPostDate } from "@/data/blog";
import { imageOf, topicOf } from "@/data/blog-topics";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPost((await params).slug);
  return p ? { title: `${p.title} | ClipForge AI Blog`, description: p.excerpt } : {};
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = findPost((await params).slug);
  if (!p) notFound();
  const headings = p.sections.map((s) => s.heading);
  return (
    <ProductShell>
      <article>
        <header className="relative isolate overflow-hidden bg-lp-bg pt-12 pb-10 md:pt-20 md:pb-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_0%,rgb(255_255_255/0.06),transparent)]" />
          <div className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-5 px-4 text-center">
            <Link href="/resources/blog" className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] text-lp-muted outline-none transition-colors hover:text-lp-ink focus-visible:ring-2 focus-visible:ring-lp-blue2"><span aria-hidden="true">&larr;</span>All articles</Link>
            <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{topicOf(p.slug)}</p>
            <h1 className="m-0 font-lp text-[clamp(2.1rem,5.4vw,4rem)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance">{p.title}</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3"><AuthorRow a={p.author} size={36} /><span className="font-mono text-[12px] text-lp-muted">{fmtPostDate(p.date)} / {p.minutes} min read</span></div>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1180px] px-4 min-[1024px]:px-8">
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-black ring-1 ring-lp-line min-[900px]:aspect-[2.4/1]">
            <img src={imageOf(p.slug)} alt="" decoding="async" className="size-full object-cover opacity-90" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-[1180px] gap-12 px-4 pt-12 pb-16 min-[1024px]:px-8 min-[1100px]:gap-20">
          <div className="min-w-0 max-w-[700px] flex-1">
            <p className="m-0 mb-10 text-[20px] leading-[1.65] text-lp-ink">{p.intro}</p>
            {p.sections.map((s) => (
              <section key={s.heading} className="mb-12">
                <h2 id={slug(s.heading)} className="m-0 mb-4 scroll-mt-28 font-lp text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.15] font-semibold tracking-[-0.03em]">{s.heading}</h2>
                {s.paragraphs.map((t) => <p key={t} className="m-0 mb-5 text-[17.5px] leading-[1.75] text-lp-text2">{t}</p>)}
                {s.list && <ul className="m-0 mb-5 flex list-disc flex-col gap-2 pl-6 text-[17.5px] leading-[1.7] text-lp-text2 marker:text-lp-sky">{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}
                {s.quote && <blockquote className="m-0 my-8 border-l-2 border-lp-blue2 pl-6 font-lp text-[clamp(1.35rem,2.4vw,1.75rem)] leading-snug font-semibold tracking-[-0.02em] text-lp-ink">{s.quote}</blockquote>}
              </section>
            ))}
            <p className="m-0 border-t border-lp-line pt-6 font-mono text-[12px] leading-relaxed text-lp-muted">{p.author.name} is an invented sample author. ClipForge is a front-end preview, and any numbers in sample case studies are made up.</p>
          </div>
          <ArticleRail headings={headings} title={p.title} />
        </div>
      </article>
      <Related current={p.slug} />
      <CtaBand title={<>Turn your next long video <Glow>into short clips.</Glow></>} text="Open the Studio, run the sample video and see the whole workflow from upload to a scheduled clip." label="Try the Studio" second={{ label: "Back to the blog", href: "/resources/blog" }} posters={["scene-vlogger", "podcast", "ed-interview"]} />
    </ProductShell>
  );
}
