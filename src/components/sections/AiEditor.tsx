import { EditorShowcase } from "@/components/showcase/EditorShowcase";
import { ScaledCanvas } from "@/components/showcase/ScaledCanvas";

const EDITOR_W = 1200;
const EDITOR_H = 743;

/**
 * Layout follows the reference measured at 1440px: 80px section padding, an
 * 800px text block and a 1200x743 canvas 48px below. On phones the reference
 * shrinks to 30px padding, a 24px headline and 14px description, with the
 * same canvas scaled down. The canvas plays by itself and has no controls,
 * hover state or click behavior, as on the reference.
 */
export function AiEditor() {
  return (
    <section id="ai-editor" aria-labelledby="ai-editor-title" className="scroll-mt-24 py-[30px] sm:py-20">
      <div className="mx-auto w-full max-w-[1264px] px-4 sm:px-8">
        <div className="flex flex-col gap-6 sm:gap-12">
          <div className="mx-auto w-full max-w-[800px] text-center">
            <p className="flex items-center justify-center gap-2 text-sm leading-[17px] text-white/50 sm:text-base sm:leading-[21px]">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m4 20 11-11m0 0 2-5 1 3 3 1-5 2zM5 5v3M3.5 6.5h3" />
              </svg>
              AI VIDEO EDITOR
            </p>
            <h2
              id="ai-editor-title"
              className="mt-3 text-[24px] leading-[26.88px] font-semibold tracking-[-0.7px] text-balance text-white sm:text-[48px] sm:leading-[51.84px] sm:tracking-[-1.584px]"
            >
              AI that edits with you, not just for you
            </h2>
            <p className="mt-3 text-[14px] leading-[1.45] text-white/50 sm:mt-[11px] sm:text-[20px] sm:leading-[30px]">
              Take the controls yourself or let ClipForge handle it. Either way, it&apos;s quick.
            </p>
          </div>

          <ScaledCanvas width={EDITOR_W} height={EDITOR_H} className="rounded-[10px] bg-[#191919] sm:rounded-[20px]">
            <EditorShowcase />
          </ScaledCanvas>
        </div>
      </div>
    </section>
  );
}
