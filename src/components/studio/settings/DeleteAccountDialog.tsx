"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { deleteAccountWithApi, type DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { Btn, toast } from "../ui";
import { field } from "./shared";

/**
 * The confirmation dialog for permanently deleting the account. It asks for the word DELETE plus the password (or the
 * account email for Google accounts) and then calls the authenticated DELETE /api/auth/account endpoint. Used by both
 * the Danger zone in Settings and the Profile popup, so there is one deletion flow.
 */
export function DeleteAccountDialog({ user, open, onClose }: { user: DemoUser; open: boolean; onClose: () => void }) {
  const { t, tm } = useT();
  const router = useRouter();
  const google = user.signInMethod === "Google";
  const [word, setWord] = useState("");
  const [secret, setSecret] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const first = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = () => {
    if (busy) return;
    setWord("");
    setSecret("");
    setError("");
    onClose();
    opener.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    first.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && !busy && close();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
    // close only depends on state that is read when the key is pressed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, busy]);

  if (!open) return null;

  const ready = word === "DELETE" && secret.trim().length > 0;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setError("");
    setBusy(true);
    const r = await deleteAccountWithApi(google ? { email: secret } : { password: secret });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    toast(t("server.deleted"));
    router.replace("/");
  }

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-4">
      <div onClick={close} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="del-title" aria-describedby="del-desc" className="relative w-full max-w-[460px] rounded-2xl border border-lp-line bg-hm-bg2 p-6 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]">
        <h3 id="del-title" className="m-0 text-[18px] font-semibold">{t("profile.deleteDialog.title")}</h3>
        <p id="del-desc" className="m-0 mt-2 text-[13.5px] leading-relaxed text-lp-muted">{t("profile.deleteDialog.before")} <span className="font-medium text-hm-ink">{user.email}</span> {t("profile.deleteDialog.after")}</p>

        <label className="mt-5 grid gap-1.5 text-[13px] font-medium">
          {google ? t("profile.deleteDialog.emailLabel") : t("profile.deleteDialog.passwordLabel")}
          <input ref={first} type={google ? "email" : "password"} autoComplete={google ? "off" : "current-password"} value={secret} onChange={(e) => setSecret(e.target.value)} className={field} />
        </label>
        <label className="mt-4 grid gap-1.5 text-[13px] font-medium">
          {t("profile.deleteDialog.wordLabel")}
          <input type="text" autoComplete="off" value={word} onChange={(e) => setWord(e.target.value)} placeholder="DELETE" className={field} />
        </label>

        {error && <p role="alert" className="m-0 mt-3 text-[13px] text-red-500">{tm(error)}</p>}

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Btn variant="ghost" disabled={busy} onClick={close}>{t("common.cancel")}</Btn>
          <Btn type="submit" variant="danger" icon="trash" disabled={!ready || busy}>{busy ? t("profile.deleteDialog.deleting") : t("profile.deleteDialog.confirm")}</Btn>
        </div>
      </form>
    </div>
  );
}
