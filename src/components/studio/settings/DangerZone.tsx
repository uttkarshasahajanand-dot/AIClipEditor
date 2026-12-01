"use client";

import { useState } from "react";
import type { DemoUser } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { Btn } from "../ui";
import { DeleteAccountDialog } from "./DeleteAccountDialog";
import { Section } from "./shared";

/** Permanent account deletion, behind a confirmation dialog that asks for DELETE and the password (or the email for Google accounts). */
export function DangerZone({ user }: { user: DemoUser }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);

  return (
    <Section id="danger" icon="alert" title={t("settings.danger.title")} hint={t("settings.danger.hint")} tone="danger">
      <div className="flex flex-col gap-4 min-[640px]:flex-row min-[640px]:items-center min-[640px]:justify-between min-[640px]:gap-6">
        <div className="min-w-0">
          <p className="m-0 text-[14.5px] font-semibold">{t("settings.danger.deleteTitle")}</p>
          <p className="m-0 mt-1 max-w-[34rem] text-[13px] leading-relaxed text-lp-muted">{t("settings.danger.body")}</p>
        </div>
        <Btn id="delete-account-open" className="max-[639px]:w-full" variant="danger" icon="trash" onClick={() => setOpen(true)}>{t("settings.danger.delete")}</Btn>
      </div>

      <DeleteAccountDialog user={user} open={open} onClose={() => setOpen(false)} />
    </Section>
  );
}
