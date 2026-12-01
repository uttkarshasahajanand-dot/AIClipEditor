"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";
import { DEMO_PLAN } from "@/lib/studio/plan";
import { useStudio } from "@/lib/studio/store";
import { Badge } from "../ui";
import { Meter, Section, Stat, ring } from "./shared";

const PLAN = DEMO_PLAN;

/**
 * Plan and usage. There is no billing backend, so everything here is a labelled placeholder: the plan is fixed, the
 * credits are a made-up allowance, and usage is counted from the clips and posts in this browser.
 */
export function PlanUsage() {
  const { t, tp } = useT();
  const s = useStudio();
  const used = s.clips.length * PLAN.creditsPerClip;
  const posts = s.posts.filter((p) => p.status === "published" || p.status === "scheduled").length;
  const connected = Object.values(s.accounts).filter(Boolean).length;
  return (
    <Section id="plan" icon="sparkles" title={t("settings.plan.title")} hint={t("settings.plan.hint")} action={<Badge tone="amber">{t("settings.plan.badge")}</Badge>}>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[10.5px] tracking-[0.1em] text-lp-muted uppercase">{t("settings.plan.current")}</span>
        <span className="inline-flex items-center rounded-full bg-hm-ink px-3 py-1 text-[13px] font-semibold text-hm-bg">{t("plan.free")}</span>
        <span className="text-[12.5px] text-lp-muted">{t("settings.plan.noPayment")}</span>
      </div>

      <div className="grid gap-3 min-[560px]:grid-cols-3">
        <Stat label={t("settings.plan.creditsLeft")} value={Math.max(0, PLAN.credits - used)} sub={t("settings.plan.creditsOf", { total: PLAN.credits })} />
        <Stat label={t("settings.plan.posts")} value={posts} sub={t("settings.plan.postsSub")} />
        <Stat label={t("settings.plan.accounts")} value={`${connected}/5`} sub={t("settings.plan.accountsSub")} />
      </div>

      <div className="mt-6 grid gap-4">
        <Meter label={t("settings.plan.creditsUsed")} value={used} max={PLAN.credits} />
        <Meter label={t("settings.plan.postsMeter")} value={posts} max={PLAN.postLimit} />
        <Meter label={t("settings.plan.connected")} value={connected} max={5} />
      </div>
      <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-lp-muted">{tp("settings.plan.note", s.clips.length)}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-lp-line pt-5">
        <Link href="/pricing" className={`inline-flex min-h-11 items-center gap-2 rounded-lg bg-lp-blue px-5 py-2 text-[14px] font-semibold text-hm-bg transition-[background-color,transform] duration-200 hover:bg-lp-blue2 active:scale-[0.97] ${ring}`}>{t("settings.plan.upgrade")}</Link>
        <span className="text-[12.5px] text-lp-muted">{t("settings.plan.upgradeHint")}</span>
      </div>
    </Section>
  );
}
