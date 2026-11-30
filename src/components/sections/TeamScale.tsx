import { TeamArt } from "./TeamArt";

const cards = [
  {
    kind: "brand" as const,
    title: "Brand templates",
    text: "Create various brand templates with on-brand font style, color, logo, intro & outro and more.",
  },
  {
    kind: "team" as const,
    title: "Team workspace",
    text: "Easily set up a team account to collaborate and manage creative projects with your team members.",
  },
  {
    kind: "flow" as const,
    title: "Workflow integration",
    text: "With our API, you can integrate ClipForge AI with your CMS and other tools to automate your video creation workflow.",
  },
];

/**
 * Measured on the reference at 1440px: 80px section padding, an 800px text
 * block (16px label, 48px headline, 20px/30px subtitle) and three #191919
 * cards, 384x408 with a 24px gap, 28px padding and 20px radius. Each card
 * holds a 3:2 picture and a title and description 24px below it. Two columns
 * up to 991px (third card wraps), one column up to 767px with a 12px gap and
 * 20px padding. The cards are static: no hover effect and no animation.
 */
export function TeamScale() {
  return (
    <section id="teams" aria-labelledby="teams-title" className="scroll-mt-24 py-[30px] sm:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-10">
        <div className="flex flex-col gap-6 sm:gap-12">
          <div className="mx-auto w-full max-w-[800px] text-center">
            <p className="flex items-center justify-center gap-2 text-sm leading-[17px] font-semibold text-white/50 sm:text-base sm:leading-[21px]">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="3.6" />
                <path d="M5 20c.5-3.6 3.2-5.6 7-5.6s6.5 2 7 5.6z" />
              </svg>
              ClipForge AI for teams
            </p>
            <h2
              id="teams-title"
              className="mt-3 text-[24px] leading-[26.88px] font-semibold tracking-[-0.7px] text-balance text-white sm:text-[48px] sm:leading-[51.84px] sm:tracking-[-1.584px]"
            >
              Scale your creative output and business without scaling overhead
            </h2>
            <p className="mt-3 text-[14px] leading-[1.45] text-white/50 sm:mt-[11px] sm:text-[20px] sm:leading-[30px] sm:tracking-[-0.8px]">
              Every business is becoming video-first. ClipForge AI helps your brand stay top of mind.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-3 min-[768px]:grid-cols-2 min-[768px]:gap-6 min-[992px]:grid-cols-3">
            {cards.map((c) => (
              <li key={c.title} className="flex flex-col gap-6 rounded-[20px] bg-[#191919] p-5 min-[768px]:p-7">
                <div className="relative aspect-[3/2] w-full">
                  <TeamArt kind={c.kind} />
                </div>
                <div className="flex flex-col gap-2 min-[768px]:gap-3">
                  <h3 className="text-[18.08px] leading-[25.3px] font-semibold text-white">{c.title}</h3>
                  <p className="text-[14.08px] leading-[17px] text-white/50 min-[768px]:text-base min-[768px]:leading-6 min-[768px]:tracking-[-0.5px]">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
