"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AVATAR_ACCEPT, type DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { ProfileFields, useProfileFields } from "./settings/ProfileForm";
import { UserAvatar } from "./UserAvatar";
import { useAvatarUpload } from "./useAvatarUpload";
import { Btn, toast } from "./ui";

/**
 * Edit mode of the Profile popup: photo, name, username, bio, website and location with Save changes and Cancel.
 * Nothing is saved until Save changes. Photo choices (a new file, or removing the current one) wait for it too, and
 * Cancel throws everything away. Fields go through the existing profile API and the photo through the existing
 * Cloudinary avatar API, so this adds no new endpoints.
 */
export function ProfileEdit({ user, onDone, onCancel, onBusy }: { user: DemoUser; onDone: () => void; onCancel: () => void; onBusy: (busy: boolean) => void }) {
  const { t, tm, locale } = useT();
  const f = useProfileFields(user);
  const avatar = useAvatarUpload();
  const [pendingRemove, setPendingRemove] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => { nameInput.current?.focus(); }, []);

  const photoChanged = Boolean(avatar.file) || pendingRemove;
  const shown = avatar.preview ?? (pendingRemove ? null : user.avatarUrl);

  const choose = (e: ChangeEvent<HTMLInputElement>) => {
    setPendingRemove(false);
    avatar.pick(e);
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (saving || !(f.dirty || photoChanged)) return;
    setSaving(true);
    onBusy(true);
    // Details first: they are the likeliest to be rejected (for example a taken username), and then nothing else changes.
    let ok = f.dirty ? await f.save() : true;
    if (ok && avatar.file) ok = await avatar.upload();
    else if (ok && pendingRemove) {
      ok = await avatar.removeNow();
      if (ok) setPendingRemove(false);
    }
    setSaving(false);
    onBusy(false);
    if (ok) {
      toast(t("profile.edit.updated"));
      onDone();
    }
  }

  const cancel = () => {
    if (saving) return;
    avatar.discard();
    f.reset();
    setPendingRemove(false);
    onCancel();
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <input ref={fileInput} type="file" accept={AVATAR_ACCEPT} hidden onChange={choose} />

      <div className="flex items-center gap-4">
        <UserAvatar name={f.form.name || user.name} src={shown} className="size-16 text-[20px]" />
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <Btn size="sm" variant="soft" icon="upload" disabled={saving} onClick={() => fileInput.current?.click()}>{user.avatarUrl && !pendingRemove ? t("profile.photo.change") : t("profile.photo.upload")}</Btn>
            {avatar.file && <Btn size="sm" variant="ghost" icon="x" disabled={saving} onClick={avatar.discard}>{t("profile.photo.undo")}</Btn>}
            {!avatar.file && !pendingRemove && user.avatarUrl && <Btn size="sm" variant="ghost" icon="trash" disabled={saving} onClick={() => setPendingRemove(true)}>{t("profile.photo.remove")}</Btn>}
            {pendingRemove && <Btn size="sm" variant="ghost" icon="retry" disabled={saving} onClick={() => setPendingRemove(false)}>{t("profile.photo.keep")}</Btn>}
          </div>
          <p className="m-0 mt-2 text-[12px] leading-snug text-lp-muted">
            {avatar.file ? t("profile.photo.fileInfo", { name: avatar.file.name, size: (avatar.file.size / 1048576).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) }) : pendingRemove ? t("profile.photo.removeNote") : t("profile.photo.hint")}
          </p>
        </div>
      </div>
      {avatar.progress !== null && (
        <div className="-mt-2 h-1.5 overflow-hidden rounded-full bg-hm-ink/10" role="progressbar" aria-label={t("profile.photo.progress")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(avatar.progress * 100)}>
          <div className="h-full rounded-full bg-lp-blue2 transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${Math.max(4, avatar.progress * 100)}%` }} />
        </div>
      )}
      {avatar.error && <p role="alert" className="m-0 -mt-2 text-[13px] text-red-500">{tm(avatar.error)}</p>}

      <ProfileFields api={f} columns={1} nameRef={nameInput} />

      <div className="flex flex-wrap gap-2 pt-1">
        <Btn type="submit" variant="lime" icon="check" disabled={saving || !(f.dirty || photoChanged)}>{saving ? t("common.saving") : t("profile.edit.save")}</Btn>
        <Btn variant="ghost" disabled={saving} onClick={cancel}>{t("common.cancel")}</Btn>
      </div>
    </form>
  );
}
