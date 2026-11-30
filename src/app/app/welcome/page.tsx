import type { Metadata } from "next";
import { Onboarding } from "@/components/studio/Onboarding";

export const metadata: Metadata = { title: "Welcome to ClipForge Studio (demo)" };

export default function Page() {
  return <Onboarding />;
}
