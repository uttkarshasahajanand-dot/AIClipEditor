"use client";

import Link from "next/link";
import { PlatformIcon } from "@/components/home/primitives";
import { useT } from "@/lib/i18n";
import { DEMO_ACCOUNTS } from "@/lib/studio/demo-data";
import { PLATFORMS, type PlatformId } from "@/lib/studio/platforms";
import { setAccount, useStudio } from "@/lib/studio/store";
import { Badge, Btn, toast } from "../ui";
import { Section, ring } from "./shared";

const LIST: PlatformId[] = ["instagram", "youtube", "tiktok", "facebook", "linkedin"];

/**
 * Connect and disconnect switches for the Studio's demo accounts. Nothing here signs in to a real platform: the
 * switches only change what the Studio treats as connected, which is why every card says so.
 */
export function SocialAccounts() {
  const { t } = useT();
  const s = useStudio();
  const count = LIST.filter((p) => s.accounts[p]).length;
  return (
    <Section
      id="social"
      icon="link"
      title={t("settings.social.title")}
      hint={t("settings.social.hint", { count, total: LIST.length })}
      action={<Link href="/app/accounts" className={`rounded text-[13px] font-medium text-lp-sky hover:underline ${ring}`}>{t("settings.social.manage")}</Link>}
    >
      <ul className="m-0 grid list-none gap-3 p-0 min-[640px]:grid-cols-2">
        {LIST.map((id) => {
          const on = s.accounts[id];
          const p = PLATFORMS[id];
          return (
            <li key={id} className={`flex flex-col gap-4 rounded-xl border p-4 transition-colors duration-200 ${on ? "border-lp-blue2/30 bg-hm-ink/[0.045]" : "border-lp-line bg-hm-ink/[0.02] hover:bg-hm-ink/[0.04]"}`}>
              <div className="flex items-center gap-3">
                <span className="grid size-11 flex-none place-items-center rounded-xl text-hm-bg" style={{ background: p.tint }}><PlatformIcon id={id} className="size-[22px]" /></span>
                <div className="min-w-0 flex-1">
                  <p className="m-0 truncate text-[14.5px] font-semibold">{p.short}</p>
                  <p className="m-0 truncate font-mono text-[11px] text-lp-muted">{on ? `${DEMO_ACCOUNTS[id].handle}` : t("settings.social.notConnected")}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone={on ? "lime" : "neutral"}>{on ? t("settings.social.demoConnected") : t("settings.social.off")}</Badge>
                <Btn
                  size="sm"
                  variant={on ? "ghost" : "soft"}
                  className="min-w-0 flex-1"
                  aria-label={t(on ? "settings.social.disconnectAria" : "settings.social.connectAria", { platform: p.short })}
                  onClick={() => { setAccount(id, !on); toast(t(on ? "settings.social.disconnectedToast" : "settings.social.connectedToast", { platform: p.short })); }}
                >
                  {on ? t("settings.social.disconnect") : t("settings.social.connect")}
                </Btn>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-lp-muted">{t("settings.social.note")}</p>
    </Section>
  );
}
