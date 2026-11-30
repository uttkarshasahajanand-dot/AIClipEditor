import { LANDING_THEME } from "@/components/landing/theme";
import { Bento } from "@/components/landing/Bento";
import { Demo } from "@/components/landing/Demo";
import { FinalCta, Footer } from "@/components/landing/Finale";
import { Hero } from "@/components/landing/Hero";
import { Nav } from "@/components/landing/Nav";
import { Publishing } from "@/components/landing/Publishing";
import { Steps } from "@/components/landing/Steps";
import { Stories } from "@/components/landing/Stories";
import { Transform } from "@/components/landing/Transform";
import { Trust } from "@/components/landing/Trust";

export default function Home() {
  return (
    <div style={LANDING_THEME} className="overflow-x-clip bg-lp-bg font-sans text-lp-ink">
      <Nav />
      <main>
        <Hero />
        <Trust />
        <Transform />
        <Demo />
        <Bento />
        <Steps />
        <Stories />
        <Publishing />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
