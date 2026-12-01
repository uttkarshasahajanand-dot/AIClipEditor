"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { logout, type DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { Badge, Btn } from "../ui";
import { Eyebrow, Inset, Row, Section } from "./shared";

function ChangePasswordForm({
  signInMethod,
}: {
  signInMethod?: string;
}) {
  const { t, tm } = useT();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError(t("server.passwordMismatch"));
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword,
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ? tm(data.error) : t("settings.security.changeFailed"));
        return;
      }

      setMessage(data.message ? tm(data.message) : t("server.passwordChanged"));
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      setError(t("settings.security.generic"));
    } finally {
      setLoading(false);
    }
  }

  if (signInMethod === "Google") {
    return (
      <div className="">
        <p className="m-0 text-[14px] font-semibold">{t("settings.security.googleTitle")}</p>
        <p className="m-0 mt-1 text-[13px] text-lp-muted">
          {t("settings.security.googleBody")}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className=""
    >
      <h3 className="m-0 text-[15px] font-semibold">{t("settings.security.changeTitle")}</h3>

      <p className="mb-4 mt-1 text-[12.5px] text-lp-muted">
        {t("settings.security.changeIntro")}
      </p>

      <div className="grid gap-3">
        <label className="grid gap-1.5 text-[13px]">
          {t("settings.security.current")}
          <input
            type="password"
            autoComplete="current-password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="h-10 rounded-lg border border-lp-line bg-hm-bg px-3 outline-none focus:ring-2 focus:ring-lp-blue2"
          />
        </label>

        <label className="grid gap-1.5 text-[13px]">
          {t("settings.security.new")}
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={72}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="h-10 rounded-lg border border-lp-line bg-hm-bg px-3 outline-none focus:ring-2 focus:ring-lp-blue2"
          />
        </label>

        <label className="grid gap-1.5 text-[13px]">
          {t("settings.security.confirm")}
          <input
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            maxLength={72}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="h-10 rounded-lg border border-lp-line bg-hm-bg px-3 outline-none focus:ring-2 focus:ring-lp-blue2"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-[13px] text-red-500">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="mt-3 text-[13px] text-green-600">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-4 rounded-lg bg-lp-blue px-4 py-2.5 text-[13px] font-semibold text-hm-bg transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? t("settings.security.updating") : t("settings.security.update")}
      </button>
    </form>
  );
}

/** Password, the current session and logging out. Google accounts see Google sign-in information instead of a password form. */
export function Security({ user }: { user: DemoUser }) {
  const router = useRouter();
  const { t } = useT();
  const google = user.signInMethod === "Google";
  return (
    <Section id="security" icon="lock" title={t("settings.security.title")} hint={google ? t("settings.security.hintGoogle") : t("settings.security.hintDefault")}>
      <div className="grid gap-5">
        <Inset>
          <ChangePasswordForm signInMethod={user.signInMethod} />
        </Inset>

        <Inset>
          <Eyebrow>{t("settings.security.session")}</Eyebrow>
          <dl className="m-0">
            <Row k={t("settings.security.device")} icon="monitor"><span className="inline-flex flex-wrap items-center gap-2">{t("settings.security.thisBrowser")} <Badge tone="lime">{t("settings.security.signedIn")}</Badge></span></Row>
            <Row k={t("settings.security.signedInWith")} icon="key" v={user.signInMethod === "Google" ? "Google" : t("settings.signIn.emailPassword")} />
          </dl>
          <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-lp-muted">{t("settings.security.sessionNote")}</p>
          <Btn className="mt-4" variant="ghost" icon="x" onClick={() => { logout(); router.replace("/"); }}>{t("settings.security.logout")}</Btn>
        </Inset>
      </div>
    </Section>
  );
}
