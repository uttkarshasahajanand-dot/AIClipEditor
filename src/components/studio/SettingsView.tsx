"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlatformIcon } from "@/components/home/primitives";
import { useAuth } from "@/lib/auth";
import { resetOnboarding, useOnboarding } from "@/lib/studio/onboarding";
import { PLATFORMS } from "@/lib/studio/platforms";
import { clearAll, resetAll, useStudio } from "@/lib/studio/store";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Badge, Btn, Icon, Panel, toast } from "./ui";

const GOAL_LABEL: Record<string, string> = { creation: "Content creation", podcasting: "Podcasting", business: "Business", marketing: "Marketing", agency: "Agency work" };
const ring = "outline-none focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:ring-offset-2 focus-visible:ring-offset-hm-bg";

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex items-baseline justify-between gap-4 border-b border-lp-line py-3 last:border-0"><dt className="text-[13.5px] text-lp-muted">{k}</dt><dd className="m-0 min-w-0 truncate text-right text-[14px] font-medium">{v}</dd></div>;
}

/** Account and demo settings. Everything here lives in this browser. */
export function SettingsView() {
  const router = useRouter();
  const { user } = useAuth();
  const s = useStudio();
  const ob = useOnboarding(user?.id);
  const reduced = useReducedMotion();
  if (!user || !s.ready) return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-hm-card motion-reduce:animate-none" />;
  const goals = (ob.profile?.goals ?? []).map((g) => GOAL_LABEL[g] ?? g);
  const platforms = ob.profile?.platforms ?? [];
  const connected = Object.entries(s.accounts).filter(([, on]) => on).map(([p]) => p) as (keyof typeof PLATFORMS)[];

  return (
    <div className="lp-rise">
      <header className="mb-8">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">Settings</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">Your <span className="text-lp-sky">workspace.</span></h1>
        <p className="m-0 mt-2 max-w-[38rem] text-[14.5px] text-lp-text2/70">Everything here is stored in this browser. There is no server and no real account.</p>
      </header>

      <div className="grid gap-5 min-[1000px]:grid-cols-2">
        <Panel title="Profile" hint="A demo account, saved in this browser.">
          <div className="mb-2 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-lp-blue font-mono text-[18px] font-semibold text-hm-bg">{user.name.slice(0, 1).toUpperCase()}</span>
            <div className="min-w-0"><p className="m-0 truncate text-[17px] font-semibold">{user.name}</p><p className="m-0 truncate text-[13px] text-lp-muted">{user.email}</p></div>
          </div>
          <dl className="m-0"><Row k="Member since" v={new Date(user.createdAt).toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" })} /><Row k="Sign-in" v="Demo, this browser only" /></dl>
        </Panel>

        <Panel title="Welcome tour" hint="Your answers tailor the demo. Nothing leaves your browser." action={<Badge tone={ob.profile?.done ? "lime" : "neutral"}>{ob.profile?.done ? "Finished" : ob.profile?.skipped ? "Skipped" : "Not started"}</Badge>}>
          <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">Goals</p>
          {goals.length ? <ul className="m-0 mb-4 flex list-none flex-wrap gap-2 p-0">{goals.map((g) => <li key={g} className="rounded-full bg-hm-ink/10 px-3 py-1.5 text-[13px] text-lp-text2">{g}</li>)}</ul> : <p className="m-0 mb-4 text-[13.5px] text-lp-muted">No goals chosen yet.</p>}
          <p className="m-0 mb-2 font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">Platforms</p>
          {platforms.length ? <ul className="m-0 mb-4 flex list-none flex-wrap gap-2 p-0">{platforms.map((p) => <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-hm-ink/10 px-3 py-1.5 text-[13px] text-lp-text2"><PlatformIcon id={p} className="size-3.5" />{PLATFORMS[p].short}</li>)}</ul> : <p className="m-0 mb-4 text-[13.5px] text-lp-muted">No platforms chosen yet.</p>}
          <div className="flex flex-wrap gap-2">
            <Link href="/app/welcome" className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-[13.5px] font-semibold ring-1 ring-lp-ink/25 transition-colors hover:bg-hm-ink/[0.07] ${ring}`}><Icon name="sparkles" className="size-4" />Open the tour</Link>
            <Btn size="md" variant="ghost" icon="retry" onClick={() => { resetOnboarding(user.id); toast("Welcome tour reset."); router.push("/app/welcome"); }}>Start over</Btn>
          </div>
        </Panel>

        <Panel title="Connected accounts" hint="Demo switches. No real account is linked." action={<Link href="/app/accounts" className={`rounded text-[13px] font-medium text-lp-sky hover:underline ${ring}`}>Manage</Link>}>
          {connected.length ? <ul className="m-0 flex list-none flex-wrap gap-2 p-0">{connected.map((p) => <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-hm-ink/10 px-3 py-1.5 text-[13px] text-lp-text2"><PlatformIcon id={p} className="size-3.5" />{PLATFORMS[p].short}</li>)}</ul> : <p className="m-0 text-[13.5px] text-lp-muted">Nothing connected yet.</p>}
        </Panel>

        <Panel title="Appearance and motion">
          <dl className="m-0"><Row k="Theme" v="Graphite" /><Row k="Animations" v={reduced ? "Reduced (your device setting)" : "On"} /></dl>
          <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-lp-muted">Motion follows your device&apos;s reduce-motion setting. There is a single theme.</p>
        </Panel>

        <Panel title="Demo data" hint="Projects, clips, posts and connections saved in this browser." className="min-[1000px]:col-span-2">
          <dl className="m-0 grid gap-x-10 min-[700px]:grid-cols-2">
            <Row k="Projects" v={String(s.projects.length)} /><Row k="Clips" v={String(s.clips.length)} />
            <Row k="Scheduled posts" v={String(s.posts.filter((p) => p.status === "scheduled").length)} /><Row k="Posts in history" v={String(s.posts.filter((p) => p.status !== "scheduled").length)} />
          </dl>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Btn variant="ghost" icon="retry" onClick={() => { if (window.confirm("Restore the sample workspace? Your edits, uploads and new posts in this browser are replaced.")) { resetAll(); toast("Sample workspace restored."); } }}>Restore sample data</Btn>
            <Btn variant="danger" icon="trash" onClick={() => { if (window.confirm("Remove every project, clip, post and connection from this browser? You can restore the sample data afterwards.")) { clearAll(); toast("Workspace cleared."); } }}>Clear everything</Btn>
            <p className="m-0 text-[12.5px] text-lp-muted">Your account and welcome answers are kept.</p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
