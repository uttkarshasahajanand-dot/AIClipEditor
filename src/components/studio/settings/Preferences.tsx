"use client";

import { useState } from "react";
import { saveProfileWithApi, type DemoUser } from "@/lib/auth";
import { useT, type Lang } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Badge, Btn, toast } from "../ui";
import { Eyebrow, Inset, Message, Row, Section, Toggle, field } from "./shared";

type Notify = { productUpdates: boolean; publishing: boolean; tips: boolean };

/** Appearance and motion (read from the device, as before), the interface language, and notification choices. */
export function Preferences({ user }: { user: DemoUser }) {
  const reduced = useReducedMotion();
  const { lang, languages, setLang, t, tm } = useT();
  const saved = user.preferences;
  const initial: Notify = { productUpdates: saved?.notifications.productUpdates ?? true, publishing: saved?.notifications.publishing ?? true, tips: saved?.notifications.tips ?? false };
  const [n, setN] = useState<Notify>(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const dirty = (Object.keys(n) as (keyof Notify)[]).some((k) => n[k] !== initial[k]);

  // Language is applied the moment it is chosen and saved to the account straight away.
  const [langBusy, setLangBusy] = useState(false);
  const [langError, setLangError] = useState("");
  const [langSaved, setLangSaved] = useState(false);
  async function chooseLanguage(code: Lang) {
    setLangError("");
    setLangSaved(false);
    setLangBusy(true);
    const r = await setLang(code);
    setLangBusy(false);
    if (r.ok) setLangSaved(true);
    else setLangError(r.error);
  }

  async function save() {
    setError("");
    setMessage("");
    setSaving(true);
    const r = await saveProfileWithApi({ preferences: { notifications: n } });
    setSaving(false);
    if (!r.ok) return setError(r.error);
    setMessage(t("settings.prefs.saved"));
    toast(t("settings.prefs.saved"));
  }

  const flip = (k: keyof Notify) => (v: boolean) => { setN((x) => ({ ...x, [k]: v })); setMessage(""); };

  return (
    <Section id="preferences" icon="globe" title={t("settings.prefs.title")} hint={t("settings.prefs.hint")}>
      <div className="grid gap-5">
        <Inset>
          <Eyebrow>{t("settings.prefs.appearance")}</Eyebrow>
          <dl className="m-0">
            <Row k={t("settings.prefs.theme")} icon="gear"><span className="inline-flex flex-wrap items-center gap-2">Graphite <Badge>{t("settings.prefs.onlyTheme")}</Badge></span></Row>
            <Row k={t("settings.prefs.animations")} icon="sparkles" v={reduced ? t("settings.prefs.reduced") : t("settings.prefs.on")} />
          </dl>
          <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-lp-muted">{t("settings.prefs.motionNote")}</p>
        </Inset>

        <Inset>
          <Eyebrow>{t("settings.prefs.language")}</Eyebrow>
          <label htmlFor="pref-lang" className="mb-1.5 block text-[13px] font-medium">{t("settings.prefs.interfaceLanguage")}</label>
          <select id="pref-lang" value={lang} disabled={langBusy} onChange={(e) => void chooseLanguage(e.target.value as Lang)} className={`${field} max-w-[320px]`}>
            {languages.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>)}
          </select>
          <p className="m-0 mt-2 text-[12px] text-lp-muted">{t("settings.prefs.languageNote")}</p>
          <p role="status" className="m-0 mt-2 min-h-[1.2em] text-[12.5px] text-green-600">{langBusy ? "" : langSaved ? t("settings.prefs.languageSaved") : ""}</p>
          {langError && <p role="alert" className="m-0 mt-1 text-[13px] text-red-500">{tm(langError)}</p>}
        </Inset>

        <Inset>
          <Eyebrow>{t("settings.prefs.notifications")}</Eyebrow>
          <Toggle checked={n.publishing} onChange={flip("publishing")} label={t("settings.prefs.publishing")} description={t("settings.prefs.publishingDesc")} />
          <Toggle checked={n.productUpdates} onChange={flip("productUpdates")} label={t("settings.prefs.product")} description={t("settings.prefs.productDesc")} />
          <Toggle checked={n.tips} onChange={flip("tips")} label={t("settings.prefs.tips")} description={t("settings.prefs.tipsDesc")} />
          <p className="m-0 mt-3 text-[12px] text-lp-muted">{t("settings.prefs.emailNote")}</p>
        </Inset>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Btn variant="lime" icon="check" disabled={!dirty || saving} onClick={save}>{saving ? t("common.saving") : t("settings.prefs.save")}</Btn>
        {dirty && !saving && <span className="text-[12.5px] text-lp-muted">{t("settings.prefs.unsaved")}</span>}
      </div>
      <Message error={error ? tm(error) : ""} message={message} />
    </Section>
  );
}
