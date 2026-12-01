"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { Btn, toast } from "../ui";
import { ProfileFields, useProfileFields } from "./ProfileForm";
import { Message, Row, Section } from "./shared";

/** Name, username, short bio, website and location. View mode by default; Edit opens a form with Save and Cancel. */
export function PersonalInfo({ user, editSignal }: { user: DemoUser; editSignal: number }) {
  const { t } = useT();
  const [editing, setEditing] = useState(false);
  const f = useProfileFields(user);
  const [message, setMessage] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);

  const startEdit = () => {
    f.reset();
    setMessage("");
    setEditing(true);
  };

  // The profile header's "Edit profile" button sends a new signal number; opening the form is done while rendering,
  // and the effect below only scrolls and focuses.
  const [seenSignal, setSeenSignal] = useState(editSignal);
  if (editSignal !== seenSignal) {
    setSeenSignal(editSignal);
    f.reset();
    setMessage("");
    setEditing(true);
  }
  useEffect(() => {
    if (editSignal === 0) return;
    document.getElementById("personal")?.scrollIntoView({ behavior: "smooth", block: "start" });
    const timer = window.setTimeout(() => nameInput.current?.focus({ preventScroll: true }), 350);
    return () => window.clearTimeout(timer);
  }, [editSignal]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    if (!(await f.save())) return;
    setEditing(false);
    setMessage(t("server.profileUpdated"));
    toast(t("server.profileUpdated"));
  }

  const link = user.website && /^https?:\/\//i.test(user.website) ? user.website : null;
  const notSet = <span className="font-normal text-lp-muted">{t("common.notSet")}</span>;

  return (
    <Section id="personal" icon="user" title={t("settings.personal.title")} hint={t("settings.personal.hint")} action={!editing ? <Btn size="sm" variant="soft" icon="edit" onClick={startEdit}>{t("common.edit")}</Btn> : undefined}>
      {!editing ? (
        <>
          <dl className="m-0">
            <Row k={t("settings.personal.fullName")} icon="user" v={user.name} />
            <Row k={t("settings.personal.username")} icon="link" v={user.username ? `@${user.username}` : notSet} />
            <Row k={t("settings.personal.bio")} icon="info" v={user.bio || notSet} />
            <Row k={t("settings.personal.website")} icon="globe">{link ? <a href={link} target="_blank" rel="noopener noreferrer" className="text-lp-sky underline-offset-4 hover:underline">{user.website?.replace(/^https?:\/\//i, "")}</a> : notSet}</Row>
            <Row k={t("settings.personal.location")} icon="home" v={user.location || notSet} />
          </dl>
          <Message message={message} />
        </>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-4">
          <ProfileFields api={f} nameRef={nameInput} />
          <div className="flex flex-wrap gap-2">
            <Btn type="submit" size="md" variant="lime" icon="check" disabled={f.saving}>{f.saving ? t("common.saving") : t("common.saveChanges")}</Btn>
            <Btn size="md" variant="ghost" icon="x" disabled={f.saving} onClick={() => { setEditing(false); f.reset(); }}>{t("common.cancel")}</Btn>
          </div>
        </form>
      )}
    </Section>
  );
}
