import { DubInput } from "@/components/ai-dubbing/Dv";
import { CaptionedClip } from "./Cap";

export const CAP_STEPS = ["Reading your link", "Transcribing (sample)", "Styling captions (sample)"];
export const CAP_DONE = "Demo only: this preview does not upload, transcribe or caption anything. Watch the sample clips on this page to see what animated captions look like.";

/** The notes the reference prints under its input. Rewritten as a plain statement of this preview. */
export function InputNotes() {
  return (
    <div className="flex max-w-[632px] flex-col gap-1.5 text-center text-xs leading-[1.5] text-white/40">
      <p className="m-0">Paste a link from YouTube, Google Drive, Vimeo, Zoom and similar services, or choose an MP4, MOV or WebM file. This preview does not fetch or process either.</p>
      <p className="m-0">Planned languages: English, German, Spanish, French, Portuguese and 20 more.</p>
    </div>
  );
}

const SAY = "Stop scrolling this takes ten seconds to set up and it looks great on every single platform";

/**
 * Hero, measured on the reference at 1440px: a 98px top padding, an 864px-wide
 * 60px/500 headline (-4.2px tracking; the first and last phrases grey, the
 * middle white) over a 20px grey line, the input pill 48px below, then a
 * 1174px row of three looping crops of one clip, centred on the tall one:
 * 300x300 with orange capitals, 300x528 vertical with white capitals and a
 * yellow active word, and 528x300 with a lower-case pill caption. The captions
 * are live overlays that follow the playing clip. On phones the crops are
 * 91x91, 91x161 and 161x91.
 */
export function CapHero() {
  return (
    <header className="pt-12 pb-[42px] min-[768px]:pt-[98px]">
      <div className="mx-auto flex w-full max-w-[1425px] flex-col items-center gap-10 px-6 min-[768px]:gap-12">
        <div className="flex w-full max-w-[864px] flex-col items-center gap-5 text-center">
          <h1 className="animate-fade-up m-0 text-[clamp(28px,7.4vw,60px)] leading-[1.2] font-medium tracking-[-0.07em] text-[#fafafa] motion-reduce:animate-none">
            <span className="text-white/50">Eye-catching</span> animated AI captions <span className="text-white/50">added in 1 click</span>
          </h1>
          <p className="animate-fade-up m-0 max-w-[640px] text-base leading-6 font-medium text-white/50 motion-reduce:animate-none min-[768px]:text-xl min-[768px]:leading-[30px]" style={{ animationDelay: "120ms" }}>
            Make your videos impossible to scroll past with animated captions that grab attention and keep viewers watching. Our captions feature is designed to work for every social platform.
          </p>
        </div>

        <div className="animate-fade-up flex w-full flex-col items-center gap-4 motion-reduce:animate-none" style={{ animationDelay: "200ms" }}>
          <DubInput ctaLabel="Add captions now" steps={CAP_STEPS} doneText={CAP_DONE} />
          <InputNotes />
        </div>

        <div className="animate-fade-up flex w-full max-w-[1174px] items-center justify-center gap-3 motion-reduce:animate-none min-[768px]:gap-6" style={{ animationDelay: "280ms" }}>
          <div className="aspect-square min-w-0 flex-[300_1_0%] overflow-hidden rounded-[10px] min-[768px]:rounded-[14px]">
            <CaptionedClip n="ap-portrait" text={SAY} look="orange" size={6.5} className="size-full" where="bottom-[10%]" />
          </div>
          <div className="aspect-[300/528] min-w-0 flex-[300_1_0%] overflow-hidden rounded-[10px] min-[768px]:rounded-[14px]">
            <CaptionedClip n="ap-portrait" text={SAY} look="yellow" size={9} className="size-full" where="bottom-[14%]" />
          </div>
          <div className="aspect-[528/300] min-w-0 flex-[528_1_0%] overflow-hidden rounded-[10px] min-[768px]:rounded-[14px]">
            <CaptionedClip n="ap-portrait" text={SAY} look="pill" size={4.6} perLine={4} className="size-full" where="bottom-[10%]" />
          </div>
        </div>
      </div>
    </header>
  );
}
