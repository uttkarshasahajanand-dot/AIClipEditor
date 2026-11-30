import Link from "next/link";
import type { Metadata } from "next";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = { title: "Page not found | ClipForge AI" };

const LINKS: [string, string, string][] = [
  ["Products", "/products", "Seven tools, one workflow"],
  ["Solutions", "/solutions", "For every kind of video team"],
  ["Pricing", "/pricing", "Proposed plans and a free tier"],
  ["Open the Studio", "/app", "Run the sample video"],
];

export default function NotFound() {
  return (
    <ProductShell>
      <section className="bg-lp-bg py-20 md:py-32">
        <div className="mx-auto w-full max-w-[900px] px-4 text-center">
          <p className="m-0 font-mono text-[12px] tracking-[0.14em] text-lp-sky uppercase">404</p>
          <h1 className={`${H1} mt-4`}>This page is not here.</h1>
          <p className={`${LEAD} mx-auto mt-5 max-w-[32rem]`}>The link may be old, or the page may have moved. These are good places to start.</p>
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 text-left min-[640px]:grid-cols-2">
            {LINKS.map(([t, h, d]) => <li key={h}><Link href={h} className="group flex items-center justify-between gap-4 rounded-2xl bg-lp-card p-5 ring-1 ring-lp-line outline-none transition-colors hover:bg-lp-card2 focus-visible:ring-2 focus-visible:ring-lp-blue2"><span><span className="block text-[16px] font-semibold">{t}</span><span className="mt-0.5 block text-[13.5px] text-lp-muted">{d}</span></span><span aria-hidden="true" className="text-lp-sky transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span></Link></li>)}
          </ul>
        </div>
      </section>
    </ProductShell>
  );
}
