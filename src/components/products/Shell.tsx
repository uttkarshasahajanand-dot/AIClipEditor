import type { ReactNode } from "react";
import { Footer } from "@/components/landing/Finale";
import { Nav } from "@/components/landing/Nav";
import { LANDING_THEME } from "@/components/landing/theme";

/** Frame for every product page: the site navbar and footer in the shared graphite theme. */
export function ProductShell({ children }: { children: ReactNode }) {
  return (
    <div style={LANDING_THEME} className="overflow-x-clip bg-lp-bg font-sans text-lp-ink">
      <Nav />
      <main className="pt-16">{children}</main>
      <Footer />
    </div>
  );
}
