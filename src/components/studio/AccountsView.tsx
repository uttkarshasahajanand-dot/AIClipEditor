"use client";

import { PlatformIcon } from "@/components/home/primitives";
import { DEMO_ACCOUNTS } from "@/lib/studio/demo-data";
import { PLATFORM_LIST } from "@/lib/studio/platforms";
import { setAccount, useStudio } from "@/lib/studio/store";
import { Badge, Btn, Panel, toast } from "./ui";

export function AccountsView() {
  const s = useStudio();
  if (!s.ready) return <div className="h-96" aria-busy="true" />;
  const n = PLATFORM_LIST.filter((p) => s.accounts[p.id]).length;
  return (
    <div>
      <div className="mb-6">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-hm-lime uppercase">Accounts</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">Demo <span className="text-lp-sky">connections.</span></h1>
        <p className="m-0 mt-2 max-w-[40rem] text-[14px] text-hm-ink/55">These switches only simulate a connected account. No login, password or permission is requested and no real account is linked. {n} of {PLATFORM_LIST.length} connected.</p>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 min-[700px]:grid-cols-2 min-[1200px]:grid-cols-3">
        {PLATFORM_LIST.map((p) => {
          const on = s.accounts[p.id];
          const demo = DEMO_ACCOUNTS[p.id];
          const mine = s.posts.filter((x) => x.platform === p.id);
          const done = mine.filter((x) => x.status === "published").length;
          const queued = mine.filter((x) => x.status === "scheduled").length;
          const last = mine.filter((x) => x.status === "published").sort((a, b) => b.at - a.at)[0];
          return (
            <li key={p.id}>
              <Panel className="h-full">
                <div className="flex items-center gap-3">
                  <span className="grid size-12 flex-none place-items-center rounded-2xl text-hm-bg" style={{ background: p.tint }}><PlatformIcon id={p.id} className="size-6" /></span>
                  <div className="min-w-0 flex-1">
                    <h2 className="m-0 truncate text-[16px] font-semibold">{p.name}</h2>
                    <p className="m-0 truncate font-mono text-[11px] text-hm-ink/55">{on ? `${demo.name} / ${p.handle}` : "Not connected"}</p>
                  </div>
                  <Badge tone={on ? "lime" : "neutral"}>{on ? "Demo connected" : "Off"}</Badge>
                </div>
                {on && <p className="m-0 mt-3 text-[13px] leading-relaxed text-hm-ink/65">{demo.blurb}. <span className="text-hm-ink/55">{demo.since}.</span></p>}
                <dl className="m-0 mt-4 grid grid-cols-2 gap-2 text-[12.5px]">
                  {on && (
                    <>
                      <div className="rounded-xl bg-hm-ink/[0.05] p-2.5"><dt className="font-mono text-[10px] text-hm-ink/55 uppercase">Followers (demo)</dt><dd className="m-0 mt-0.5 font-medium">{demo.followers.toLocaleString()}</dd></div>
                      <div className="rounded-xl bg-hm-ink/[0.05] p-2.5"><dt className="font-mono text-[10px] text-hm-ink/55 uppercase">Posts here</dt><dd className="m-0 mt-0.5 font-medium">{done} published, {queued} queued</dd></div>
                    </>
                  )}
                  <div className="rounded-xl bg-hm-ink/[0.05] p-2.5"><dt className="font-mono text-[10px] text-hm-ink/55 uppercase">Best ratio</dt><dd className="m-0 mt-0.5 font-medium">{p.bestAspect}</dd></div>
                  <div className="rounded-xl bg-hm-ink/[0.05] p-2.5"><dt className="font-mono text-[10px] text-hm-ink/55 uppercase">Longest</dt><dd className="m-0 mt-0.5 font-medium">{p.maxSeconds >= 120 ? `${Math.round(p.maxSeconds / 60)} min` : `${p.maxSeconds}s`}</dd></div>
                </dl>
                {on && last && <p className="m-0 mt-3 truncate font-mono text-[11px] text-hm-ink/55">Last post: {last.title || last.clipTitle}</p>}
                <Btn variant={on ? "ghost" : "lime"} size="sm" className="mt-4 w-full" onClick={() => { setAccount(p.id, !on); toast(on ? `${p.short} demo account disconnected.` : `${p.short} demo account connected.`); }}>{on ? "Disconnect demo account" : "Connect demo account"}</Btn>
              </Panel>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
