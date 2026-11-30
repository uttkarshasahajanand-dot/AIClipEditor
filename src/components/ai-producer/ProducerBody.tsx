"use client";

import type { ReactNode } from "react";
import { ProducerStudio } from "./ProducerContext";
import { ProducerFaq } from "./ProducerFaq";
import { ProducerHero } from "./ProducerHero";
import { StickyComposer } from "./StickyComposer";
import { StyleGallery } from "./StyleGallery";

const GALLERY_ID = "style-gallery";

/**
 * The AI Producer page content: hero, style gallery and FAQ share one demo
 * state with the floating composer. The footer is passed in and sits inside
 * the same scrolling panel, below the FAQ.
 */
export function ProducerBody({ footer }: { footer: ReactNode }) {
  return (
    <ProducerStudio>
      <main>
        <ProducerHero
          onPickPreset={() =>
            document.getElementById(GALLERY_ID)?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start",
            })
          }
        />
        <StyleGallery id={GALLERY_ID} />
        <ProducerFaq />
      </main>
      {footer}
      <StickyComposer />
    </ProducerStudio>
  );
}
