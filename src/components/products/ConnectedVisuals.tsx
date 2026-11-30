"use client";

import { useEffect, useRef, useState } from "react";
import { Tag, Window } from "@/components/business/bizkit";
import { PlatformIcon } from "@/components/home/primitives";
import { Icon } from "@/components/studio/ui";
import { PLATFORM_LIST, type PlatformId } from "@/lib/studio/platforms";
import { setAccount, useStudio } from "@/lib/studio/store";
import { Note } from "./kit";

/**
 * The Studio's own connection switches, on a page. Connecting here is the same simulated switch as the
 * Accounts screen in the Studio: no password, no sign-in with the platform, and nothing is ever posted.
 */
export function AccountsPanel() {
  const { accounts } = useStudio();
  const [pending, setPending] = useState<PlatformId | null>(null);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const connected = PLATFORM_LIST.filter((p) => accounts[p.id]);
  const toggle = (id: PlatformId) => {
    if (accounts[id]) return setAccount(id, false);
    setPending(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setAccount(id, true); setPending(null); }, 900);
  };

  return (
    <Window title="Studio / Connected accounts" tag={<Tag kind="demo" />}>
      <div className="p-4 md:p-6">
        <ul className="m-0 grid list-none gap-3 p-0 min-[760px]:grid-cols-2">
          {PLATFORM_LIST.map((p) => {
            const on = !!accounts[p.id];
            const busy = pending === p.id;
            return (
              <li key={p.id} className={`flex items-center gap-3.5 rounded-xl bg-lp-bg p-3.5 ring-1 transition-[box-shadow] duration-300 ${on ? "ring-lp-blue2/50" : "ring-lp-line"}`}>
                <span className="grid size-11 flex-none place-items-center rounded-xl text-lp-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14.5px] font-medium">{p.name}</span>
                  <span className={`mt-0.5 flex items-center gap-1.5 truncate font-mono text-[11px] ${on ? "text-lp-sky" : "text-lp-muted"}`}>
                    <span className={`size-1.5 flex-none rounded-full ${on ? "bg-lp-sky" : busy ? "animate-pulse bg-lp-ink/60 motion-reduce:animate-none" : "border border-lp-muted"}`} />
                    {busy ? "Connecting..." : on ? `Connected (demo) / ${p.handle}` : "Not connected"}
                  </span>
                </span>
                <button type="button" disabled={busy} onClick={() => toggle(p.id)} aria-label={`${on ? "Disconnect" : "Connect"} ${p.name}`} className={`h-10 flex-none cursor-pointer rounded-full px-4 text-[13px] font-semibold outline-none transition-[background-color,transform] duration-200 focus-visible:ring-2 focus-visible:ring-lp-blue2 active:scale-[0.97] disabled:cursor-wait disabled:opacity-60 ${on ? "text-lp-text2 ring-1 ring-lp-line hover:bg-lp-ink/10" : "bg-lp-blue text-lp-bg hover:bg-lp-blue2"}`}>{on ? "Disconnect" : "Connect"}</button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-lp-card2/70 px-4 py-3 ring-1 ring-lp-line">
          <span className="text-[13.5px] font-medium">{connected.length === 0 ? "Nothing connected yet" : `${connected.length} of ${PLATFORM_LIST.length} connected`}</span>
          <span className="flex items-center gap-1.5">{connected.map((p) => <span key={p.id} className="grid size-7 place-items-center rounded-full bg-lp-ink/10 text-lp-text2"><PlatformIcon id={p.id} className="size-3.5" /></span>)}</span>
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-lp-muted"><Icon name="send" className="size-3.5" />{connected.length === 0 ? "Connect one to start publishing" : "Ready to choose in the composer"}</span>
        </div>
        <Note className="mt-4">These are the same switches as the Accounts screen in the Studio, saved in this browser. No password or permission is requested, and nothing is ever posted.</Note>
      </div>
    </Window>
  );
}
