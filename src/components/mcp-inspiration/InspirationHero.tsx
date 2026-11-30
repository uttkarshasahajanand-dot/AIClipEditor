import { PlatformIcon, PLATFORMS } from "@/components/calendar/Platforms";
import { LogoMark } from "@/components/ui/Logo";

const tiles = [PLATFORMS[1], PLATFORMS[0], null, PLATFORMS[3], PLATFORMS[4]];

/** Five app tiles (the middle one larger, with the ClipForge mark), a 64px headline and a short paragraph, as on the reference. */
export function InspirationHero() {
  return (
    <header className="pt-12 pb-10 min-[768px]:pt-[72px] min-[768px]:pb-[80px]">
      <div className="mx-auto flex w-full max-w-[800px] flex-col items-center gap-6 px-6 text-center">
        <ul className="animate-fade-up m-0 flex list-none items-center gap-3 p-0 motion-reduce:animate-none" aria-hidden="true">
          {tiles.map((p, i) =>
            p ? (
              <li key={p.id} className="grid size-[50px] place-items-center rounded-2xl border border-white/10 bg-[linear-gradient(#202022,#121214)] min-[768px]:size-14"><PlatformIcon id={p.id} size={24} /></li>
            ) : (
              <li key={i} className="grid size-[68px] place-items-center rounded-[20px] border border-white/25 bg-[linear-gradient(#26262a,#121214)] text-white shadow-[0_10px_40px_rgb(255_255_255/0.08)] min-[768px]:size-[80px]"><LogoMark className="size-9 min-[768px]:size-11" /></li>
            ),
          )}
        </ul>
        <h1 className="animate-fade-up m-0 text-[clamp(32px,9vw,64px)] leading-[1.08] font-semibold tracking-[-0.05em] text-white motion-reduce:animate-none min-[768px]:leading-[69.12px]" style={{ animationDelay: "80ms" }}>Everything your agent can build</h1>
        <p className="animate-fade-up m-0 max-w-[520px] text-base leading-6 text-white/55 motion-reduce:animate-none min-[768px]:text-lg min-[768px]:leading-7" style={{ animationDelay: "140ms" }}>
          Copy-ready prompts for every video workflow. Drop one into Claude, Cursor, or Cline — your agent does the rest.
        </p>
      </div>
    </header>
  );
}
