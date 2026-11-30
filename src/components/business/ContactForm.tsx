"use client";

import Link from "next/link";
import { useId, useState } from "react";

type F = { name: string; email: string; company: string; size: string; message: string };
const EMPTY: F = { name: "", email: "", company: "", size: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SIZES = ["1-10 people", "11-50 people", "51-200 people", "201-1000 people", "1000+ people"];

function validate(f: F) {
  const e: Partial<Record<keyof F, string>> = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (!EMAIL.test(f.email.trim())) e.email = "Enter a valid work email, like name@company.com.";
  if (!f.company.trim()) e.company = "Enter your company.";
  if (!f.size) e.size = "Choose a team size.";
  if (f.message.trim().length < 10) e.message = "Tell us a little about what you want to make (at least 10 characters).";
  return e;
}

/** A contact form that validates and then shows a local success state. Nothing is sent anywhere. */
export function ContactForm() {
  const id = useId();
  const [f, setF] = useState<F>(EMPTY);
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((v) => ({ ...v, [k]: e.target.value }));
    if (err[k]) setErr((x) => ({ ...x, [k]: undefined }));
  };
  const field = "h-12 w-full rounded-lg border bg-lp-bg px-4 text-base text-lp-ink outline-none transition-colors placeholder:text-lp-muted focus:border-lp-blue2";
  if (done) {
    return (
      <div role="status" className="hm-rise flex flex-col items-start gap-4 rounded-[20px] border border-lp-line bg-lp-card p-8 motion-reduce:animate-none">
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-lp-blue text-lg font-bold text-lp-bg">✓</span>
        <h2 className="m-0 text-2xl leading-8 font-semibold text-lp-ink">Thanks, {f.name.split(" ")[0]}</h2>
        <p className="m-0 text-base leading-6 text-lp-muted">This is a preview, so your message was not sent anywhere and nobody will reply: there is no sales team behind this form yet. Your details were only checked in this browser tab and are cleared when you leave.</p>
        <div className="flex flex-wrap gap-3"><button type="button" onClick={() => { setF(EMPTY); setDone(false); }} className="h-11 cursor-pointer rounded-lg border border-lp-line px-5 text-sm font-medium text-lp-ink hover:bg-lp-ink/10">Fill in the form again</button><Link href="/pricing" className="grid h-11 place-items-center rounded-lg bg-lp-blue px-5 text-sm font-medium text-lp-bg hover:bg-lp-blue2">See preview pricing</Link></div>
      </div>
    );
  }
  const err1 = (k: keyof F) => <p id={`${id}-${k}-e`} role="alert" className={`m-0 mt-1.5 text-xs leading-4 text-lp-sky ${err[k] ? "" : "hidden"}`}>{err[k]}</p>;
  const bd = (k: keyof F) => (err[k] ? "border-lp-blue2" : "border-lp-line");
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); const v = validate(f); setErr(v); if (!Object.keys(v).length) setDone(true); }} className="flex flex-col gap-5 rounded-[20px] border border-lp-line bg-lp-card p-6 min-[768px]:p-8">
      <div className="grid gap-5 min-[560px]:grid-cols-2">
        <div><label htmlFor={`${id}-name`} className="mb-2 block text-sm font-medium text-lp-text2">Name</label><input id={`${id}-name`} autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={!!err.name} aria-describedby={`${id}-name-e`} className={`${field} ${bd("name")}`} placeholder="Your name" />{err1("name")}</div>
        <div><label htmlFor={`${id}-email`} className="mb-2 block text-sm font-medium text-lp-text2">Work email</label><input id={`${id}-email`} type="email" autoComplete="email" value={f.email} onChange={set("email")} aria-invalid={!!err.email} aria-describedby={`${id}-email-e`} className={`${field} ${bd("email")}`} placeholder="name@company.com" />{err1("email")}</div>
        <div><label htmlFor={`${id}-company`} className="mb-2 block text-sm font-medium text-lp-text2">Company</label><input id={`${id}-company`} autoComplete="organization" value={f.company} onChange={set("company")} aria-invalid={!!err.company} aria-describedby={`${id}-company-e`} className={`${field} ${bd("company")}`} placeholder="Company name" />{err1("company")}</div>
        <div><label htmlFor={`${id}-size`} className="mb-2 block text-sm font-medium text-lp-text2">Team size</label><select id={`${id}-size`} value={f.size} onChange={set("size")} aria-invalid={!!err.size} aria-describedby={`${id}-size-e`} className={`${field} ${bd("size")} cursor-pointer`}><option value="" className="bg-lp-bg">Select…</option>{SIZES.map((s) => <option key={s} className="bg-lp-bg">{s}</option>)}</select>{err1("size")}</div>
      </div>
      <div><label htmlFor={`${id}-msg`} className="mb-2 block text-sm font-medium text-lp-text2">What do you want to make?</label><textarea id={`${id}-msg`} rows={5} value={f.message} onChange={set("message")} aria-invalid={!!err.message} aria-describedby={`${id}-message-e`} className={`${field} ${bd("message")} h-auto resize-y py-3`} placeholder="For example: weekly clips from our livestreams for six channels" />{err1("message")}</div>
      <button type="submit" className="h-14 cursor-pointer rounded-lg bg-lp-blue text-base font-medium text-lp-bg transition-colors hover:bg-lp-blue2">Send message</button>
      <p className="m-0 text-xs leading-4 text-lp-muted">Preview: submitting only checks the form here. Nothing is sent and no one will follow up.</p>
    </form>
  );
}
