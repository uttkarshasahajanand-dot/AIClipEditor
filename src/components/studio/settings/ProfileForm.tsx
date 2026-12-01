"use client";

import { useId, useState, type RefObject } from "react";
import { saveProfileWithApi, type DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { field } from "./shared";

export type ProfileFormValues = { name: string; username: string; bio: string; website: string; location: string };
type Errors = Partial<Record<keyof ProfileFormValues | "form", string>>;

const fromUser = (u: DemoUser): ProfileFormValues => ({ name: u.name, username: u.username ?? "", bio: u.bio ?? "", website: u.website ?? "", location: u.location ?? "" });
export const BIO_MAX = 160;

/**
 * The editable profile fields (name, username, bio, website, location), their client checks and the save call. The
 * server repeats every check, so these only give quick feedback. Saving goes through the existing PATCH /api/auth/profile
 * via saveProfileWithApi, which also refreshes the signed-in user everywhere in the Studio.
 */
export function useProfileFields(user: DemoUser) {
  const { t } = useT();
  const uid = useId();
  const [form, setForm] = useState<ProfileFormValues>(() => fromUser(user));
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  const base = fromUser(user);
  const dirty = (Object.keys(form) as (keyof ProfileFormValues)[]).some((k) => form[k].trim() !== base[k]);

  const set = (k: keyof ProfileFormValues) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k] || errors.form) setErrors((e) => ({ ...e, [k]: undefined, form: undefined }));
  };

  /** Back to the saved values with no errors. */
  const reset = () => { setForm(fromUser(user)); setErrors({}); };

  /** Validates and saves. Resolves true on success. Problems are put in `errors`, next to the field they belong to. */
  async function save(): Promise<boolean> {
    const name = form.name.trim();
    if (name.length < 2 || name.length > 80) { setErrors({ name: t("server.nameLength") }); return false; }
    if (form.bio.trim().length > BIO_MAX) { setErrors({ bio: t("server.bioLength") }); return false; }
    setErrors({});
    setSaving(true);
    const r = await saveProfileWithApi({ name, username: form.username.trim(), bio: form.bio.trim(), website: form.website.trim(), location: form.location.trim() });
    setSaving(false);
    if (!r.ok) {
      const known = (r.fields ?? {}) as Partial<Record<keyof ProfileFormValues, string>>;
      setErrors(Object.keys(known).length ? known : { form: r.error });
      return false;
    }
    return true;
  }

  return { uid, form, errors, saving, dirty, set, reset, save };
}

export type ProfileFieldsApi = ReturnType<typeof useProfileFields>;

type InputProps = { placeholder?: string; autoComplete?: string; maxLength?: number; prefix?: string; hint?: string };

/** The inputs for a `useProfileFields` form. `columns` is 2 for the wide Settings card and 1 for the popup. */
export function ProfileFields({ api, columns = 2, nameRef }: { api: ProfileFieldsApi; columns?: 1 | 2; nameRef?: RefObject<HTMLInputElement | null> }) {
  const { t, tm } = useT();
  const { uid, form, errors, set } = api;
  const grid = columns === 2 ? "grid gap-4 min-[640px]:grid-cols-2" : "grid gap-4";

  const input = (k: keyof ProfileFormValues, label: string, props: InputProps) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="mb-1.5 block text-[13px] font-medium">{label}</label>
      <div className="relative">
        {props.prefix && <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[14px] text-lp-muted">{props.prefix}</span>}
        <input
          id={`${uid}-${k}`}
          ref={k === "name" ? nameRef : undefined}
          type="text"
          value={form[k]}
          onChange={(e) => set(k)(e.target.value)}
          maxLength={props.maxLength}
          autoComplete={props.autoComplete}
          placeholder={props.placeholder}
          aria-invalid={Boolean(errors[k])}
          aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
          className={`${field} ${props.prefix ? "pl-8" : ""} ${errors[k] ? "!border-red-500/70" : ""}`}
        />
      </div>
      {errors[k] ? <p id={`${uid}-${k}-err`} role="alert" className="m-0 mt-1.5 text-[12.5px] text-red-500">{tm(errors[k])}</p> : props.hint ? <p className="m-0 mt-1.5 text-[12px] text-lp-muted">{props.hint}</p> : null}
    </div>
  );

  return (
    <div className="grid gap-4">
      {errors.form && <p role="alert" className="m-0 rounded-xl bg-[#ff5b5b]/15 px-4 py-3 text-[13.5px] text-[#ff9b9b]">{tm(errors.form)}</p>}
      <div className={grid}>
        {input("name", t("profile.field.name"), { autoComplete: "name", maxLength: 80, placeholder: t("profile.field.namePlaceholder") })}
        {input("username", t("profile.field.username"), { maxLength: 30, prefix: "@", placeholder: t("profile.field.usernamePlaceholder"), hint: t("profile.field.usernameHint") })}
      </div>
      <div>
        <label htmlFor={`${uid}-bio`} className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium">{t("profile.field.bio")} <span className={`font-mono text-[11px] font-normal ${form.bio.length > BIO_MAX ? "text-red-500" : "text-lp-muted"}`}>{form.bio.length}/{BIO_MAX}</span></label>
        <textarea id={`${uid}-bio`} rows={3} value={form.bio} onChange={(e) => set("bio")(e.target.value.replace(/[\r\n]+/g, " "))} placeholder={t("profile.field.bioPlaceholder")} aria-invalid={Boolean(errors.bio)} className={`${field} h-auto resize-none py-2.5 ${errors.bio ? "!border-red-500/70" : ""}`} />
        {errors.bio && <p role="alert" className="m-0 mt-1.5 text-[12.5px] text-red-500">{tm(errors.bio)}</p>}
      </div>
      <div className={grid}>
        {input("website", t("profile.field.website"), { maxLength: 200, placeholder: "https://example.com", autoComplete: "url" })}
        {input("location", t("profile.field.location"), { maxLength: 80, placeholder: t("profile.field.locationPlaceholder"), autoComplete: "address-level2" })}
      </div>
    </div>
  );
}
