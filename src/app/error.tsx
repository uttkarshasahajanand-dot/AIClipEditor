"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Shown when something on a page breaks while it is running. It offers a retry and a way back home. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="grid min-h-dvh place-items-center bg-lp-bg px-4 py-20 text-lp-ink">
      <div role="alert" className="mx-auto w-full max-w-[34rem] text-center">
        <p className="m-0 font-mono text-[12px] tracking-[0.14em] text-lp-sky uppercase">Something went wrong</p>
        <h1 className="m-0 mt-4 font-lp text-[clamp(2rem,6vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">That did not load as expected.</h1>
        <p className="m-0 mt-5 text-[16.5px] leading-relaxed text-lp-text2">Nothing you made has been lost. This is a front-end demo, and your demo data stays in this browser. Try again, or head back to the start.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
          <button type="button" onClick={reset} className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-lp-blue px-7 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-bg">Try again</button>
          <Link href="/" className="inline-flex h-12 items-center justify-center rounded-full px-7 text-[15px] font-medium ring-1 ring-lp-ink/25 outline-none transition-colors hover:bg-lp-ink/[0.07] focus-visible:ring-2 focus-visible:ring-lp-blue2">Back to the home page</Link>
        </div>
      </div>
    </main>
  );
}
