import { CheckIcon, LinkIcon, UploadIcon } from "@/components/ui/icons";
import { SceneArt } from "@/components/visuals/SceneArt";

/** Shared frame for the three step mockups. */
function MockupFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-[250px] overflow-hidden rounded-2xl bg-black/45 p-4 ring-1 ring-white/10 sm:h-[270px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgb(103_35_255/0.18),transparent_70%)]"
      />
      <div className="relative size-full">{children}</div>
    </div>
  );
}

/** Step 1: a dropzone with a file that is uploading. */
export function UploadMockup() {
  return (
    <MockupFrame>
      <div className="flex size-full flex-col gap-3">
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.03] text-center">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent/25 text-[#c4b0ff] ring-1 ring-accent/40">
            <UploadIcon />
          </span>
          <p className="mt-3 text-[15px] font-medium text-white">
            Drop a video or paste a link
          </p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-white/45">
            <LinkIcon width={14} height={14} />
            MP4, MOV or a public video link
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-2.5 ring-1 ring-white/10">
          <div className="h-10 w-[70px] shrink-0 overflow-hidden rounded-md">
            <SceneArt scene="studioDuo" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 text-[13px]">
              <span className="truncate font-medium text-white">episode-12.mp4</span>
              <span className="shrink-0 text-white/45">48:30</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full animate-fill rounded-full bg-gradient-to-r from-[#6723ff] to-[#a78bfa]" />
            </div>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}

const tags = [
  { label: "Hook", left: "10%", width: "17%" },
  { label: "Peak", left: "40%", width: "17%" },
  { label: "Insight", left: "70%", width: "20%" },
];

/** Step 2: a scanning line sweeps across the video while moments light up. */
export function AnalyzeMockup() {
  return (
    <MockupFrame>
      <div className="flex size-full flex-col gap-3">
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl ring-1 ring-white/10">
          <SceneArt scene="sofaTrio" />
          <div className="absolute inset-0 bg-black/25" />
          <span
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-px animate-scan bg-[#c4b0ff] shadow-[0_0_14px_3px_rgb(167_139_250/0.8)]"
          />
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur">
            <span className="size-1.5 animate-pulse-ring rounded-full bg-[#a78bfa]" />
            AI is analyzing
          </span>
        </div>

        <div className="relative h-9 shrink-0 rounded-lg bg-white/[0.06] ring-1 ring-white/10">
          {tags.map((tag, i) => (
            <span
              key={tag.label}
              className="absolute top-1 bottom-1 flex animate-pulse-ring items-center justify-center overflow-hidden rounded-md bg-accent/40 px-1 text-[10px] font-semibold whitespace-nowrap text-white ring-1 ring-[#a78bfa]/60"
              style={{ left: tag.left, width: tag.width, animationDelay: `${i * 0.5}s` }}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
}

const exported = [
  { scene: "presenter", align: "xMidYMid" },
  { scene: "studioDuo", align: "xMinYMid" },
  { scene: "vlogger", align: "xMidYMid" },
] as const;

/** Step 3: finished vertical clips ready to download or share. */
export function ExportMockup() {
  return (
    <MockupFrame>
      <div className="flex size-full flex-col gap-3">
        <div className="flex min-h-0 flex-1 justify-center gap-3">
          {exported.map((clip, i) => (
            <div
              key={i}
              className="relative aspect-[9/16] h-full overflow-hidden rounded-lg ring-1 ring-white/15"
            >
              <SceneArt scene={clip.scene} align={clip.align} />
              <span className="absolute top-1.5 right-1.5 inline-flex size-5 items-center justify-center rounded-full bg-[#42e86b] text-black">
                <CheckIcon width={11} height={11} />
              </span>
              <span className="absolute bottom-1.5 left-1.5 rounded bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-white">
                9:16
              </span>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <span className="flex h-9 flex-1 items-center justify-center rounded-lg bg-white text-[13px] font-semibold text-black">
            Download
          </span>
          <span className="flex h-9 flex-1 items-center justify-center rounded-lg bg-white/10 text-[13px] font-semibold text-white ring-1 ring-white/10">
            Share
          </span>
        </div>
      </div>
    </MockupFrame>
  );
}
