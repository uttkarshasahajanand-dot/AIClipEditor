import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewPage } from "@/components/layout/PreviewPage";
import { featurePreviews } from "@/data/feature-previews";

export const dynamicParams = false;

export function generateStaticParams() {
  return featurePreviews.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = featurePreviews.find((x) => x.slug === slug);
  return { title: f ? `${f.name} | ClipForge AI` : "ClipForge AI" };
}

export default async function FeaturePreviewPage({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const f = featurePreviews.find((x) => x.slug === slug);
  if (!f) notFound();
  return <PreviewPage page={f} label="Feature preview" />;
}
