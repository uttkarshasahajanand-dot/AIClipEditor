import Link from "next/link";
import { Clip } from "./Clip";

/**
 * Closing call to action, as on the reference: a 516px band with a looping
 * video under a dark overlay, a 352px column with a 40px/500 headline, a
 * 307x56 white pill and a small line under it.
 */
export function BrollCta() {
  return (
    <section aria-labelledby="broll-cta-title" className="relative isolate flex min-h-[516px] items-center overflow-hidden bg-[#09090b] py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Clip n="cta-bg" className="size-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/55 to-[#09090b]/75" />
      </div>
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center px-6">
        <div className="flex w-full max-w-[352px] flex-col items-center gap-6 text-center">
          <div className="flex flex-col gap-3">
            <h2 id="broll-cta-title" className="m-0 text-[32px] leading-[1.2] font-medium text-[#fafafa] min-[768px]:text-[40px] min-[768px]:leading-[51.2px]">
              Add B-Roll to your next video
            </h2>
          </div>
          <div className="flex flex-col items-center gap-6">
            <Link
              href="/#get-started"
              className="inline-flex h-14 w-[307px] max-w-full items-center justify-center rounded-full bg-[#fafafa] px-6 text-base leading-6 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97]"
            >
              Get free clips
            </Link>
            <p className="m-0 text-base leading-6 text-white/60">No account needed in this preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
