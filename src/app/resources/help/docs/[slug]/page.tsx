import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HelpArticle } from "@/components/resources/help-center/HelpArticle";
import { HelpShell } from "@/components/resources/help-center/HelpShell";
import { DOCS, findDoc } from "@/data/help-docs";

export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = findDoc((await params).slug);
  return d ? { title: `${d.title} - ClipForge Help Center`, description: d.summary } : {};
}

export default async function HelpDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = findDoc((await params).slug);
  if (!d) notFound();
  return (
    <HelpShell current={d.slug}>
      <HelpArticle doc={d} />
    </HelpShell>
  );
}
