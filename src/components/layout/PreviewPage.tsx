import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import type { FeaturePreview } from "@/data/feature-previews";

/** An honest placeholder page for a navbar link that has no full page yet. */
export function PreviewPage({ page, label }: { page: FeaturePreview; label: string }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#09090b]">
        <section className="mx-auto flex w-full max-w-[864px] flex-col items-center gap-6 px-6 py-24 text-center min-[768px]:py-[140px]">
          <p className="m-0 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm leading-[17px] font-medium text-white/80">{label}</p>
          <h1 className="m-0 text-[clamp(38px,8vw,60px)] leading-[1.1] font-semibold tracking-[-0.04em] text-white">{page.name}</h1>
          <p className="m-0 text-xl leading-[30px] text-white/60">{page.tagline}</p>
          <p className="m-0 max-w-[620px] rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-base leading-6 text-white/70">{page.body}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={page.related.href} className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-base font-medium text-black transition-colors duration-200 hover:bg-white/85">
              {page.related.label}
            </Link>
            <Link href="/" className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-6 text-base font-medium text-white transition-colors duration-200 hover:bg-white/10">
              Back to the homepage
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
