"use client";

import Link from "next/link";
import { useState } from "react";
import { BUSINESS_FEATURES, PLAN, PRO_FEATURES, STARTER_FEATURES, TABLE, type Cycle } from "@/data/pricing";
import { START_HREF } from "@/data/home";
import { ArrowIcon, CheckGlyph, Em, Eyebrow } from "./primitives";

/** Reads a Free-plan cell from the full comparison table so the two pages never disagree. */
function freeCell(name: string): string {
  for (const g of TABLE) {
    const r = g.rows.find((row) => row[0] === name);
    if (r) return r[2]?.[0] ?? "Included";
  }
  return "Included";
}

type Plan = { name: string; blurb: string; price: string; sub: string; cta: string; href: string; items: string[]; featured?: boolean };

export function PricingPreview() {
  const [cycle, setCycle] = useState<Cycle>("yearly");
  const starter = PLAN.starter[cycle];
  const pro = PLAN.pro[cycle];
  const plans: Plan[] = [
    { name: "Free", blurb: "Try the workflow", price: "$0", sub: "no card needed", cta: "Start for free", href: START_HREF, items: ["AI clipping", `Animated captions: ${freeCell("Animated caption templates").toLowerCase()}`, `MP4 export: ${freeCell("Export as MP4")}`] },
    { name: "Starter", blurb: "For individual creators", price: `$${starter}`, sub: "per month", cta: "See Starter", href: "/pricing", items: STARTER_FEATURES.slice(0, 3) },
    { name: "Pro", blurb: "For pros and small teams", price: `$${pro}`, sub: "per month", cta: "See Pro", href: "/pricing", items: ["Everything in Starter, plus:", ...PRO_FEATURES.slice(0, 3)], featured: true },
    { name: "Business", blurb: "For organizations", price: "Custom", sub: "talk to us", cta: "Contact us", href: "/contact", items: BUSINESS_FEATURES.slice(0, 3) },
  ];
  return (
    <section id="pricing" className="scroll-mt-16 bg-hm-paper2 py-20 text-hm-paper-ink md:py-32">
      <div className="mx-auto w-full max-w-[1360px] px-4 min-[1024px]:px-8">
        <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
          <div>
            <Eyebrow dark={false}>Pricing preview</Eyebrow>
            <h2 className="m-0 text-[clamp(2.1rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.04em] text-balance">
              Start free. <Em>Grow when you need to.</Em>
            </h2>
          </div>
          <div className="inline-flex self-start rounded-full bg-hm-paper-ink/10 p-1" role="group" aria-label="Billing">
            {(["monthly", "yearly"] as const).map((c) => (
              <button key={c} type="button" aria-pressed={cycle === c} onClick={() => setCycle(c)} className={`h-10 cursor-pointer rounded-full px-5 text-[14px] font-medium capitalize transition-colors duration-300 ${cycle === c ? "bg-hm-paper-ink text-hm-paper" : "text-hm-paper-ink/70 hover:text-hm-paper-ink"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-3 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4 min-[1100px]:gap-4">
          {plans.map((p) => (
            <article key={p.name} className={`flex flex-col rounded-[24px] p-6 transition-transform duration-500 hover:-translate-y-1 ${p.featured ? "bg-hm-paper-ink text-hm-paper shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]" : "bg-hm-paper ring-1 ring-hm-paper-ink/10"}`}>
              <h3 className="m-0 text-[22px] font-semibold tracking-tight">{p.name}</h3>
              <p className={`m-0 mt-1 text-[13.5px] ${p.featured ? "text-hm-paper/60" : "text-hm-paper-ink/55"}`}>{p.blurb}</p>
              <p className="m-0 mt-6 flex items-baseline gap-2">
                <span className="font-display text-[56px] leading-none">{p.price}</span>
                <span className={`text-[13px] ${p.featured ? "text-hm-paper/55" : "text-hm-paper-ink/50"}`}>{p.sub}</span>
              </p>
              <ul className="m-0 mt-6 flex flex-1 list-none flex-col gap-2.5 p-0">
                {p.items.map((t) => (
                  <li key={t} className="flex gap-2 text-[13.5px] leading-snug">
                    <CheckGlyph className={`mt-0.5 size-4 flex-none ${p.featured ? "text-hm-lime" : "text-hm-paper-ink"}`} />
                    {t}
                  </li>
                ))}
              </ul>
              <Link href={p.href} className={`mt-7 inline-flex h-11 items-center justify-center rounded-full text-[14px] font-semibold transition-transform duration-300 active:scale-[0.97] ${p.featured ? "bg-hm-lime text-hm-bg" : "bg-hm-paper-ink text-hm-paper"}`}>
                {p.cta}
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between">
          <p className="m-0 font-mono text-[11.5px] leading-relaxed text-hm-paper-ink/50">Preview pricing, not final. Nothing can be purchased yet.</p>
          <Link href="/pricing" className="group inline-flex items-center gap-1.5 text-[14px] font-semibold">
            Compare all plans
            <ArrowIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
