import { ScaledCanvas } from "@/components/showcase/ScaledCanvas";
import { WorkflowVisual } from "@/components/showcase/WorkflowVisual";

/**
 * Layout follows the reference measured at 1440px: 80px section padding, an
 * 800px text block (16px label, 48px headline, 20px/30px description) and a
 * 1200x501 card 48px below. On phones the reference shrinks to 30px padding,
 * a 24px headline and 14px description, with the same card scaled down.
 */
export function WorkflowAutomation() {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-title"
      className="scroll-mt-24 py-[30px] sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1264px] px-4 sm:px-8">
        <div className="flex flex-col gap-6 sm:gap-12">
          <div className="mx-auto w-full max-w-[800px] text-center">
            <p className="flex items-center justify-center gap-2 text-sm leading-[17px] text-white/50 sm:text-base sm:leading-[21px]">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 12a8 8 0 0 0-14-5.3L4 9M4 4v5h5M4 12a8 8 0 0 0 14 5.3L20 15M20 20v-5h-5" />
              </svg>
              WORKFLOW AUTOMATION
            </p>
            <h2
              id="workflow-title"
              className="mt-3 text-[24px] leading-[26.88px] font-semibold tracking-[-0.7px] text-balance text-white sm:text-[48px] sm:leading-[51.84px] sm:tracking-[-1.584px]"
            >
              Your video creation process — now on autopilot
            </h2>
            <p className="mt-3 text-[14px] leading-[1.45] text-white/50 sm:mt-[11px] sm:text-[20px] sm:leading-[30px]">
              Create and publish videos 5x faster with ClipForge AI&apos;s web app and API, so you can
              go on vacation and still keep your content rolling.
            </p>
          </div>

          <ScaledCanvas
            width={1200}
            height={501}
            className="rounded-[10px] bg-[#191919] sm:rounded-[20px]"
          >
            <WorkflowVisual />
          </ScaledCanvas>
        </div>
      </div>
    </section>
  );
}
