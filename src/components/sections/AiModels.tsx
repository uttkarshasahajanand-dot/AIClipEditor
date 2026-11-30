import Link from "next/link";
import { SparklesIcon } from "@/components/ui/icons";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { ReframeVideo } from "./ReframeVideo";

/** A real looping clip with the prompt that would find the moment, and the scene it picks. */
function ClipAnythingCard() {
  return (
    <>
      <div className="absolute inset-0">
        <ClipVideo name="clipanything-card" srcUrl="/homepage/videos/clipanything-card.mp4" posterUrl="/homepage/posters/clipanything-card.jpg" className="size-full" />
      </div>
      <div className="absolute inset-x-4 top-4 rounded-xl bg-black/55 px-4 py-3 text-left backdrop-blur-md">
        <p className="m-0 text-xs leading-4 font-medium text-white/60">Prompt</p>
        <p className="m-0 mt-0.5 text-sm leading-5 font-medium text-[#f5b02e] min-[768px]:text-base">Give me the best scoring play of the match</p>
      </div>
      <span className="absolute bottom-4 left-4 rounded-md bg-[#3dd68c] px-2 py-1 text-[11px] leading-none font-semibold text-black">MATCH</span>
    </>
  );
}

const models = [
  {
    name: "ClipAnything",
    href: "/features/clipanything",
    description:
      "Every other AI clipping tool only works with video podcasts. ClipAnything is the only AI clipping model that turns any genre — vlogs, gaming, sports, interviews, explainer videos — into viral clips in 1 click.",
    visual: <ClipAnythingCard />,
  },
  {
    name: "ReframeAnything",
    href: "/#demo",
    description:
      "The only AI reframe model that resizes any video for any platform and keeps moving subjects centered with AI object tracking. If you want more control, use manual tracking to instruct AI exactly what to follow.",
    visual: <ReframeVideo />,
  },
];

/**
 * Measured on the reference at 1440px: 80px padding (30px on phones), an
 * 800px text block (16px label, 48px headline, 20px/30px description) and two
 * 584x396 #191919 cards, 20px radius, 32px apart, each with a 24px title and a
 * 16px description 24px below. It stays two columns down to 768px and stacks
 * on phones (10px radius, 16px under the picture, 18px title, 14px text). The
 * ClipAnything card is a still image and the ReframeAnything card a looping
 * video; neither has a hover effect.
 */
export function AiModels() {
  return (
    <section
      id="models"
      aria-labelledby="ai-models-title"
      className="scroll-mt-24 py-[30px] min-[768px]:py-20"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 min-[768px]:px-10">
        <div className="flex flex-col gap-6 min-[768px]:gap-12">
          <div className="mx-auto w-full max-w-[800px] text-center">
            <p className="flex items-center justify-center gap-2 text-sm leading-[17px] font-semibold text-white/50 uppercase min-[768px]:text-base min-[768px]:leading-[21px]">
              <SparklesIcon width={16} height={16} />
              AI editing models
            </p>
            <h2
              id="ai-models-title"
              className="mt-3 text-[24px] leading-[26.88px] font-semibold tracking-[-0.7px] text-balance text-white min-[768px]:text-[48px] min-[768px]:leading-[51.84px] min-[768px]:tracking-[-1.584px]"
            >
              AI that understands every pixel of your video
            </h2>
            <p className="mt-3 text-[14.08px] leading-[1.45] text-white/50 min-[768px]:mt-[11px] min-[768px]:text-[20px] min-[768px]:leading-[30px] min-[768px]:tracking-[-0.8px]">
              The most powerful AI editing models that work on any video. Built for speed, accuracy, and creative flexibility.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 min-[768px]:grid-cols-2">
            {models.map((m) => (
              <article key={m.name} className="flex flex-col gap-4 min-[768px]:gap-6">
                <div className="relative aspect-[1.47475/1] w-full overflow-hidden rounded-[10px] bg-[#191919] min-[768px]:rounded-[20px]">
                  {m.visual}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="m-0 text-[18.08px] leading-[20.6px] font-semibold text-white min-[768px]:text-[24px] min-[768px]:leading-[26.88px] min-[768px]:tracking-[-0.7px]">
                    <Link href={m.href} className="transition-opacity duration-200 hover:opacity-70">
                      {m.name}
                    </Link>
                  </h3>
                  <p className="m-0 text-[14.08px] leading-[normal] text-white/50 min-[768px]:text-base min-[768px]:leading-6 min-[768px]:tracking-[-0.5px]">
                    {m.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
