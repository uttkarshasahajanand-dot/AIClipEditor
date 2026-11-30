import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewPage } from "@/components/layout/PreviewPage";
import { resourcePreviews } from "@/data/feature-previews";

export const dynamicParams = false;

export function generateStaticParams() {
  return resourcePreviews.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = resourcePreviews.find((x) => x.slug === slug);
  return { title: f ? `${f.name} | ClipForge AI` : "ClipForge AI" };
}

export default async function ResourcePreviewPage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const f = resourcePreviews.find((x) => x.slug === slug);
  if (!f) notFound();
  return <PreviewPage page={f} label="Resources" />;
}
