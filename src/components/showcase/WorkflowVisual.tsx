import type { ReactNode } from "react";
import { SceneArt } from "@/components/visuals/SceneArt";

/**
 * The Workflow Automation card, laid out on a 1200x501 canvas.
 *
 * On the reference this card is a single still image: no motion, no hover
 * effect and nothing that responds to the pointer. This is the same: three
 * connected steps (import, edit, schedule), each with a small picture above
 * its title and description, joined by dashed arrows with a sync badge.
 * Unlike the reference, the text is real, selectable HTML.
 */

const COLUMNS = [275, 592, 905];
const TEXT_W = 232;

const steps: { title: string; description: string; icon: ReactNode }[] = [
  {
    title: "Auto import",
    description:
      "Pulls in new videos from your channel or cloud storage as soon as they land, so no great moment goes unclipped.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v7m-3-3 3 3 3-3" />
      </>
    ),
  },
  {
    title: "Auto editing",
    description:
      "ClipForge cuts the clips, adds captions, reframes for vertical, drops in B-roll and cleans up the audio, so each video is ready to post as it is.",
    icon: <path d="m4 20 11-11m0 0 2-5 1 3 3 1-5 2zM5 5v3M3.5 6.5h3" />,
  },
  {
    title: "Auto scheduling",
    description:
      "Queues every finished video across your platforms at the times you choose, so you stay consistent without lifting a finger.",
    icon: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2.5" />
        <path d="M4 10h16M9 3v4m6-4v4" />
      </>
    ),
  },
];

/** Dashed arrow with a round sync badge in the middle. */
function Connector({ left, width }: { left: number; width: number }) {
  return (
    <div className="absolute flex items-center" style={{ left, top: 148, width, height: 24 }} aria-hidden="true">
      <span className="h-0 flex-1 border-t-2 border-dashed border-white/40" />
      <span className="mx-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-white/[0.16] text-white/80">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 12a8 8 0 0 0-14-5.3L4 9M4 4v5h5M4 12a8 8 0 0 0 14 5.3L20 15M20 20v-5h-5" />
        </svg>
      </span>
      <span className="h-0 flex-1 border-t-2 border-dashed border-white/40" />
      <svg viewBox="0 0 10 10" width="10" height="10" className="-ml-1 shrink-0 text-white/60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 1 5 4-5 4" />
      </svg>
    </div>
  );
}

const destinations = [
  { color: "#e5383b", glyph: "M9 7.5v9l7.5-4.5z" },
  { color: "#3b6fe5", glyph: "M10 17v-6M14 17V9M10 8v0" },
  { color: "#111111", glyph: "M10 16.5V7l6-1.5v9.5" },
  { color: "#d93a9b", glyph: "M7 7h10v10H7z" },
  { color: "#1f5fa8", glyph: "M8 11v6M8 8v0M12 17v-4a2 2 0 0 1 4 0v4" },
  { color: "#222222", glyph: "M7 7l10 10M17 7 7 17" },
];

export function WorkflowVisual() {
  return (
    <div className="absolute inset-0">
      {/* Soft warm backdrop: lighter in the middle, dark toward the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 78% at 30% 46%, #6f5848 0%, transparent 72%), radial-gradient(48% 72% at 78% 54%, #5c473b 0%, transparent 72%), #2a221e",
        }}
      />

      {/* Step 1: a new upload arrives */}
      <div aria-hidden="true">
        <div className="absolute rounded-lg bg-black/40" style={{ left: 192, top: 108, width: 166, height: 107 }} />
        <div className="absolute rounded-lg bg-black/60" style={{ left: 185, top: 101, width: 180, height: 107 }} />
        <div className="absolute overflow-hidden rounded-lg" style={{ left: 178, top: 94, width: 194, height: 107 }}>
          <SceneArt scene="presenter" />
        </div>
        <div
          className="absolute rounded-lg bg-white px-2.5 pt-2 pb-1.5 text-black shadow-[0_6px_18px_rgb(0_0_0/0.25)]"
          style={{ left: 252, top: 108, width: 114, height: 76 }}
        >
          <span className="flex items-center gap-1.5 text-[9px] font-medium text-black/60">
            <span className="inline-flex h-[10px] w-[14px] items-center justify-center rounded-[3px] bg-[#e5383b]">
              <svg viewBox="0 0 10 10" width="5" height="5" fill="#fff">
                <path d="M2 1v8l7-4z" />
              </svg>
            </span>
            Your channel
          </span>
          <span className="mt-1.5 block text-[14px] leading-tight font-bold">Episode 12 is live</span>
          <span className="mt-2 flex gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-[6px] w-[18px] rounded-sm bg-black/15" />
            ))}
          </span>
          <span className="absolute -top-[6px] -right-[5px] rounded bg-[#f6c945] px-2 py-0.5 text-[11px] font-bold text-black">
            New
          </span>
        </div>
      </div>

      <Connector left={395} width={108} />

      {/* Step 2: stacked, edited clips */}
      <div aria-hidden="true">
        <div className="absolute overflow-hidden rounded-lg opacity-35" style={{ left: 566, top: 74, width: 98, height: 146 }}>
          <SceneArt scene="studioDuo" align="xMinYMid" />
        </div>
        <div className="absolute overflow-hidden rounded-lg opacity-60" style={{ left: 555, top: 82, width: 98, height: 146 }}>
          <SceneArt scene="vlogger" />
        </div>
        <div className="absolute overflow-hidden rounded-lg" style={{ left: 543, top: 90, width: 98, height: 146 }}>
          <SceneArt scene="sofaTrio" />
        </div>
      </div>

      <Connector left={672} width={110} />

      {/* Step 3: scheduled across platforms */}
      <div aria-hidden="true">
        <div className="absolute overflow-hidden rounded-lg" style={{ left: 802, top: 80, width: 91, height: 133 }}>
          <SceneArt scene="presenter" align="xMidYMid" />
        </div>
        <span className="absolute text-[14px] text-white" style={{ left: 910, top: 90 }}>
          New video
        </span>
        <div className="absolute flex" style={{ left: 910, top: 122 }}>
          {destinations.map((d, i) => (
            <span
              key={i}
              className="-mr-1.5 inline-flex size-[26px] items-center justify-center rounded-full ring-2 ring-[#3a302b]"
              style={{ background: d.color }}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={d.glyph} />
              </svg>
            </span>
          ))}
        </div>
        <span className="absolute text-[15px] font-semibold text-white" style={{ left: 910, top: 186 }}>
          Tomorrow, 9:00am
        </span>
        <span className="absolute text-[14px] text-white/50" style={{ left: 910, top: 208 }}>
          every weekday
        </span>
      </div>

      {/* Titles and descriptions */}
      {steps.map((step, i) => (
        <div key={step.title} className="absolute" style={{ left: COLUMNS[i] - TEXT_W / 2, top: 282, width: TEXT_W }}>
          <h3 className="flex items-center gap-2 text-[17px] leading-6 font-semibold text-white">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-white/75" aria-hidden="true">
              {step.icon}
            </svg>
            {step.title}
          </h3>
          <p className="mt-2.5 text-[14px] leading-[20px] text-white/50">{step.description}</p>
        </div>
      ))}
    </div>
  );
}
