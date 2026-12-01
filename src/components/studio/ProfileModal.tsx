"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { ProfileEdit } from "./ProfileEdit";
import { DeleteAccountDialog } from "./settings/DeleteAccountDialog";
import { Icon } from "./ui";

function Block({ label, action, children }: { label: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="border-t border-lp-line py-5 first:border-0 first:pt-0">
      <div className="flex items-center justify-between gap-3">
        <dt className="text-[14px] font-semibold">{label}</dt>
        {action}
      </div>
      <dd className="m-0 mt-2 text-[15px] break-words text-hm-ink">{children}</dd>
    </div>
  );
}

/**
 * A compact Profile popup: user name, email, team membership and Delete Account, plus an Edit Profile mode for the
 * photo, name, username, bio, website and location. Name and email come from the signed-in account. ClipForge has no
 * teams yet, so membership always reads "Not in a team". Delete Account opens the same confirmation dialog the
 * Settings page uses. The dialog's state lives in a child that only exists while the popup is open, so reopening the
 * popup always starts in the plain view with nothing left over from before.
 */
export function ProfileModal({ user, open, onClose }: { user: DemoUser; open: boolean; onClose: () => void }) {
  return open ? <ProfileDialog user={user} onClose={onClose} /> : null;
}

function ProfileDialog({ user, onClose }: { user: DemoUser; onClose: () => void }) {
  const { t } = useT();
  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const editBtn = useRef<HTMLButtonElement>(null);

  // On open: move focus into the popup, stop the page behind it from scrolling, and give focus back on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, []);

  const leaveEdit = () => {
    setEditing(false);
    window.requestAnimationFrame(() => editBtn.current?.focus());
  };

  // Escape steps back (edit mode, then the popup), and Tab stays inside. While saving, or while the delete dialog is on
  // top, the popup ignores the keys so nothing is closed by accident.
  useEffect(() => {
    if (deleting || busy) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return editing ? leaveEdit() : onClose();
      if (e.key !== "Tab") return;
      const nodes = panel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [deleting, busy, editing, onClose]);

  return (
    <>
      <div className="fixed inset-0 z-[90] grid place-items-center p-4">
        {/* While editing, a stray click on the backdrop does not close the popup, so typed changes are not lost. */}
        <div onClick={() => { if (!editing && !busy) onClose(); }} className="absolute inset-0 bg-black/70" />
        <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="profile-title" className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[520px] overflow-y-auto rounded-2xl border border-lp-line bg-hm-bg shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-5 min-[480px]:px-8 min-[480px]:pt-7">
            <h2 id="profile-title" className="m-0 text-[20px] leading-tight font-semibold tracking-tight">{editing ? t("profile.edit.title") : t("profile.title")}</h2>
            <button
              ref={closeBtn}
              type="button"
              aria-label={t("profile.close")}
              disabled={busy}
              onClick={onClose}
              className="-mt-1 -mr-2 grid size-9 flex-none cursor-pointer place-items-center rounded-lg text-lp-muted transition-colors hover:bg-hm-ink/10 hover:text-hm-ink focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon name="x" className="size-[18px]" />
            </button>
          </div>

          {editing ? (
            <div className="px-6 pb-7 min-[480px]:px-8">
              <ProfileEdit user={user} onDone={leaveEdit} onCancel={leaveEdit} onBusy={setBusy} />
            </div>
          ) : (
            <dl className="m-0 px-6 pb-7 min-[480px]:px-8">
              <Block
                label={t("profile.userName")}
                action={
                  <button
                    ref={editBtn}
                    type="button"
                    onClick={() => setEditing(true)}
                    className="-mr-2 inline-flex min-h-8 flex-none cursor-pointer items-center gap-1.5 rounded-md px-2 text-right text-[13px] font-medium text-lp-text2 transition-colors hover:bg-hm-ink/[0.08] hover:text-hm-ink focus-visible:ring-2 focus-visible:ring-lp-blue2 focus-visible:outline-none"
                  >
                    <Icon name="edit" className="size-3.5" />
                    {t("profile.edit.button")}
                  </button>
                }
              >
                {user.name}
                {user.username && <span className="mt-1 block font-mono text-[12.5px] text-lp-muted">@{user.username}</span>}
              </Block>
              <Block label={t("profile.email")}>{user.email}</Block>
              <Block label={t("profile.teams")}>{t("profile.noTeam")}</Block>
              <div className="flex flex-col gap-3 border-t border-lp-line pt-5 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between min-[480px]:gap-8">
                <div className="min-w-0">
                  <dt className="text-[14px] font-semibold">{t("profile.delete.heading")}</dt>
                  <dd className="m-0 mt-2 max-w-[19rem] text-[13.5px] leading-relaxed text-lp-muted">{t("profile.delete.text")}</dd>
                </div>
                <button
                  type="button"
                  onClick={() => setDeleting(true)}
                  className="max-w-full cursor-pointer self-start rounded-md px-2 py-2 text-left text-[14px] font-medium text-[#ff5b5b] transition-colors hover:text-[#ff8e8e] hover:underline focus-visible:ring-2 focus-visible:ring-[#ff5b5b]/60 focus-visible:outline-none min-[480px]:self-center"
                >
                  {t("profile.delete.button")}
                </button>
              </div>
            </dl>
          )}
        </div>
      </div>

      <DeleteAccountDialog user={user} open={deleting} onClose={() => setDeleting(false)} />
    </>
  );
}
