"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { loginAsGuest, loginDemo, useAuth } from "@/lib/auth";
import { Divider, GoogleButton, PasswordField, Spinner, SuccessCard, TextField } from "./AuthShell";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Only ever send people back into the studio. */
export const safeNext = (n: string | null) => (n && n.startsWith("/app") && !n.startsWith("//") ? n : "/app");

export function LoginForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { ready, user } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [remember, setRemember] = useState(true);
  const [errs, setErrs] = useState<{ email?: string; pw?: string; form?: string }>({});
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [notice, setNotice] = useState<string | null>(null);
  const [forgot, setForgot] = useState(false);

  // Someone who is already signed in has no reason to be here.
  useEffect(() => {
    if (ready && user && phase === "idle") router.replace(next);
  }, [ready, user, phase, next, router]);

  const goIn = () => {
    setPhase("done");
    window.setTimeout(() => router.replace(next), 900);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const x: typeof errs = {};
    if (!EMAIL.test(email.trim())) x.email = "Enter a valid email address.";
    if (!pw) x.pw = "Enter your password.";
    setErrs(x);
    if (x.email || x.pw) return;
    setPhase("loading");
    await new Promise((r) => setTimeout(r, 800));
    const r = await loginDemo(email, pw, remember);
    if (!r.ok) {
      setPhase("idle");
      setErrs(r.field === "email" ? { email: r.error } : r.field === "password" ? { pw: r.error } : { form: r.error });
      return;
    }
    goIn();
  };

  if (phase === "done") return <SuccessCard title="Signed in (demo)" text="Opening your studio..." />;

  return (
    <div>
      <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">Welcome back</p>
      <h1 className="m-0 mt-3 text-[clamp(2rem,4vw,2.8rem)] leading-[1.02] font-semibold tracking-[-0.04em]">Log in to your <em className="font-display font-normal italic text-hm-lime">studio.</em></h1>
      <p className="m-0 mt-3 text-[15px] text-hm-ink/55">Pick up your clips where you left them.</p>

      <div className="mt-8">
        <GoogleButton label="Continue with Google" onClick={() => setNotice("Google sign-in is not connected in this demo. Use email below, or the demo account.")} />
        {notice && <p role="status" className="m-0 mt-3 rounded-xl bg-hm-ink/[0.07] px-4 py-3 text-[13px] leading-relaxed text-hm-ink ring-1 ring-hm-ink/15">{notice}</p>}
      </div>
      <Divider>or with email</Divider>

      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        {errs.form && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 px-4 py-3 text-[13.5px] text-[#ff9b9b]">{errs.form}</p>}
        <TextField label="Email" type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={email} error={errs.email} onChange={(e) => { setEmail(e.target.value); if (errs.email) setErrs({ ...errs, email: undefined }); }} />
        <PasswordField autoComplete="current-password" name="password" placeholder="Your password" value={pw} error={errs.pw} onChange={(e) => { setPw(e.target.value); if (errs.pw) setErrs({ ...errs, pw: undefined }); }} labelRight={<button type="button" onClick={() => setForgot((f) => !f)} className="cursor-pointer text-[12.5px] font-medium text-hm-ink/55 transition-colors hover:text-hm-lime">Forgot?</button>} />
        {forgot && <p role="status" className="hm-rise m-0 rounded-xl bg-hm-ink/[0.06] px-4 py-3 text-[13px] leading-relaxed text-hm-ink/70">Password reset is not available in this demo: nothing can be emailed. Create a new demo account, or use the demo account below.</p>}
        <label className="flex cursor-pointer items-center gap-3 text-[14px] text-hm-ink/75">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-[18px] cursor-pointer accent-[#D6C3A0]" />
          Keep me signed in on this browser
        </label>
        <button type="submit" disabled={phase === "loading"} className="mt-1 flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-hm-lime text-[15px] font-semibold text-hm-bg transition-[transform,box-shadow] duration-300 hover:shadow-[0_8px_36px_-8px_rgb(214_195_160/0.6)] active:scale-[0.98] disabled:opacity-70">
          {phase === "loading" ? <><Spinner />Logging in...</> : "Log in"}
        </button>
        <button type="button" onClick={async () => { setPhase("loading"); await loginAsGuest(); goIn(); }} disabled={phase === "loading"} className="flex h-12 cursor-pointer items-center justify-center rounded-full text-[14.5px] font-medium text-hm-ink ring-1 ring-hm-ink/20 transition-colors hover:bg-hm-ink/[0.08] disabled:opacity-60">
          Explore with the demo account
        </button>
      </form>

      <p className="m-0 mt-7 text-center text-[14px] text-hm-ink/55">New to ClipForge? <Link href="/register" className="font-semibold text-hm-lime underline-offset-4 hover:underline">Create a free account</Link></p>
    </div>
  );
}
