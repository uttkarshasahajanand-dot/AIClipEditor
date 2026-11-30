import { Avatar } from "@/components/ui/Avatar";
import { Marquee } from "@/components/ui/Marquee";
import { sampleBrands, sampleCreators, type SampleBrand } from "@/data/creators";

const brandStyles: Record<SampleBrand["style"], string> = {
  bold: "text-[22px] font-extrabold tracking-tight",
  light: "text-[24px] font-light tracking-tight lowercase",
  serif: "font-serif text-[24px] font-semibold tracking-tight",
  mono: "font-mono text-[20px] font-medium",
  wide: "text-[17px] font-bold tracking-[0.22em]",
  italic: "text-[24px] font-medium italic tracking-tight",
};

/** Small play-glyph badge, positioned over the avatar's bottom-right corner. */
function AvatarBadge() {
  return (
    <span
      aria-hidden="true"
      className="absolute -right-1 -bottom-0.5 inline-flex size-[18px] items-center justify-center rounded-[5px] bg-[#1d1d20] text-white ring-2 ring-black"
    >
      <svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor">
        <path d="M8 5.5v13l11-6.5z" />
      </svg>
    </span>
  );
}

/**
 * Social proof strip: a row of creator avatars and a row of brand wordmarks.
 * Everything shown is a fictional placeholder, and the section says so.
 */
export function SocialProof() {
  return (
    <section aria-labelledby="social-proof-title" className="pt-6 pb-20 sm:pb-24">
      <div className="mx-auto w-full max-w-[1345px] px-5 text-center sm:px-10">
        <h2
          id="social-proof-title"
          className="text-base font-medium text-white/50"
        >
          Built for creators, publishers and teams
        </h2>
      </div>

      <Marquee
        label="Example creator types"
        className="mt-6"
        listClassName="pr-0"
      >
        {sampleCreators.map((creator) => (
          <li
            key={creator.name}
            className="flex w-[152px] shrink-0 flex-col items-center gap-2 text-center"
          >
            <span className="relative">
              <Avatar name={creator.name} hue={creator.hue} className="size-11 text-sm" />
              <AvatarBadge />
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-medium text-white/85">{creator.name}</span>
              <span className="text-xs text-white/45">{creator.niche}</span>
            </span>
          </li>
        ))}
      </Marquee>

      <Marquee
        label="Example company wordmarks"
        className="mt-10"
        listClassName="gap-16 pr-16 sm:gap-20 sm:pr-20"
        reverse
      >
        {sampleBrands.map((brand) => (
          <li
            key={brand.name}
            className={`shrink-0 whitespace-nowrap text-white/70 ${brandStyles[brand.style]}`}
          >
            {brand.name}
          </li>
        ))}
      </Marquee>

      <p className="mx-auto mt-10 max-w-[520px] px-5 text-center text-[13px] leading-relaxed text-white/40">
        Sample creators and company names are fictional placeholders for layout
        only. They are not real customers.
      </p>
    </section>
  );
}
