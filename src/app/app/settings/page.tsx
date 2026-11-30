import type { Metadata } from "next";
import { SettingsView } from "@/components/studio/SettingsView";

export const metadata: Metadata = { title: "Settings | ClipForge Studio (demo)" };

export default function Page() {
  return <SettingsView />;
}
