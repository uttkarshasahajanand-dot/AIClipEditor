import Link from "next/link";
import { ClipVideo } from "./ClipVideo";

const tiles = ["concert", "soccer", "studio-vlog", "guitar"];

/**
 * Closing call to action, as on the reference: a 36px headline and a white
 * pill over a dimmed wall of looping video (four real clips here).
 */
export function ClipCta() {
  return (
    <section aria-labelledby="ca-cta-title" className="relative isolate overflow-hidden py-24 min-[992px]:py-[150px]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 flex">
        {tiles.map((t) => (
          <div key={t} className="min-w-0 flex-1 max-[767px]:[&:nth-child(n+3)]:hidden">
            <ClipVideo name={t} className="size-full scale-105 brightness-[0.4]" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/30 to-[#09090b]/70" />
      </div>
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-10 px-6 text-center">
        <h2 id="ca-cta-title" className="m-0 text-[28px] leading-[1.15] font-semibold text-[#fafafa] min-[768px]:text-[36px] min-[768px]:leading-[41px]">
          Use ClipAnything to create professional clips from any video today.
        </h2>
        <Link
          href="/#get-started"
          className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#fafafa] px-8 text-base leading-6 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97]"
        >
          Try ClipAnything
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h10m-4-4 4 4-4 4" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
