/* eslint-disable @next/next/no-img-element -- stills are plain files in /public */

export type TeamKind = "brand" | "team" | "flow";

const img = "absolute inset-0 size-full object-cover";

/** A small drawn preview for each team card: real footage stills inside simple interface shapes. */
export function TeamArt({ kind }: { kind: TeamKind }) {
  if (kind === "brand") {
    const sets = [
      { c: "#f59e0b", p: "/homepage/posters/sample-1.jpg" },
      { c: "#38bdf8", p: "/homepage/posters/sample-3.jpg" },
      { c: "#a78bfa", p: "/homepage/posters/sample-6.jpg" },
    ];
    return (
      <div className="flex size-full items-center justify-center gap-3 rounded-2xl bg-[#222] p-4">
        {sets.map((s) => (
          <div key={s.c} className="relative flex aspect-[9/16] h-full max-h-[200px] flex-1 flex-col justify-end overflow-hidden rounded-xl">
            <img src={s.p} alt="" loading="lazy" decoding="async" className={img} />
            <span className="absolute top-2 left-2 size-5 rounded-md border border-white/70" />
            <span className="relative m-2 rounded-md px-2 py-1 text-center text-sm font-black text-black" style={{ background: s.c }}>
              Aa
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "team") {
    return (
      <div className="flex size-full flex-col justify-center gap-2 rounded-2xl bg-[#222] p-4">
        <div className="mb-1 flex -space-x-2">
          {["#f59e0b", "#38bdf8", "#34d399", "#f472b6"].map((c, i) => (
            <span key={c} className="grid size-8 place-items-center rounded-full border-2 border-[#222] text-xs font-bold text-black/80" style={{ background: c }}>
              {"MNKP"[i]}
            </span>
          ))}
        </div>
        {["Spring campaign", "Podcast clips", "Product launch"].map((n, i) => (
          <div key={n} className="flex items-center gap-2 rounded-lg bg-white/[0.07] p-1.5 pr-3 text-xs text-white/80">
            <img src={`/homepage/posters/sample-${i + 2}.jpg`} alt="" loading="lazy" decoding="async" className="h-7 w-11 rounded object-cover" />
            {n}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex size-full items-center justify-center gap-2 rounded-2xl bg-[#222] p-4 text-xs font-medium text-white/80">
      <span className="rounded-lg bg-white/10 px-3 py-2">Your CMS</span>
      <span aria-hidden="true" className="h-px w-5 bg-white/40" />
      <span className="rounded-lg bg-white px-3 py-2 text-black">ClipForge</span>
      <span aria-hidden="true" className="h-px w-5 bg-white/40" />
      <span className="rounded-lg bg-white/10 px-3 py-2">Social</span>
    </div>
  );
}
