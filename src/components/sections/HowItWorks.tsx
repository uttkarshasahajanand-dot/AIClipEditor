import { Fragment, type ReactNode } from "react";
import { ScanIcon, ShareIcon, UploadIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnalyzeMockup, ExportMockup, UploadMockup } from "./how/mockups";

type Step = {
  title: string;
  description: string;
  icon: ReactNode;
  mockup: ReactNode;
};

const steps: Step[] = [
  {
    title: "Upload your long video",
    description:
      "Drop in a recording or paste a link. Podcasts, interviews, streams and webinars all work as a starting point.",
    icon: <UploadIcon />,
    mockup: <UploadMockup />,
  },
  {
    title: "Let AI find the best moments",
    description:
      "ClipForge scans the transcript, audio and visuals to surface the hooks, stories and insights worth sharing.",
    icon: <ScanIcon />,
    mockup: <AnalyzeMockup />,
  },
  {
    title: "Export and share your clips",
    description:
      "Review short vertical clips with captions already added, tweak what you like, then download or share them.",
    icon: <ShareIcon />,
    mockup: <ExportMockup />,
  },
];

/** A thin vertical connector shown between stacked steps on small screens. */
function MobileConnector() {
  return (
    <li aria-hidden="true" className="flex list-none justify-center lg:hidden">
      <span className="h-10 w-px bg-gradient-to-b from-accent/70 to-transparent" />
    </li>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-24 py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="how-it-works-title"
            eyebrow="How it works"
            title="From one long video to a week of clips"
            description="Three simple steps take you from a raw recording to short, captioned clips that are ready to publish."
          />
        </Reveal>

        <ol className="mt-12 flex flex-col sm:mt-14 lg:grid lg:grid-cols-3 lg:gap-x-8">
          {steps.map((step, i) => (
            <Fragment key={step.title}>
              <li className="mx-auto w-full max-w-[560px] list-none lg:max-w-none">
                <Reveal delay={i * 120} className="h-full">
                  <div className="group h-full rounded-[24px] bg-surface p-4 ring-1 ring-white/10 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:ring-white/20 sm:p-5">
                    {step.mockup}
                    <div className="px-1 pt-5 pb-1">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#4f1fd1] text-[15px] font-semibold text-white shadow-[0_0_20px_rgb(103_35_255/0.5)]">
                          {i + 1}
                        </span>
                        <span className="text-white/60 transition-colors duration-300 group-hover:text-white">
                          {step.icon}
                        </span>
                        {i < steps.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="ml-1 hidden h-px flex-1 bg-[linear-gradient(90deg,rgb(167_139_250/0.7)_0_50%,transparent_50%)] bg-[length:8px_1px] lg:block"
                          />
                        )}
                      </div>
                      <h3 className="mt-4 text-[22px] leading-tight font-semibold tracking-[-0.02em] text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
              {i < steps.length - 1 && <MobileConnector />}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
