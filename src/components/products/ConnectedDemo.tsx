"use client";

import { useEffect, useRef, useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { ClipPlayer } from "@/components/studio/ClipPlayer";
import { Icon } from "@/components/studio/ui";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import { setAccount, useStudio } from "@/lib/studio/store";
import { Note } from "./kit";
import { CARD } from "./styles";
import { useSampleClips } from "./useClips";

const SCOPES = [
  { id: "publish", label: "Publish videos you choose", on: true },
  { id: "schedule", label: "Schedule posts for later", on: true },
  { id: "name", label: "Show your account name in ClipForge", on: true },
];

/**
 * A mock of the approval step a real connection would send you to. It asks for no password, it is not a sign-in with the
 * platform, and the only thing "Allow" does is flip the same demo switch the Studio's Accounts screen uses.
 */
export function ConnectFlow() {
  const { accounts } = useStudio();
  const [id, setId] = useState<PlatformId>("instagram");
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [scopes, setScopes] = useState(SCOPES.map((s) => s.on));
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const p = PLATFORM_LIST.find((x) => x.id === id)!;
  const on = !!accounts[id];

  const pick = (x: PlatformId) => { window.clearTimeout(timer.current); setId(x); setStep(0); };
  const allow = () => { setStep(2); timer.current = window.setTimeout(() => { setAccount(id, true); }, 700); };
  const steps = ["Choose", "Approve", "Done"];

  return (
    <Window title="ClipForge / Add an account" tag={<Tag kind="mockup">Simulated approval</Tag>}>
      <div className="grid gap-6 p-4 min-[900px]:grid-cols-[240px_1fr] md:p-6">
        <div role="radiogroup" aria-label="Platform" className="flex gap-2 overflow-x-auto pb-1 min-[900px]:flex-col min-[900px]:overflow-visible [&::-webkit-scrollbar]:hidden">
          {PLATFORM_LIST.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={id === x.id} onClick={() => pick(x.id)} className={`flex h-12 flex-none cursor-pointer items-center gap-3 rounded-xl px-4 text-left text-[14px] font-medium whitespace-nowrap outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${id === x.id ? "bg-lp-card2 text-lp-ink ring-lp-ink/30" : "text-lp-text2 ring-lp-line hover:bg-lp-card2/60"}`}>
              <PlatformIcon id={x.id} className="size-4" />{x.short}{accounts[x.id] && <span aria-label="connected" className="ml-auto size-1.5 rounded-full bg-lp-sky" />}
            </button>
          ))}
        </div>
        <div>
          <ol aria-label="Progress" className="m-0 mb-5 flex list-none items-center gap-2 p-0 font-mono text-[11px]">
            {steps.map((s, k) => <li key={s} className="flex items-center gap-2"><span className={`grid size-6 place-items-center rounded-full ${k <= step ? "bg-lp-blue text-lp-bg" : "ring-1 ring-lp-line text-lp-muted"}`}>{k + 1}</span><span className={k <= step ? "text-lp-ink" : "text-lp-muted"}>{s}</span>{k < 2 && <span aria-hidden="true" className="h-px w-6 bg-lp-line" />}</li>)}
          </ol>
          <div className="min-h-[300px] rounded-2xl bg-lp-bg p-5 ring-1 ring-lp-line md:p-7">
            {step === 0 && (
              <div key="s0" className="hm-rise flex h-full flex-col items-start justify-center gap-4" style={{ animationDuration: "0.4s" }}>
                <span className="grid size-14 place-items-center rounded-2xl text-lp-bg" style={{ background: p.tint }}><PlatformIcon id={id} className="size-7" /></span>
                <h3 className="m-0 text-[22px] font-semibold tracking-tight">{on ? `${p.name} is connected (demo)` : `Connect ${p.name}`}</h3>
                <p className="m-0 max-w-[30rem] text-[14.5px] leading-relaxed text-lp-muted">{on ? "You can disconnect it at any time. It will disappear from the composer straight away." : "A real connection sends you to the platform to approve access. This mock shows what that step could look like."}</p>
                {on
                  ? <button type="button" onClick={() => setAccount(id, false)} className="inline-flex h-12 cursor-pointer items-center rounded-full px-6 text-[15px] font-medium text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Disconnect {p.short}</button>
                  : <button type="button" onClick={() => setStep(1)} className="inline-flex h-12 cursor-pointer items-center rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-bg">Continue to {p.short}</button>}
              </div>
            )}
            {step === 1 && (
              <div key="s1" className="hm-rise" style={{ animationDuration: "0.4s" }}>
                <p className="m-0 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Mock approval screen / {p.short}</p>
                <h3 className="m-0 mt-2 text-[20px] font-semibold tracking-tight">ClipForge would like to</h3>
                <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
                  {SCOPES.map((s, k) => (
                    <li key={s.id}>
                      <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-lp-card px-4 py-3 text-[14px] ring-1 ring-lp-line">
                        <input type="checkbox" checked={scopes[k]} onChange={() => setScopes((v) => v.map((x, j) => (j === k ? !x : x)))} className="size-4 accent-[#D6C3A0]" />{s.label}
                      </label>
                    </li>
                  ))}
                </ul>
                <p className="m-0 mt-4 flex items-start gap-2 text-[13px] leading-snug text-lp-muted"><Icon name="info" className="mt-0.5 size-4 flex-none" />No password is asked for here, and nothing is sent to {p.short}.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" disabled={!scopes[0]} onClick={allow} className="inline-flex h-12 cursor-pointer items-center rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-bg disabled:cursor-default disabled:opacity-40">Allow</button>
                  <button type="button" onClick={() => setStep(0)} className="inline-flex h-12 cursor-pointer items-center rounded-full px-6 text-[15px] font-medium text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Cancel</button>
                </div>
                {!scopes[0] && <p role="status" className="m-0 mt-3 font-mono text-[11.5px] text-lp-sky">Publishing is needed to post your clips.</p>}
              </div>
            )}
            {step === 2 && (
              <div key="s2" className="hm-rise flex h-full min-h-[260px] flex-col items-start justify-center gap-4" style={{ animationDuration: "0.4s" }} aria-live="polite">
                <span className={`grid size-14 place-items-center rounded-full ${on ? "bg-lp-blue text-lp-bg" : "ring-1 ring-lp-line text-lp-muted"}`}>{on ? <Icon name="check" className="size-7" /> : <span className="size-4 animate-pulse rounded-full bg-lp-ink/60 motion-reduce:animate-none" />}</span>
                <h3 className="m-0 text-[22px] font-semibold tracking-tight">{on ? `${p.name} connected (demo)` : "Connecting..."}</h3>
                <p className="m-0 max-w-[30rem] text-[14.5px] leading-relaxed text-lp-muted">{on ? `${p.handle} now appears in the composer and in the Studio's Accounts screen. Nothing was posted.` : "Saving the demo connection in this browser."}</p>
                {on && <button type="button" onClick={() => setStep(0)} className="inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-[14px] font-medium text-lp-text2 outline-none ring-1 ring-lp-line transition-colors hover:bg-lp-ink/10 focus-visible:ring-2 focus-visible:ring-lp-blue2">Done</button>}
              </div>
            )}
          </div>
          <Note className="mt-4">A mockup of a connection flow. Real sign-in with these platforms is not implemented.</Note>
        </div>
      </div>
    </Window>
  );
}

/** Pick connected platforms for a clip and run a simulated publish. Connected state comes from the Studio store. */
export function PublishPrep() {
  const { accounts } = useStudio();
  const clips = useSampleClips();
  const clip = clips[0];
  const [sel, setSel] = useState<PlatformId[]>(["instagram", "tiktok"]);
  const [phase, setPhase] = useState<"idle" | "sending" | "sent">("idle");
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const live = sel.filter((x) => accounts[x]);
  const toggle = (id: PlatformId) => { setPhase("idle"); setSel((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])); };
  const send = () => { setPhase("sending"); timer.current = window.setTimeout(() => setPhase("sent"), 1100); };
  const over = (id: PlatformId) => { const p = PLATFORM_LIST.find((x) => x.id === id)!; return clip.end - clip.start > p.maxSeconds; };

  return (
    <Window title="Studio / Publish" tag={<Tag kind="demo" />}>
      <div className="grid gap-6 p-4 min-[800px]:grid-cols-[200px_1fr] md:p-6">
        <div className="mx-auto w-full max-w-[200px]"><ClipPlayer clip={{ ...clip, aspect: "9:16", layout: "fill" }} controls={false} active={false} /></div>
        <div>
          <p className="m-0 mb-3 font-mono text-[10.5px] tracking-[0.14em] text-lp-muted uppercase">Publish to</p>
          <ul className="m-0 grid list-none gap-2 p-0 min-[640px]:grid-cols-2">
            {PLATFORM_LIST.map((p) => {
              const ok = !!accounts[p.id];
              const checked = ok && sel.includes(p.id);
              return (
                <li key={p.id}>
                  {ok ? (
                    <button type="button" role="checkbox" aria-checked={checked} onClick={() => toggle(p.id)} className={`flex w-full cursor-pointer items-center gap-3 rounded-xl p-3 text-left outline-none ring-1 transition-colors focus-visible:ring-2 focus-visible:ring-lp-blue2 ${checked ? "bg-lp-card2 ring-lp-blue" : "bg-lp-bg ring-lp-line hover:bg-lp-card2/60"}`}>
                      <PlatformIcon id={p.id} className="size-4 flex-none text-lp-text2" /><span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-medium">{p.short}</span><span className="block truncate font-mono text-[10.5px] text-lp-muted">{over(p.id) ? "Clip is longer than this allows" : p.handle}</span></span>
                      <span className={`grid size-5 flex-none place-items-center rounded-md ${checked ? "bg-lp-blue text-lp-bg" : "ring-1 ring-lp-line"}`}>{checked && <Icon name="check" className="size-3" />}</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 rounded-xl bg-lp-bg p-3 ring-1 ring-lp-line">
                      <PlatformIcon id={p.id} className="size-4 flex-none text-lp-muted" /><span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] text-lp-muted">{p.short}</span><span className="block font-mono text-[10.5px] text-lp-muted">Not connected</span></span>
                      <button type="button" aria-label={`Connect ${p.name}`} onClick={() => { setAccount(p.id, true); setSel((l) => (l.includes(p.id) ? l : [...l, p.id])); setPhase("idle"); }} className="h-8 cursor-pointer rounded-full bg-lp-blue px-3 text-[12px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2">Connect</button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" disabled={!live.length || phase === "sending"} onClick={send} className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-lp-blue px-6 text-[15px] font-semibold text-lp-bg outline-none transition-colors hover:bg-lp-blue2 focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-lp-card disabled:cursor-default disabled:opacity-40"><Icon name="send" className="size-4" />{phase === "sending" ? "Sending..." : live.length ? `Publish to ${live.length} platform${live.length === 1 ? "" : "s"}` : "Choose a platform"}</button>
            <p aria-live="polite" className="m-0 font-mono text-[11.5px] text-lp-muted">{phase === "sent" ? `Done (Demo): ${live.length} simulated post${live.length === 1 ? "" : "s"}. Nothing was posted.` : live.length ? "A simulated publish" : "Connect and tick a platform to publish"}</p>
          </div>
        </div>
      </div>
    </Window>
  );
}

const ITEMS = [
  { icon: "link", title: "Approve on the platform", text: "A real connection would send you to the platform itself to grant access, so you never type a platform password into ClipForge." },
  { icon: "info", title: "Only what is needed", text: "Access would be limited to publishing and scheduling the videos you choose." },
  { icon: "undo", title: "Revoke in either place", text: "You could disconnect inside ClipForge or remove access from the platform's own settings." },
  { icon: "alert", title: "Nothing runs on its own", text: "Every post would still ask where it goes. A connection only makes a platform available." },
];

export function SecurityPanel() {
  return (
    <div className="grid gap-6 min-[1024px]:grid-cols-[1fr_1.2fr] min-[1024px]:gap-12">
      <div className={`${CARD} p-6 md:p-8`}>
        <Tag kind="demo">In this demo</Tag>
        <h3 className="m-0 mt-4 text-[22px] font-semibold tracking-tight">No sign-in, no permissions, no posting</h3>
        <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0 text-[14.5px] leading-snug text-lp-text2">
          {["A connection is a switch saved in this browser.", "No password or token is ever requested or stored.", "Nothing is sent to any social network.", "Disconnecting clears the switch straight away."].map((t) => <li key={t} className="flex items-start gap-3"><span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-lp-ink/10 text-lp-sky"><Icon name="check" className="size-3" /></span>{t}</li>)}
        </ul>
      </div>
      <div>
        <div className="mb-4"><Tag kind="planned">How a real connection would work</Tag></div>
        <div className="grid gap-3 min-[640px]:grid-cols-2">
          {ITEMS.map((i) => <div key={i.title} className={`${CARD} p-5`}><span className="grid size-9 place-items-center rounded-lg bg-lp-card2 text-lp-sky ring-1 ring-lp-line"><Icon name={i.icon} className="size-[18px]" /></span><h3 className="m-0 mt-4 text-[16px] font-semibold tracking-tight">{i.title}</h3><p className="m-0 mt-1.5 text-[14px] leading-relaxed text-lp-muted">{i.text}</p></div>)}
        </div>
      </div>
    </div>
  );
}
