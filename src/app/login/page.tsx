import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in | ClipForge AI" };

export default function Page() {
  return (
    <AuthShell>
      <Suspense fallback={<div className="h-96" aria-busy="true" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
