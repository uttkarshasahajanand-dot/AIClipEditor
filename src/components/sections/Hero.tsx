import { VideoInput } from "@/components/ui/VideoInput";
import { HeroHeadline } from "./HeroHeadline";

/**
 * Hero laid out from the reference measured at 1440px: 80px above the eyebrow
 * (100px on tablets, 24px on phones), a 24px gap between eyebrow, headline and
 * subtitle (12px on phones), 48px (24px on phones) to the input bar, and the
 * bottom padding that keeps the demo carousel where it was. The reference has
 * no entrance animation and no background effect: only the headline phrase
 * rotates (see HeroHeadline).
 */
export function Hero() {
  return (
    <section className="pt-6 pb-16 min-[768px]:pt-[100px] min-[992px]:pt-20 min-[992px]:pb-[66px]">
      <div className="mx-auto w-full max-w-[1280px] px-4 min-[768px]:px-10">
        <div className="flex flex-col items-center gap-6 text-center min-[768px]:gap-12">
          <div className="flex w-full flex-col items-center gap-3 min-[768px]:gap-6">
            <p className="m-0 text-xs leading-[normal] font-semibold text-white/50 uppercase min-[768px]:text-base min-[768px]:leading-5 min-[768px]:tracking-[0.2px]">
              AI video clipping and editing tool
            </p>
            <HeroHeadline />
            <p className="m-0 max-w-[41.125rem] text-sm leading-[22px] text-white/50 min-[768px]:text-xl min-[768px]:leading-[30px] min-[768px]:tracking-[-0.8px]">
              Paste a link or drop in a raw recording. ClipForge finds the best moments, adds captions, reframes them for vertical and gets every clip ready to share.
            </p>
          </div>
          <VideoInput />
        </div>
      </div>
    </section>
  );
}
