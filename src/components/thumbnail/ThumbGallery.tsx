import { ThumbCanvas } from "./ThumbCanvas";
import { SPECS } from "./thumbArt";

const rows = [SPECS.slice(0, 9), SPECS.slice(9, 18)];

/**
 * "Discover amazing thumbnails by creators like you": two rows of 18 sample
 * thumbnails (269x151, radius 8, 16px gaps), the first drifting left and the
 * second right, both at about 91px/s, as measured on the reference. The
 * thumbnails here are drawn from licensed stock frames, not creators' work.
 */
export function ThumbGallery() {
  return (
    <section aria-labelledby="thumb-gallery-title" className="flex w-full flex-col items-center gap-3">
      <h2 id="thumb-gallery-title" className="m-0 px-4 text-center text-base leading-6 font-semibold text-[#fafafa]">
        Discover amazing thumbnails, drawn from sample frames.
      </h2>
      <div className="flex w-full flex-col gap-4 overflow-hidden">
        {rows.map((row, r) => (
          <div key={r} className="overflow-hidden" aria-label={`Sample thumbnails, row ${r + 1}`} role="group">
            <div className={`tm-track flex w-max ${r ? "tm-track-rev" : ""}`}>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="m-0 flex shrink-0 list-none p-0">
                  {row.map((s) => (
                    <li key={s.id} className="w-[min(285px,70vw)] flex-none pr-4">
                      <div className="overflow-hidden rounded-lg">
                        <ThumbCanvas spec={s} w={540} />
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
