"use client";

import type { DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { Badge } from "../ui";
import { Row, Section } from "./shared";

/** Read-only account facts. Google accounts also get a short explanation of what that sign-in means. */
export function AccountInfo({ user }: { user: DemoUser }) {
  const { t, locale } = useT();
  const google = user.signInMethod === "Google";
  return (
    <Section id="account" icon="info" title={t("settings.account.title")} hint={t("settings.account.hint")}>
      <dl className="m-0">
        <Row k={t("settings.account.email")} icon="mail" v={user.email} />
        <Row k={t("settings.account.memberSince")} icon="calendar" v={new Date(user.createdAt).toLocaleDateString(locale, { month: "long", day: "numeric", year: "numeric" })} />
        <Row k={t("settings.account.signInMethod")} icon="key" v={user.signInMethod === "Google" ? "Google" : t("settings.signIn.emailPassword")} />
        <Row k={t("settings.account.status")} icon="shield"><Badge tone="lime">{t("settings.account.active")}</Badge></Row>
      </dl>
      {google && (
        <div className="mt-5 rounded-xl border border-lp-line bg-hm-ink/[0.04] p-4">
          <p className="m-0 text-[14px] font-semibold">{t("settings.account.googleTitle")}</p>
          <p className="m-0 mt-1 text-[13px] leading-relaxed text-lp-muted">
            {t("settings.account.googleBefore")}<span className="font-medium text-hm-ink">{user.email}</span>{t("settings.account.googleAfter")}{" "}
            <a href="https://myaccount.google.com/" target="_blank" rel="noopener noreferrer" className="text-lp-sky underline-offset-4 hover:underline">{t("settings.account.googleLink")}</a>
          </p>
        </div>
      )}
    </Section>
  );
}
