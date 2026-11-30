import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/ui/Logo";

const play = (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="5" width="16" height="14" rx="3.500" />
    <path d="m10 9.500 4.500 2.500-4.500 2.500Z" />
  </svg>
);

/** Left art: four video bubbles orbiting the brand mark on a dashed arc. */
function ApiArt() {
  return (
    <div className="relative size-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,#4a3a3a,#1b1718_70%)]">
      <svg aria-hidden="true" viewBox="0 0 568 312" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <path d="M120 250 A 190 190 0 0 1 448 250" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.500" strokeDasharray="5 6" />
        <path d="M70 250 A 240 240 0 0 1 498 250" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="1.500" strokeDasharray="5 6" />
      </svg>
      {[
        "left-[17%] top-[15%]",
        "left-[62%] top-[10%]",
        "left-[5%] top-[62%]",
        "left-[82%] top-[60%]",
      ].map((pos) => (
        <span key={pos} className={`animate-ca-float absolute grid size-14 place-items-center rounded-full bg-[#2b2b2d] text-white/90 shadow-lg motion-reduce:animate-none ${pos}`}>
          {play}
        </span>
      ))}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[10%] text-white">
        <LogoMark className="size-20" />
      </span>
    </div>
  );
}

/** Right art: a grid of app tiles (generic glyphs, no third-party logos) for the assistants that would connect. */
function McpArt() {
  const glyphs = [
    <svg key="a" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#e9855f" strokeWidth="1.600" strokeLinecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600 5.600 18.400" /></svg>,
    <svg key="b" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#f2f2f2" strokeWidth="1.500" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7.800 4.500v9L12 21l-7.800-4.500v-9Z" /><path d="M12 3v18M4.200 7.500 19.800 16.500M19.800 7.500 4.200 16.500" /></svg>,
    <svg key="c" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#bdbdc4" strokeWidth="1.500" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 20 7.500v9L12 21l-8-4.500v-9Z" /><path d="m4 7.500 8 4.500 8-4.500M12 12v9" /></svg>,
    <svg key="d" viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#7aa7ff" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m16 4 4 2v12l-4 2-9-8Z" /><path d="m4 9 3 3-3 3" /></svg>,
  ];
  return (
    <div className="grid size-full grid-cols-3 grid-rows-2 gap-3 overflow-hidden bg-[radial-gradient(ellipse_at_50%_100%,#4a3a3a,#1b1718_70%)] p-6 min-[480px]:p-8">
      {[null, glyphs[0], glyphs[1], null, glyphs[2], glyphs[3]].map((g, i) => (
        <span key={i} className={`grid place-items-center rounded-2xl ${g ? "bg-[#2b2b2d] shadow-lg" : "bg-white/[0.04]"}`}>
          {g}
        </span>
      ))}
    </div>
  );
}

function Card({ title, text, art, primary, secondary }: { title: string; text: string; art: React.ReactNode; primary: string; secondary: string }) {
  const btn = "inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-full px-5 text-base leading-6 font-medium opacity-60";
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-6">
      <div className="relative aspect-[568/340] w-full overflow-hidden rounded-[20px]">
        {art}
        <span className="absolute top-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs leading-4 font-semibold text-white backdrop-blur-md">Coming soon</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="m-0 text-2xl leading-[1.2] font-semibold tracking-[-0.025em] text-white">{title}</h3>
        <p className="m-0 text-base leading-6 text-white/50">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled aria-disabled="true" title="Not available yet" className={`${btn} bg-[#2a2a2d] text-white`}>
          {primary}
        </button>
        <button type="button" disabled aria-disabled="true" title="Not available yet" className={`${btn} text-white`}>
          {secondary}
        </button>
      </div>
    </div>
  );
}

/**
 * "Also available via API and MCP": a 48px headline over two 568px cards, each
 * a 20px-radius art block, a 24px title, a grey line and two buttons. ClipForge
 * has no API or MCP connector yet, so both cards are labelled "Coming soon"
 * and their buttons are disabled.
 */
export function ApiMcp() {
  return (
    <section aria-labelledby="api-title" className="py-20">
      <div className="mx-auto flex w-full max-w-[1204px] flex-col items-center gap-9 px-6">
        <h2 id="api-title" className="m-0 max-w-[640px] text-center text-[30px] leading-[1.1] font-semibold tracking-[-0.05em] text-white min-[768px]:text-5xl min-[768px]:leading-[51.84px]">
          Also available via API and MCP
        </h2>
        <Reveal className="w-full">
          <div className="flex w-full flex-col gap-10 min-[768px]:flex-row min-[768px]:gap-5">
            <Card
              title="ClipForge API"
              text="Run AI editing programmatically: one call sends a video in and returns finished clips, no browser in the loop. Planned, not available yet."
              art={<ApiArt />}
              primary="Get an API key"
              secondary="API docs"
            />
            <Card
              title="ClipForge MCP"
              text="Give your AI assistant direct access to ClipForge editing tools, from clip to scheduled post. Planned, not available yet."
              art={<McpArt />}
              primary="Connect MCP"
              secondary="MCP docs"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
