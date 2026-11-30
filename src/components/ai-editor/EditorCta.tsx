import Link from "next/link";
import { Eclip } from "./Eclip";

/** Six columns of vertical clips, like the reference's wall of shorts. Each column stacks two real clips. */
const columns: [string, string][] = [
  ["wall-vlog", "wall-gaming"],
  ["wall-podcast", "wall-finance"],
  ["wall-teacher", "wall-robot"],
  ["wall-lecturer", "wall-water"],
  ["wall-coach", "wall-concert"],
  ["wall-pod2", "wall-webinar"],
];

/**
 * The video band above the footer, measured on the reference at five widths.
 *
 * Section: full width of the page, #09090b, 141.5px of padding above and below
 * (517.7px tall at every width from 768px up; 48px padding and 280.4px tall
 * below 768px). Video: absolutely positioned, filling the section edge to
 * edge (1425x515.7 at 1440px), object-fit cover, centered. Overlay:
 * linear-gradient(#09090b, rgba(9,9,11,.7) 50%, #09090b). Content: a centered
 * 384px column with a 48px/600 headline (-2.4px tracking, 51.84px lines), a
 * 307x56 white pill 24px below it and an 18px line at 50% opacity; on phones
 * the headline is 24px/30.72px, the pill 48px high with 14px text.
 *
 * The reference video is a wall of six columns of creator shorts. These are
 * real, licensed stock clips arranged the same way, not OpusClip's footage.
 */
export function EditorCta() {
  return (
    <section aria-labelledby="editor-cta-title" className="relative isolate overflow-hidden bg-[#09090b] py-12 min-[768px]:py-[141.5px]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 flex gap-2 bg-black p-0">
          {columns.map(([a, b], i) => (
            <div key={a} className={`flex min-w-0 flex-1 flex-col gap-2 ${i % 2 ? "-mt-10" : "-mt-3"} max-[767px]:[&:nth-child(n+4)]:hidden`}>
              <Eclip n={a} className="min-h-0 flex-[1.15]" />
              <Eclip n={b} className="min-h-0 flex-1" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(#09090b,rgb(9_9_11/0.7)_50%,#09090b)]" />
      </div>
      <div className="mx-auto w-full max-w-[1425px] px-6">
        <div className="mx-auto flex w-full max-w-[384px] flex-col items-center gap-6 text-center">
          <h2 id="editor-cta-title" className="m-0 max-w-[184px] text-2xl leading-[30.72px] font-semibold tracking-[-0.05em] text-[#fafafa] min-[768px]:max-w-none min-[768px]:text-5xl min-[768px]:leading-[51.84px]">
            Try the AI video editor today
          </h2>
          <div className="flex w-full max-w-[307px] flex-col items-center gap-6">
            <Link
              href="/#get-started"
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#fafafa] px-6 text-sm leading-5 font-medium text-black transition-[transform,background-color] duration-200 ease-out hover:bg-white active:scale-[0.97] min-[768px]:h-14 min-[768px]:px-8 min-[768px]:text-base"
            >
              Get free clips
            </Link>
            <p className="m-0 text-lg leading-[27px] text-[#fbfbfb]/50">No account needed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
