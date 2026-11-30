import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CaptionHero, CaptionStudio, HighlightDemo, StyleLab } from "@/components/products/CaptionVisuals";
import { LineBreaker, MuteCompare, PresetGallery } from "@/components/products/CaptionDemo";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";

export const metadata: Metadata = {
  title: "AI Captions: animated, editable, on-brand | ClipForge AI",
  description: "Karaoke, plain and one-word captions you can restyle and edit. A ClipForge front-end demo: captions here are sample text on sample clips.",
};

const BENEFITS = [
  { icon: "sound", title: "Watchable on mute", text: "Most short video is watched without sound. Captions carry the message when the audio is off." },
  { icon: "sparkles", title: "Words that hold attention", text: "Karaoke highlighting keeps the eye on the speaker and gives each clip a clear rhythm." },
  { icon: "edit", title: "Fix anything in seconds", text: "Click a line, correct the word and see the preview update straight away." },
  { icon: "grid", title: "A look that is yours", text: "Choose the font, size, position, case and colours so captions match the way you present." },
  { icon: "film", title: "Three styles to start", text: "Karaoke, plain or one word at a time, each tuned for a different kind of clip." },
  { icon: "check", title: "Consistent across clips", text: "Settle on a style once and apply the same look to every clip you publish." },
];

const FAQ = [
  { q: "Are these captions generated from my audio?", a: "Not in this preview. ClipForge is a front-end demo, so the captions are sample text on sample clips. Nothing is transcribed from your video." },
  { q: "Does it translate captions into other languages?", a: "No. The demo shows captions in a single language and has no translation. It is not something this page promises." },
  { q: "Can I edit the words?", a: "Yes. Every caption line is an editable text field, and the preview updates as you type." },
  { q: "What can I customize?", a: "The style (karaoke, plain or one word), position, size, font, uppercase, bold, text colour and highlight colour." },
  { q: "Are captions part of the downloaded file?", a: "No. In the demo, captions are drawn over the preview in your browser and are not burned into the downloaded video." },
  { q: "Does the style apply to every clip?", a: "Each clip keeps its own style, so you can match one look across clips or tailor a single clip." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(40%_50%_at_50%_55%,rgb(255_255_255/0.06),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="mx-auto max-w-[52rem] text-center">
            <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />AI Captions</p>
            <h1 className={H1}>Captions that read like <Glow>part of the video.</Glow></h1>
            <p className={`${LEAD} mx-auto mt-6 max-w-[38rem]`}>Pick a style, edit the words and watch the clip change as you work. Karaoke, plain or one word at a time.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[520px]:flex-row"><StartCta>Add captions to a clip</StartCta><Ghost href="#presets">Browse the styles</Ghost></div>
          </div>
          <div className="mt-14 md:mt-20"><CaptionHero /></div>
          <Note className="mt-8 text-center">Demo captions on sample footage. Nothing is transcribed or uploaded.</Note>
        </div>
      </section>

      <Section id="presets" tone="alt">
        <Head eyebrow="Style presets" title={<>Pick a look. <Glow>Keep it or tweak it.</Glow></>} text="Six starting points, from bold karaoke to a quiet editorial line. Choose one and the sample clip restyles at once." />
        <Reveal><PresetGallery /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Caption styles" title={<>Three styles, <Glow>one clip.</Glow></>} text="The same moment, captioned three ways. Pick the one that suits how the speaker talks." center />
        <StyleLab />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Highlighted words" title={<>Let the right word <Glow>pop.</Glow></>} text="In karaoke style the current word is highlighted. Choose the colour that sits well on your footage." />
        <Reveal><HighlightDemo /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Customization" title={<>Style it. Edit it. <Glow>Watch it update.</Glow></>} text="Every control below drives the phone preview. Change the position, the size, the font and the colours, then correct a word." />
        <CaptionStudio />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Pacing" title={<>Choose how fast <Glow>it reads.</Glow></>} text="Group the words into lines of one to six and the preview re-times itself." />
        <Reveal><LineBreaker /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="On mute" title={<>Heard by <Glow>everyone.</Glow></>} text="Drag the divider to compare the clip with and without captions." />
        <Reveal><MuteCompare /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Benefits" title="Captions that earn their place." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section>
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand title={<>Give every clip <Glow>captions that fit.</Glow></>} text="Open the Studio, generate the sample clips and restyle their captions with the same controls." label="Add captions to a clip" second={{ label: "Explore the editor", href: "/products/ai-video-editor" }} posters={["scene-speaker", "podcast", "scene-vlogger"]} />
    </ProductShell>
  );
}
