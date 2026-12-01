"use client";

import { useRef } from "react";
import { AVATAR_ACCEPT, type DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { UserAvatar } from "./UserAvatar";
import { useAvatarUpload } from "./useAvatarUpload";
import { card } from "./settings/shared";
import { Badge, Btn, toast } from "./ui";

/**
 * The profile picture block of My Profile: the avatar with a camera button, a preview before saving, Save and Cancel,
 * upload progress, and Remove. The picture is stored on Cloudinary by the server; this only talks to our own API.
 */
export function AvatarEditor({ user, onEditProfile }: { user: DemoUser; onEditProfile?: () => void }) {
  const { t, tm, locale } = useT();
  const input = useRef<HTMLInputElement>(null);
  const avatar = useAvatarUpload();
  const { file, preview, progress, removing, error, message, busy, pick } = avatar;
  const cancel = avatar.discard;

  const save = async () => {
    if (!(await avatar.upload())) return;
    avatar.setMessage(t("server.photoUpdated"));
    toast(t("server.photoUpdated"));
  };

  const remove = async () => {
    if (!window.confirm(t("profile.avatar.removeConfirm"))) return;
    if (!(await avatar.removeNow())) return;
    avatar.setMessage(t("server.photoRemoved"));
    toast(t("server.photoRemoved"));
  };

  return (
    <section aria-label={t("profile.title")} className={card}>
      <input ref={input} type="file" accept={AVATAR_ACCEPT} hidden onChange={pick} />

      {/* A quiet tonal band behind the avatar: neutral graphite, no colour. */}
      <div aria-hidden="true" className="h-20 bg-gradient-to-b from-hm-ink/[0.08] to-transparent min-[640px]:h-24" />

      <div className="px-5 pb-6 min-[640px]:px-7">
        <div className="-mt-12 flex flex-col items-center gap-4 text-center min-[640px]:-mt-14 min-[640px]:flex-row min-[640px]:items-end min-[640px]:gap-6 min-[640px]:text-left">
          <div className="relative flex-none">
            <span className="block rounded-full bg-hm-card p-1 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.8)] ring-1 ring-lp-blue2/50">
              <UserAvatar name={user.name} src={preview ?? user.avatarUrl} className="size-28 text-[34px] min-[640px]:size-32 min-[640px]:text-[38px]" />
            </span>
            <button
              type="button"
              aria-label={user.avatarUrl ? t("profile.avatar.changeLabel") : t("profile.avatar.uploadLabel")}
              disabled={busy}
              onClick={() => input.current?.click()}
              className="absolute right-1 bottom-1 grid size-9 cursor-pointer place-items-center rounded-full bg-lp-blue text-hm-bg shadow-md ring-2 ring-hm-card transition-transform duration-200 hover:scale-105 focus-visible:ring-lp-blue2 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-[18px]" aria-hidden="true">
                <path d="M4 8a2 2 0 0 1 2-2h1.5l1.2-1.6A1 1 0 0 1 9.5 4h5a1 1 0 0 1 .8.4L16.5 6H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
                <circle cx="12" cy="12.5" r="3.2" />
              </svg>
            </button>
          </div>

          <div className="min-w-0 flex-1 min-[640px]:pb-1">
            <h2 className="m-0 truncate text-[24px] leading-tight font-semibold tracking-tight min-[640px]:text-[26px]">{user.name}</h2>
            {user.username && <p className="m-0 mt-0.5 truncate font-mono text-[12.5px] text-lp-sky">@{user.username}</p>}
            <p className="m-0 mt-0.5 truncate text-[13.5px] text-lp-muted">{user.email}</p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 min-[640px]:justify-start">
              <Badge tone="lime">{t("profile.avatar.active")}</Badge>
              <Badge>{user.signInMethod === "Google" ? t("profile.avatar.google") : t("profile.avatar.emailPassword")}</Badge>
            </div>
          </div>

          {onEditProfile && <Btn className="max-[639px]:w-full min-[640px]:mb-1" size="sm" variant="soft" icon="edit" onClick={onEditProfile}>{t("profile.avatar.editProfile")}</Btn>}
        </div>

        {user.bio && <p className="m-0 mt-5 max-w-[42rem] text-center text-[14px] leading-relaxed text-lp-text2 min-[640px]:text-left">{user.bio}</p>}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 border-t border-lp-line pt-4 min-[640px]:justify-start">
          {file ? (
            <>
              <Btn size="sm" variant="lime" icon="check" disabled={busy} onClick={save}>{progress !== null ? t("profile.avatar.uploading", { percent: Math.round(progress * 100) }) : t("profile.avatar.save")}</Btn>
              <Btn size="sm" variant="ghost" icon="x" disabled={busy} onClick={cancel}>{t("common.cancel")}</Btn>
              <span className="min-w-0 truncate font-mono text-[11px] text-lp-muted">{t("profile.avatar.fileInfo", { name: file.name, size: (file.size / 1048576).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) })}</span>
            </>
          ) : (
            <>
              <Btn size="sm" variant="soft" icon="upload" disabled={busy} onClick={() => input.current?.click()}>{user.avatarUrl ? t("profile.avatar.edit") : t("profile.photo.upload")}</Btn>
              {user.avatarUrl && <Btn size="sm" variant="ghost" icon="trash" disabled={busy} onClick={remove}>{removing ? t("profile.avatar.removing") : t("profile.photo.remove")}</Btn>}
              <span className="font-mono text-[11px] text-lp-muted">{t("profile.avatar.hint")}</span>
            </>
          )}
        </div>

        {progress !== null && (
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-hm-ink/10" role="progressbar" aria-label={t("profile.photo.progress")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${Math.max(4, progress * 100)}%` }} />
          </div>
        )}
        {error && <p role="alert" className="m-0 mt-3 text-[13px] text-red-500">{tm(error)}</p>}
        {message && <p role="status" className="m-0 mt-3 text-[13px] text-green-600">{tm(message)}</p>}
      </div>
    </section>
  );
}
