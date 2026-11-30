import { Footer } from "./Finale";
import { Nav } from "./Nav";
import { LANDING_THEME } from "./theme";

/**
 * The one site header and footer. Pages built before the redesign import these through their old
 * Navbar and Footer names, so every page now shows the same navigation. The theme variables live on
 * the wrapper, so the header and footer look the same wherever they appear.
 */
export function SiteNav() {
  return (
    <div style={LANDING_THEME}>
      <Nav />
      {/* The header is fixed, so this keeps the page content below it. */}
      <div aria-hidden="true" className="h-16 bg-lp-bg" />
    </div>
  );
}

export function SiteFooter() {
  return (
    <div style={LANDING_THEME} className="font-sans">
      <Footer />
    </div>
  );
}
