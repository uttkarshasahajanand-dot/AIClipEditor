import type { Metadata } from "next";
import { SignInView } from "@/components/ai-producer/ProducerPages";

export const metadata: Metadata = { title: "Sign in | ClipForge AI Producer" };

export default function SignInPage() {
  return <SignInView />;
}
