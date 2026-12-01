import type { Metadata } from "next";
import { HelpView } from "@/components/studio/HelpView";

export const metadata: Metadata = { title: "Help and support | ClipForge Studio (demo)" };

export default function Page() {
  return <HelpView />;
}
