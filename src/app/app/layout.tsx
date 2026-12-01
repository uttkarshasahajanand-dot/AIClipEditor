import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StudioShell } from "@/components/studio/Shell";
import { I18nProvider } from "@/lib/i18n";

export const metadata: Metadata = { title: "ClipForge Studio (demo)" };

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <StudioShell>{children}</StudioShell>
    </I18nProvider>
  );
}
