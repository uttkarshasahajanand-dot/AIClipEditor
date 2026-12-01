"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlatformIcon } from "@/components/home/primitives";
import { useAuth } from "@/lib/auth";
import { useT, type MessageKey } from "@/lib/i18n";
import { resetOnboarding, useOnboarding } from "@/lib/studio/onboarding";
import { PLATFORMS } from "@/lib/studio/platforms";
import { clearAll, resetAll, useStudio } from "@/lib/studio/store";
import { AvatarEditor } from "./AvatarEditor";
import { Glyph } from "./Chrome";
import { AccountInfo } from "./settings/AccountInfo";
import { DangerZone } from "./settings/DangerZone";
import { PersonalInfo } from "./settings/PersonalInfo";
import { PlanUsage } from "./settings/PlanUsage";
import { Preferences } from "./settings/Preferences";
import { Security } from "./settings/Security";
import { SocialAccounts } from "./settings/SocialAccounts";
import { Eyebrow, Row, Section, ring } from "./settings/shared";
import { Badge, Btn, Icon, toast } from "./ui";

const GOAL_LABEL: Record<string, MessageKey> = {
  creation: "settings.goal.creation",
  podcasting: "settings.goal.podcasting",
  business: "settings.goal.business",
  marketing: "settings.goal.marketing",
  agency: "settings.goal.agency",
};

/** The section menu: the same ids the cards use, in page order. Labels are message keys, translated when rendered. */
const SECTIONS: { id: string; label: MessageKey; icon: string }[] = [
  { id: "profile", label: "settings.nav.profile", icon: "user" },
  { id: "personal", label: "settings.nav.personal", icon: "edit" },
  { id: "account", label: "settings.nav.account", icon: "info" },
  { id: "plan", label: "settings.nav.plan", icon: "sparkles" },
  { id: "social", label: "settings.nav.social", icon: "link" },
  { id: "preferences", label: "settings.nav.preferences", icon: "globe" },
  { id: "workspace", label: "settings.nav.workspace", icon: "folder" },
  { id: "security", label: "settings.nav.security", icon: "lock" },
  { id: "danger", label: "settings.nav.danger", icon: "alert" },
];

/**
 * Highlights the menu entry of the section nearest the top of the screen. A clicked entry is highlighted straight away
 * and the scroll watcher stays quiet while the page scrolls there, so sections near the bottom (which cannot reach the
 * top of the screen) still show as selected.
 */
function useActiveSection() {
  const [active, setActive] = useState("profile");
  const lockedUntil = useRef(0);
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockedUntil.current) return;
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return { active, choose: (id: string) => { lockedUntil.current = Date.now() + 900; setActive(id); } };
}

/** Account and workspace settings. */
export function SettingsView() {
  const router = useRouter();
  const { t } = useT();
  const { user } = useAuth();
  const s = useStudio();
  const ob = useOnboarding(user?.id);
  const [editSignal, setEditSignal] = useState(0);
  const { active, choose } = useActiveSection();
  const ready = Boolean(user && s.ready);

  // The page first shows a placeholder while the account loads, so the browser's own jump to #plan finds nothing.
  // Once the sections exist, scroll to the one named in the address.
  useEffect(() => {
    if (!ready) return;
    const id = window.location.hash.slice(1);
    if (!id || !SECTIONS.some((x) => x.id === id)) return;
    const timer = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 50);
    return () => window.clearTimeout(timer);
  }, [ready]);

  if (!user || !s.ready) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-hm-card motion-reduce:animate-none" />;
  }

  const goals = (ob.profile?.goals ?? []).map((g) => (GOAL_LABEL[g] ? t(GOAL_LABEL[g]) : g));
  const platforms = ob.profile?.platforms ?? [];

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    choose(id);
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="lp-rise">
      <header className="mb-6 min-[1100px]:mb-8">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{t("settings.eyebrow")}</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{t("settings.title")}</h1>
        <p className="m-0 mt-2 max-w-[38rem] text-[14.5px] text-lp-text2/70">{t("settings.subtitle")}</p>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 min-[1100px]:grid-cols-[210px_minmax(0,1fr)] min-[1100px]:gap-10">
        {/* Section menu: a sticky list on wide screens, a scrolling row of chips on small ones. */}
        <nav aria-label={t("settings.nav.aria")} className="sticky top-16 z-20 -mx-4 min-w-0 border-b border-lp-line bg-hm-bg/90 px-4 py-2.5 backdrop-blur-xl min-[768px]:-mx-8 min-[768px]:px-8 min-[1100px]:top-24 min-[1100px]:mx-0 min-[1100px]:h-fit min-[1100px]:self-start min-[1100px]:border-0 min-[1100px]:bg-transparent min-[1100px]:p-0 min-[1100px]:backdrop-blur-none">
          <ul className="m-0 flex list-none gap-2 overflow-x-auto p-0 [mask-image:linear-gradient(90deg,#000_90%,transparent)] [&::-webkit-scrollbar]:hidden min-[1100px]:flex-col min-[1100px]:gap-0.5 min-[1100px]:overflow-visible min-[1100px]:[mask-image:none]">
            {SECTIONS.map((x) => (
              <li key={x.id} className="flex-none">
                <a
                  href={`#${x.id}`}
                  onClick={go(x.id)}
                  aria-current={active === x.id ? "true" : undefined}
                  className={`relative flex h-9 items-center gap-2.5 rounded-full px-3.5 text-[13px] font-medium whitespace-nowrap ring-1 transition-colors duration-200 min-[1100px]:h-auto min-[1100px]:min-h-10 min-[1100px]:w-full min-[1100px]:py-2 min-[1100px]:whitespace-normal min-[1100px]:rounded-lg min-[1100px]:px-3.5 min-[1100px]:ring-0 ${ring} ${
                    active === x.id
                      ? "bg-hm-ink text-hm-bg ring-hm-ink min-[1100px]:bg-hm-ink/[0.08] min-[1100px]:text-hm-ink"
                      : `ring-lp-line hover:bg-hm-ink/[0.07] hover:text-hm-ink ${x.id === "danger" ? "text-[#ff9b9b]/85" : "text-lp-text2"}`
                  }`}
                >
                  {active === x.id && <span aria-hidden="true" className="absolute top-2.5 bottom-2.5 left-0 hidden w-0.5 rounded-full bg-lp-blue2 min-[1100px]:block" />}
                  <Glyph name={x.icon} className="size-4 max-[1099px]:hidden" />
                  {t(x.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 max-w-[860px] flex-col gap-5">
          {/* Profile header */}
          <div id="profile" className="scroll-mt-32 min-[1100px]:scroll-mt-24">
            <AvatarEditor user={user} onEditProfile={() => setEditSignal((n) => n + 1)} />
          </div>

          <PersonalInfo user={user} editSignal={editSignal} />
          <AccountInfo user={user} />
          <PlanUsage />
          <SocialAccounts />
          <Preferences user={user} />

          {/* Welcome tour and demo data: unchanged features, grouped as the workspace. */}
          <div id="workspace" className="@container scroll-mt-32 min-[1100px]:scroll-mt-24">
            <div className="grid gap-5 @3xl:grid-cols-2">
              <Section
                id="tour"
                icon="sparkles"
                title={t("settings.tour.title")}
                hint={t("settings.tour.hint")}
                action={<Badge tone={ob.profile?.done ? "lime" : "neutral"}>{ob.profile?.done ? t("settings.tour.finished") : ob.profile?.skipped ? t("settings.tour.skipped") : t("settings.tour.notStarted")}</Badge>}
              >
                <Eyebrow>{t("settings.tour.goals")}</Eyebrow>
                {goals.length ? (
                  <ul className="m-0 mb-5 flex list-none flex-wrap gap-2 p-0">
                    {goals.map((g) => <li key={g} className="rounded-full bg-hm-ink/10 px-3 py-1.5 text-[13px] text-lp-text2">{g}</li>)}
                  </ul>
                ) : (
                  <p className="m-0 mb-5 text-[13.5px] text-lp-muted">{t("settings.tour.noGoals")}</p>
                )}

                <Eyebrow>{t("settings.tour.platforms")}</Eyebrow>
                {platforms.length ? (
                  <ul className="m-0 mb-5 flex list-none flex-wrap gap-2 p-0">
                    {platforms.map((p) => (
                      <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-hm-ink/10 px-3 py-1.5 text-[13px] text-lp-text2">
                        <PlatformIcon id={p} className="size-3.5" />
                        {PLATFORMS[p].short}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="m-0 mb-5 text-[13.5px] text-lp-muted">{t("settings.tour.noPlatforms")}</p>
                )}

                <div className="flex flex-wrap gap-2">
                  <Link href="/app/welcome" className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-1.5 text-[13.5px] font-semibold ring-1 ring-lp-ink/25 transition-colors hover:bg-hm-ink/[0.07] ${ring}`}>
                    <Icon name="sparkles" className="size-4" />
                    {t("settings.tour.open")}
                  </Link>
                  <Btn size="md" variant="ghost" icon="retry" onClick={() => { resetOnboarding(user.id); toast(t("settings.tour.reset")); router.push("/app/welcome"); }}>
                    {t("settings.tour.startOver")}
                  </Btn>
                </div>
              </Section>

              <Section id="demo-data" icon="folder" title={t("settings.demo.title")} hint={t("settings.demo.hint")}>
                <dl className="m-0">
                  <Row k={t("settings.demo.projects")} v={String(s.projects.length)} />
                  <Row k={t("settings.demo.clips")} v={String(s.clips.length)} />
                  <Row k={t("settings.demo.scheduled")} v={String(s.posts.filter((p) => p.status === "scheduled").length)} />
                  <Row k={t("settings.demo.history")} v={String(s.posts.filter((p) => p.status !== "scheduled").length)} />
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-lp-line pt-5">
                  <Btn
                    variant="ghost"
                    icon="retry"
                    onClick={() => {
                      if (window.confirm(t("settings.demo.restoreConfirm"))) {
                        resetAll();
                        toast(t("settings.demo.restored"));
                      }
                    }}
                  >
                    {t("settings.demo.restore")}
                  </Btn>

                  <Btn
                    variant="danger"
                    icon="trash"
                    onClick={() => {
                      if (window.confirm(t("settings.demo.clearConfirm"))) {
                        clearAll();
                        toast(t("settings.demo.cleared"));
                      }
                    }}
                  >
                    {t("settings.demo.clear")}
                  </Btn>
                </div>
                <p className="m-0 mt-3 text-[12.5px] text-lp-muted">{t("settings.demo.footnote")}</p>
              </Section>
            </div>
          </div>

          <Security user={user} />
          <DangerZone user={user} />
        </div>
      </div>
    </div>
  );
}
