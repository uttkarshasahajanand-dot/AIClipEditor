"use client";

import Link from "next/link";
import { useMemo, useState, type KeyboardEvent } from "react";
import { Glow } from "@/components/landing/shared";
import { useSeen } from "@/components/landing/hooks";
import { Icon } from "@/components/studio/ui";
import { Head, Note, Reveal, Section } from "@/components/products/kit";
import { CARD, H1, LEAD } from "@/components/products/styles";
import { useAuth } from "@/lib/auth";
import { MAX_SAVING, PAID, PLANS, saving, TABLE, type Cell, type Cycle, type Plan, type PlanId } from "@/data/clipforge-plans";

const priceOf = (p: Plan, c: Cycle) => (c === "yearly" ? p.yearly : p.monthly);
const MAX_HOURS = 40;

/** A slow row of waveform bars behind the hero. Stops under reduced motion. */
function Waves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex h-[340px] items-center justify-center gap-[7px] overflow-hidden opacity-[0.1] [mask-image:radial-gradient(55%_100%_at_50%_0%,#000,transparent)]">
      {Array.from({ length: 72 }, (_, i) => (
        <span key={i} className="hm-wave block w-[5px] flex-none rounded-full bg-lp-ink" style={{ height: `${Math.round(28 + Math.abs(Math.sin(i * 0.55) * 54 + Math.sin(i * 1.7) * 22))}%`, animationDelay: `${(i % 18) * 90}ms`, animationDuration: "2.6s" }} />
      ))}
    </div>
  );
}

/** Monthly / yearly switch with a sliding thumb. Arrow keys move between the two options. */
function BillingToggle({ cycle, setCycle }: { cycle: Cycle; setCycle: (c: Cycle) => void }) {
  const opts: [Cycle, string][] = [["monthly", "Monthly"], ["yearly", "Yearly"]];
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); setCycle(cycle === "monthly" ? "yearly" : "monthly"); }
  };
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div role="radiogroup" aria-label="Billing period" onKeyDown={key} className="relative inline-grid grid-cols-2 rounded-full bg-lp-card p-1 ring-1 ring-lp-line">
        <span aria-hidden="true" className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-lp-blue transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${cycle === "yearly" ? "translate-x-full" : ""}`} />
        {opts.map(([id, label]) => (
          <button key={id} type="button" role="radio" aria-checked={cycle === id} tabIndex={cycle === id ? 0 : -1} onClick={() => setCycle(id)} className={`relative z-10 h-11 min-w-[110px] cursor-pointer rounded-full px-5 text-[14.5px] font-semibold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 ${cycle === id ? "text-lp-bg" : "text-lp-text2 hover:text-lp-ink"}`}>{label}</button>
        ))}
      </div>
      <span className={`rounded-full px-3.5 py-1.5 font-mono text-[11.5px] ring-1 transition-colors duration-300 ${cycle === "yearly" ? "bg-lp-blue2/15 text-lp-sky ring-lp-blue2/40" : "text-lp-muted ring-lp-line"}`}>Save up to {MAX_SAVING}% yearly</span>
    </div>
  );
}

function usePlanHref() {
  const { user } = useAuth();
  return (p: Plan) => (p.cta.href === "/register" && user ? "/app" : p.cta.href);
}

function PlanCard({ p, cycle, setCycle, i }: { p: Plan; cycle: Cycle; setCycle: (c: Cycle) => void; i: number }) {
  const href = usePlanHref()(p);
  const [ref, seen] = useSeen<HTMLDivElement>(0.15);
  const price = priceOf(p, cycle);
  const yearly = cycle === "yearly";
  const free = p.monthly === 0;
  const pct = saving(p);
  return (
    <div ref={ref} style={{ transitionDelay: seen ? `${i * 70}ms` : "0ms" }} className={`flex transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"} ${p.featured ? "min-[1180px]:-mt-4" : ""}`}>
      <article className={`${CARD} group relative flex w-full flex-col p-6 transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-lp-card2 motion-reduce:transition-none md:p-7 ${p.featured ? "!bg-lp-card2 !ring-2 !ring-lp-blue2/70 shadow-[0_30px_70px_-30px_rgb(0_0_0/0.8)]" : ""}`}>
        {p.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-lp-blue2 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] whitespace-nowrap text-lp-bg">MOST POPULAR</span>}
        <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">{p.best}</p>
        <h2 className="m-0 mt-2 font-lp text-[26px] font-semibold tracking-[-0.03em]">{p.name}</h2>
        <p className="m-0 mt-2 text-[14px] min-[700px]:min-h-[2.9em] leading-snug text-lp-muted">{p.blurb}</p>

        <div className="mt-6 min-[700px]:min-h-[132px]">
          <div key={`${cycle}-${p.id}`} className="hm-rise" style={{ animationDuration: "0.45s" }}>
            <div className="flex items-end gap-2">
              {yearly && !free && <span className="mb-2 font-mono text-[15px] text-lp-muted line-through">${p.monthly}</span>}
              <span className="font-lp text-[clamp(2.6rem,4vw,3.4rem)] leading-none font-semibold tracking-[-0.05em]">${price}</span>
              <span className="mb-1.5 text-[13px] text-lp-muted">{p.unit === "forever" ? "forever" : p.unit}</span>
            </div>
            <p className="m-0 mt-3 text-[13px] text-lp-text2">{free ? "Free, with no card" : yearly ? `Billed $${(p.yearly ?? 0) * 12} ${p.id === "business" ? "per seat, yearly" : "per year"}` : p.id === "business" ? "Billed monthly per seat" : "Billed monthly"}</p>
            {!free && (yearly
              ? <span className="mt-2.5 inline-block rounded-full bg-lp-blue2/15 px-2.5 py-1 font-mono text-[11px] text-lp-sky ring-1 ring-lp-blue2/30">Save {pct}%</span>
              : <button type="button" onClick={() => setCycle("yearly")} className="mt-2.5 cursor-pointer rounded text-[12.5px] text-lp-sky underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-lp-blue2">Save {pct}% with yearly</button>)}
          </div>
        </div>

        <Link href={href} className={`mt-6 inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold outline-none transition-[background-color,box-shadow,transform] duration-300 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card active:scale-[0.97] motion-reduce:transition-none ${p.featured ? "bg-lp-blue text-lp-bg hover:bg-lp-blue2" : "text-lp-ink ring-1 ring-lp-ink/25 hover:bg-lp-ink/[0.08] hover:ring-lp-ink/50"}`}>{p.cta.label}</Link>
        <p className="m-0 mt-2.5 min-h-[1.2em] text-center font-mono text-[11px] text-lp-muted">{p.cta.note ?? ""}</p>

        <div className="mt-5 border-t border-lp-line pt-5">
          <div className="flex items-baseline justify-between text-[13px]"><span className="font-medium">{p.allowance}</span></div>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-lp-ink/10" role="img" aria-label={`${p.hours ?? 0} of ${MAX_HOURS} source hours on the scale`}><div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-1000 ease-out motion-reduce:transition-none" style={{ width: seen ? `${Math.max(4, ((p.hours ?? 0) / MAX_HOURS) * 100)}%` : "0%" }} /></div>
          <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">
            {p.features.map((f) => (
              <li key={f} className={`flex items-start gap-2.5 text-[14px] leading-snug ${f.startsWith("Everything") ? "font-medium text-lp-ink" : "text-lp-text2"}`}>
                <span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-lp-ink/10 text-lp-sky"><Icon name="check" className="size-3" /></span>{f}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

function EnterpriseStrip() {
  const p = PLANS.find((x) => x.id === "enterprise")!;
  return (
    <Reveal className="mt-4">
      <div className={`${CARD} grid items-center gap-6 p-6 min-[900px]:grid-cols-[1fr_1.3fr_auto] md:p-8`}>
        <div>
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">{p.best}</p>
          <h2 className="m-0 mt-2 font-lp text-[26px] font-semibold tracking-[-0.03em]">{p.name} <span className="text-lp-sky">Custom</span></h2>
          <p className="m-0 mt-2 text-[14px] leading-snug text-lp-muted">{p.blurb}</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-2.5 p-0 min-[560px]:grid-cols-2">{p.features.map((f) => <li key={f} className="flex items-center gap-2.5 text-[14px] text-lp-text2"><Icon name="check" className="size-4 text-lp-sky" />{f}</li>)}</ul>
        <Link href={p.cta.href} className="inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold text-lp-ink ring-1 ring-lp-ink/25 outline-none transition-colors hover:bg-lp-ink/[0.08] hover:ring-lp-ink/50 focus-visible:ring-2 focus-visible:ring-lp-blue2">{p.cta.label}</Link>
      </div>
    </Reveal>
  );
}

/** Recommends a plan from how much long video someone records. A guide, not a quote. */
function Finder({ cycle }: { cycle: Cycle }) {
  const [hours, setHours] = useState(8);
  const [sched, setSched] = useState(true);
  const [team, setTeam] = useState(false);
  const href = usePlanHref();
  const id: PlanId = team ? "business" : hours <= 1 && !sched ? "free" : hours <= 5 ? "starter" : hours <= 20 ? "pro" : "business";
  const rec = PLANS.find((p) => p.id === id)!;
  const price = priceOf(rec, cycle);
  const reason = team ? "Shared workspace, roles and a team calendar." : hours > 20 ? "More source hours than Pro covers." : id === "free" ? "A few videos a month fits the free plan." : id === "starter" ? "Enough hours and scheduling for a weekly rhythm." : "Room for a steady, multi-platform schedule.";
  const toggle = (label: string, on: boolean, fn: (v: boolean) => void) => (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl bg-lp-bg px-4 py-3 text-[14px] ring-1 ring-lp-line">{label}
      <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => fn(!on)} className={`relative h-7 w-12 flex-none cursor-pointer rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${on ? "bg-lp-blue" : "bg-lp-ink/20"}`}><span className={`absolute top-1 left-1 size-5 rounded-full transition-transform ${on ? "translate-x-5 bg-lp-bg" : "bg-lp-ink"}`} /></button>
    </label>
  );
  return (
    <div className={`${CARD} grid gap-8 p-6 min-[900px]:grid-cols-[1.1fr_1fr] md:p-10`}>
      <div>
        <label htmlFor="pf-hours" className="flex items-baseline justify-between text-[15px] text-lp-text2">Long video you record each month<span className="font-mono text-[20px] font-semibold text-lp-ink">{hours} {hours === 1 ? "hour" : "hours"}</span></label>
        <input id="pf-hours" type="range" min={0} max={60} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="mt-4 h-2 w-full cursor-pointer accent-[#D6C3A0]" />
        <div className="mt-2 flex justify-between font-mono text-[11px] text-lp-muted"><span>0</span><span>30</span><span>60+</span></div>
        <div className="mt-7 flex flex-col gap-2.5">{toggle("I want to schedule posts", sched, setSched)}{toggle("I work with a team", team, setTeam)}</div>
        <div className="mt-7 flex flex-col gap-2.5" aria-hidden="true">
          {PLANS.filter((p) => p.hours).map((p) => (
            <div key={p.id} className="flex items-center gap-3 text-[12.5px]"><span className={`w-16 flex-none ${p.id === id ? "font-semibold text-lp-ink" : "text-lp-muted"}`}>{p.name}</span>
              <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-lp-ink/10"><span className={`absolute inset-y-0 left-0 rounded-full transition-[background-color] duration-300 ${p.id === id ? "bg-lp-blue2" : "bg-lp-ink/25"}`} style={{ width: `${Math.max(3, ((p.hours ?? 0) / 40) * 100)}%` }} /><span className="absolute inset-y-[-3px] w-0.5 rounded bg-lp-ink transition-[left] duration-200" style={{ left: `${Math.min(100, (hours / 40) * 100)}%` }} /></span>
              <span className="w-8 flex-none text-right font-mono text-[11px] text-lp-muted">{p.hours}h</span></div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-lp-bg p-6 ring-1 ring-lp-line">
        <div key={id} className="hm-rise" style={{ animationDuration: "0.45s" }}>
          <p className="m-0 font-mono text-[11px] tracking-[0.14em] text-lp-muted uppercase">Suggested plan</p>
          <p className="m-0 mt-3 font-lp text-[clamp(2.2rem,5vw,3.2rem)] leading-none font-semibold tracking-[-0.04em]">{rec.name}</p>
          <p className="m-0 mt-3 text-[15px] leading-relaxed text-lp-text2">{reason}</p>
          <p className="m-0 mt-4 text-[14px] text-lp-muted">{rec.allowance}{price ? ` / $${price} ${rec.unit}` : " / free"}</p>
        </div>
        <Link href={href(rec)} className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-[background-color,transform] hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-bg active:scale-[0.97]">{rec.cta.label}</Link>
      </div>
    </div>
  );
}

function CellView({ v }: { v: Cell }) {
  if (v === true) return <span className="inline-flex items-center"><Icon name="check" className="size-[18px] text-lp-sky" /><span className="sr-only">Included</span></span>;
  if (v === false) return <span className="text-lp-muted/60"><span aria-hidden="true">&ndash;</span><span className="sr-only">Not included</span></span>;
  if (v === "Limited") return <span className="rounded-full bg-lp-ink/10 px-2.5 py-0.5 font-mono text-[11.5px] text-lp-text2">Limited</span>;
  return <span>{v}</span>;
}

/** A full table on wide screens; on phones, one plan at a time with a plan switcher. */
function CompareTable({ cycle }: { cycle: Cycle }) {
  const [plan, setPlan] = useState<PlanId>("pro");
  const href = usePlanHref();
  const idx = PLANS.findIndex((p) => p.id === plan);
  const cur = PLANS[idx];
  const show = (p: Plan) => { const x = priceOf(p, cycle); return x === null ? "Custom" : x === 0 ? "$0" : `$${x}`; };
  return (
    <div>
      {/* phones and small tablets */}
      <div className="min-[900px]:hidden">
        <div role="tablist" aria-label="Plan to compare" className="mb-4 flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
          {PLANS.map((p) => <button key={p.id} role="tab" aria-selected={plan === p.id} type="button" onClick={() => setPlan(p.id)} className={`h-11 flex-none cursor-pointer rounded-full px-5 text-[14px] font-medium outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${plan === p.id ? "bg-lp-blue text-lp-bg ring-lp-blue" : "text-lp-text2 ring-lp-line hover:bg-lp-card2"}`}>{p.name}</button>)}
        </div>
        <div key={plan} className={`${CARD} hm-rise overflow-hidden`} style={{ animationDuration: "0.4s" }}>
          <div className="flex items-center justify-between gap-3 border-b border-lp-line p-5">
            <div><p className="m-0 text-[18px] font-semibold">{cur.name}</p><p className="m-0 mt-0.5 font-mono text-[12px] text-lp-muted">{show(cur)} {cur.monthly ? cur.unit : ""}</p></div>
            <Link href={href(cur)} className="inline-flex h-10 items-center rounded-full bg-lp-blue px-5 text-[14px] font-semibold text-lp-bg outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2">{cur.cta.label}</Link>
          </div>
          {TABLE.map((g) => (
            <div key={g.group}>
              <p className="m-0 bg-lp-bg px-5 py-2.5 font-mono text-[10.5px] tracking-[0.14em] text-lp-sky uppercase">{g.group}</p>
              <dl className="m-0 divide-y divide-lp-line">
                {g.rows.map((r) => <div key={r.name} className="flex items-center justify-between gap-4 px-5 py-3.5 text-[14px]"><dt className="text-lp-text2">{r.name}</dt><dd className="m-0 text-right font-medium">{<CellView v={r.v[idx]} />}</dd></div>)}
              </dl>
            </div>
          ))}
        </div>
      </div>

      {/* wide screens */}
      <div className={`${CARD} hidden min-[900px]:block`}>
        <table className="w-full border-separate border-spacing-0 text-left text-[14px]">
          <caption className="sr-only">Feature comparison across ClipForge AI plans</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky top-16 z-20 w-[26%] rounded-tl-2xl border-b border-lp-line bg-lp-card p-5 align-bottom font-mono text-[11px] font-normal tracking-[0.14em] text-lp-muted uppercase">Features</th>
              {PLANS.map((p, i) => (
                <th key={p.id} scope="col" className={`sticky top-16 z-20 border-b border-lp-line p-5 align-bottom ${i === PLANS.length - 1 ? "rounded-tr-2xl" : ""} ${p.featured ? "border-t-2 border-t-lp-blue2 bg-lp-card2" : "bg-lp-card"}`}>
                  <span className="block text-[15px] font-semibold">{p.name}</span>
                  <span className="mt-1 block font-mono text-[12px] font-normal text-lp-muted">{show(p)}{p.monthly ? <span className="text-lp-muted/70"> / mo</span> : null}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE.map((g) => (
              <RowGroup key={g.group} g={g} />
            ))}
          </tbody>
        </table>
      </div>
      <Note className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1"><span className="inline-flex items-center gap-1.5"><Icon name="check" className="size-3.5 text-lp-sky" />Included</span><span className="inline-flex items-center gap-1.5"><span aria-hidden="true">&ndash;</span>Not included</span><span>Limited: a reduced version</span></Note>
    </div>
  );
}

function RowGroup({ g }: { g: (typeof TABLE)[number] }) {
  return (
    <>
      <tr><th colSpan={6} scope="colgroup" className="border-b border-lp-line bg-lp-bg px-5 py-3 text-left font-mono text-[11px] font-normal tracking-[0.14em] text-lp-sky uppercase">{g.group}</th></tr>
      {g.rows.map((r) => (
        <tr key={r.name} className="group transition-colors hover:bg-lp-ink/[0.03]">
          <th scope="row" className="border-b border-lp-line px-5 py-3.5 text-left font-normal text-lp-text2">{r.name}</th>
          {r.v.map((c, i) => <td key={i} className={`border-b border-lp-line px-5 py-3.5 ${PLANS[i].featured ? "bg-lp-ink/[0.025]" : ""}`}><CellView v={c} /></td>)}
        </tr>
      ))}
    </>
  );
}

/** Hero, plan cards, plan finder and comparison: everything that reacts to the billing choice. */
export function PricingTop() {
  const [cycle, setCycle] = useState<Cycle>("yearly");
  const cards = useMemo(() => PLANS.filter((p) => p.id !== "enterprise"), []);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <Waves />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[56rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />Pricing / Preview</p>
            <h1 className={H1}>One video in. <Glow>A month of posts out.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[40rem]`}>ClipForge turns long recordings into captioned short clips you can edit, schedule and publish. Plans are measured in plain source hours, so you only pay for the video you bring.</p>
            <div className="mt-9"><BillingToggle cycle={cycle} setCycle={setCycle} /></div>
            <ul className="m-0 mt-7 flex list-none flex-wrap items-center justify-center gap-x-6 gap-y-2 p-0 text-[13px] text-lp-muted">
              {["A free plan with no card", "Yearly billing saves up to " + MAX_SAVING + "%", "Preview pricing: nothing can be bought yet"].map((t) => <li key={t} className="flex items-center gap-2"><Icon name="check" className="size-3.5 text-lp-sky" />{t}</li>)}
            </ul>
          </div>

          <div className="mt-12 grid items-stretch gap-4 md:mt-16 min-[700px]:grid-cols-2 min-[1180px]:grid-cols-4">
            {cards.map((p, i) => <PlanCard key={p.id} p={p} cycle={cycle} setCycle={setCycle} i={i} />)}
          </div>
          <EnterpriseStrip />
          <Note className="mx-auto mt-6 max-w-[52rem] text-center">These are proposed plans for a front-end demo. No payment is taken, no subscription is created and the limits are not enforced. The plan buttons open a free demo account.</Note>
        </div>
      </section>

      <Section tone="alt" id="find-your-plan">
        <Head eyebrow="Find your fit" title={<>How much video do <Glow>you record?</Glow></>} text="Move the slider and the suggestion follows. It is a guide to the proposed plans, not a quote." />
        <Reveal><Finder cycle={cycle} /></Reveal>
      </Section>

      <Section id="compare">
        <Head eyebrow="Compare plans" title="Every feature, side by side." text={`${PAID.length} paid plans, a free one and custom Enterprise, grouped by what you do with a video.`} />
        <CompareTable cycle={cycle} />
      </Section>
    </>
  );
}
