"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { passwordStrength, registerDemo, useAuth } from "@/lib/auth";
import { Divider, GoogleButton, PasswordField, Spinner, SuccessCard, TextField } from "./AuthShell";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TONES = ["bg-hm-ink/10", "bg-hm-ink/25", "bg-hm-ink/45", "bg-hm-lime/70", "bg-hm-lime"];

type Errs = Partial<Record<"name" | "email" | "pw" | "confirm" | "terms" | "form", string>>;

export function RegisterForm() {
  const router = useRouter();
  const { ready, user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [terms, setTerms] = useState(false);
  const [errs, setErrs] = useState<Errs>({});
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [notice, setNotice] = useState<string | null>(null);
  const strength = passwordStrength(pw);

  useEffect(() => {
    if (ready && user && phase === "idle") router.replace("/app");
  }, [ready, user, phase, router]);

  const clear = (k: keyof Errs) => errs[k] && setErrs({ ...errs, [k]: undefined });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const x: Errs = {};
    if (name.trim().length < 2) x.name = "Enter your name.";
    if (!EMAIL.test(email.trim())) x.email = "Enter a valid email address.";
    if (pw.length < 8) x.pw = "Use at least 8 characters.";
    else if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) x.pw = "Include at least one letter and one number.";
    if (confirm !== pw) x.confirm = "The passwords do not match.";
    if (!terms) x.terms = "Please accept the demo terms to continue.";
    setErrs(x);
    if (Object.keys(x).length) return;
    setPhase("loading");
    await new Promise((r) => setTimeout(r, 900));
    const r = await registerDemo(name, email, pw, true);
    if (!r.ok) {
      setPhase("idle");
      setErrs(r.field === "email" ? { email: r.error } : { form: r.error });
      return;
    }
    setPhase("done");
    window.setTimeout(() => router.replace("/app"), 1400);
  };

  if (phase === "done") return <SuccessCard title={`Welcome, ${name.trim().split(" ")[0]}`} text="Your demo account is ready. Opening the studio..." />;

  return (
    <div>
      <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">Start free</p>
      <h1 className="m-0 mt-3 text-[clamp(2rem,4vw,2.8rem)] leading-[1.02] font-semibold tracking-[-0.04em]">Make your first <em className="font-display font-normal italic text-hm-lime">clips.</em></h1>
      <p className="m-0 mt-3 text-[15px] text-hm-ink/55">Create a demo account and try the whole workflow, from upload to schedule.</p>

      <div className="mt-8">
        <GoogleButton label="Sign up with Google" onClick={() => setNotice("Google sign-up is not connected in this demo. Use the email form below.")} />
        {notice && <p role="status" className="m-0 mt-3 rounded-xl bg-hm-ink/[0.07] px-4 py-3 text-[13px] leading-relaxed text-hm-ink ring-1 ring-hm-ink/15">{notice}</p>}
      </div>
      <Divider>or with email</Divider>

      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {errs.form && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 px-4 py-3 text-[13.5px] text-[#ff9b9b]">{errs.form}</p>}
        <TextField label="Name" name="name" autoComplete="name" placeholder="Your name" value={name} error={errs.name} onChange={(e) => { setName(e.target.value); clear("name"); }} />
        <TextField label="Email" type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={email} error={errs.email} onChange={(e) => { setEmail(e.target.value); clear("email"); }} />
        <div>
          <PasswordField autoComplete="new-password" name="password" placeholder="At least 8 characters" value={pw} error={errs.pw} onChange={(e) => { setPw(e.target.value); clear("pw"); }} />
          <div className="mt-2.5 flex items-center gap-3" aria-live="polite">
            <div className="flex flex-1 gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${strength.score >= i ? TONES[strength.score] : "bg-hm-ink/10"}`} />)}
            </div>
            <span className="w-12 text-right font-mono text-[11px] text-hm-ink/55">{strength.label}</span>
          </div>
        </div>
        <PasswordField label="Confirm password" autoComplete="new-password" name="confirm" placeholder="Repeat your password" value={confirm} error={errs.confirm} onChange={(e) => { setConfirm(e.target.value); clear("confirm"); }} />
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-snug text-hm-ink/70">
            <input type="checkbox" checked={terms} onChange={(e) => { setTerms(e.target.checked); clear("terms"); }} aria-invalid={errs.terms ? true : undefined} className="mt-0.5 size-[18px] flex-none cursor-pointer accent-[#D6C3A0]" />
            <span>I understand this is a demo: my account stays in this browser, and I agree to the <Link href="/terms" className="text-hm-ink underline underline-offset-4">terms</Link> and <Link href="/privacy" className="text-hm-ink underline underline-offset-4">privacy notice</Link>.</span>
          </label>
          {errs.terms && <p role="alert" className="m-0 mt-1.5 text-[12.5px] text-[#ff8e8e]">{errs.terms}</p>}
        </div>
        <button type="submit" disabled={phase === "loading"} className="mt-1 flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-hm-lime text-[15px] font-semibold text-hm-bg transition-[transform,box-shadow] duration-300 hover:shadow-[0_8px_36px_-8px_rgb(214_195_160/0.6)] active:scale-[0.98] disabled:opacity-70">
          {phase === "loading" ? <><Spinner />Creating your demo account...</> : "Create free account"}
        </button>
      </form>

      <p className="m-0 mt-7 text-center text-[14px] text-hm-ink/55">Already have an account? <Link href="/login" className="font-semibold text-hm-lime underline-offset-4 hover:underline">Log in</Link></p>
    </div>
  );
}
