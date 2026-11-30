import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CtaBand, Faq, FeatureGrid, Ghost, Head, Note, Reveal, Section, StartCta } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { H1, LEAD } from "@/components/products/styles";
import { ConversationHero, ConversationScan, EditAbilities, FormatGallery, Journey, MomentTypes, PlatformRow, WeekPlan } from "@/components/podcasters/PodcastVisuals";

export const metadata: Metadata = {
  title: "Podcasters: turn every episode into short clips | ClipForge AI",
  description: "Upload a podcast episode, find the moments worth sharing, edit the clips and publish or schedule them. A front-end demo on sample footage: analysis and publishing are simulated.",
};

const BENEFITS = [
  { icon: "history", title: "Save hours of editing", text: "Review a ranked list of moments instead of listening back through a whole episode." },
  { icon: "sparkles", title: "Find the good parts faster", text: "Quotes, opinions, stories and reactions are marked for you, so nothing worth sharing slips past." },
  { icon: "film", title: "More content from every episode", text: "One conversation becomes a set of clips, each ready to stand on its own." },
  { icon: "scissors", title: "Simpler short-form video", text: "Captions, vertical framing and trims start from sensible defaults." },
  { icon: "calendar", title: "Publish consistently", text: "Line the clips up across the week and across platforms, ahead of time." },
];

const FAQ = [
  { q: "How does ClipForge turn a podcast into clips?", a: "You upload an episode, and ClipForge scores the conversation for moments worth sharing, then cuts each into a short clip. In this demo the analysis is simulated and runs on sample footage and an invented transcript, so nothing is read from your audio." },
  { q: "Does it work with audio-only podcasts?", a: "ClipForge is built around video. A recording with a picture, such as a video podcast or an interview, gives you clips you can frame and caption. Audio-only shows would need a still image or animation, which is not part of the demo." },
  { q: "Are the captions automatic?", a: "Captions are on from the start and every line is editable. In the demo they are sample text, not a transcription of your episode." },
  { q: "Can I edit the clips?", a: "Yes. Trim the start and end, restyle the captions (karaoke, plain or one word), change the shape and slide the frame so the speaker stays in it." },
  { q: "Which video formats can I upload?", a: "MP4, MOV, M4V, WebM, MKV and AVI, up to 4 GB. The Studio checks the file before it starts." },
  { q: "Which platforms can I publish to?", a: "Instagram Reels, YouTube Shorts, TikTok, Facebook and LinkedIn, each with its own shape and caption limit shown in the composer." },
  { q: "Does it really post for me?", a: "No. Connections and publishing are simulated in this front-end demo, and nothing is ever sent to a social network." },
  { q: "Can I schedule clips across the week?", a: "Yes. Pick a day and time and the clip appears on the content calendar, where you can drag it between days." },
];

export default function Page() {
  return (
    <ProductShell>
      <section className="relative isolate overflow-hidden bg-lp-bg pt-14 pb-16 md:pt-24 md:pb-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_50%_100%,rgb(255_255_255/0.06),transparent)]" />
        <div className="mx-auto w-full max-w-[1320px] px-4 min-[1024px]:px-8">
          <div className="grid items-end gap-8 min-[1024px]:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="m-0 mb-6 inline-flex items-center gap-2 rounded-full bg-lp-ink/[0.07] px-3.5 py-1.5 font-mono text-[11.5px] tracking-[0.14em] text-lp-text2 uppercase ring-1 ring-lp-line"><span className="size-1.5 rounded-full bg-lp-sky" />For podcasters</p>
              <h1 className={H1}>Every episode holds <Glow>a week of clips.</Glow></h1>
            </div>
            <div>
              <p className={LEAD}>Upload a long conversation. ClipForge marks the quotes, opinions and reactions worth sharing, cuts them into vertical clips, and helps you publish or schedule them.</p>
              <div className="mt-7 flex flex-col gap-3 min-[520px]:flex-row"><StartCta>Upload an episode</StartCta><Ghost href="#moments">See how it finds moments</Ghost></div>
            </div>
          </div>
          <Reveal className="mt-12 md:mt-16"><ConversationHero /></Reveal>
          <Note className="mt-4">Sample episode and invented quotes. Analysis is simulated in this demo.</Note>
        </div>
      </section>

      <Section id="moments" tone="alt">
        <Head eyebrow="One podcast, many clips" title={<>Quotes, opinions, stories <Glow>and reactions.</Glow></>} text="Choose a kind of moment to read the part of the conversation it comes from, and see the clip it becomes." />
        <MomentTypes />
      </Section>

      <Section>
        <Head eyebrow="Podcast examples" title={<>Whatever kind of show <Glow>you make.</Glow></>} text="Interviews, guest conversations, lessons, business talk, stories and group discussions each have their own kind of clip." />
        <FormatGallery />
      </Section>

      <Section tone="alt">
        <Head eyebrow="AI clip generation" title={<>It listens to the whole conversation <Glow>so you do not have to.</Glow></>} text="Press the button and watch a sample transcript get read line by line, with the strongest moments tagged and scored." />
        <Reveal><ConversationScan /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Clip editing" title={<>Finish each clip <Glow>your way.</Glow></>} text="Pick an ability and the phone shows it working on a sample clip." />
        <Reveal><EditAbilities /></Reveal>
      </Section>

      <Section tone="alt">
        <Head eyebrow="Social media content" title={<>One clip, <Glow>five feeds.</Glow></>} text="Each platform gets the shape and length it prefers, with a caption written for where it will live." />
        <PlatformRow />
      </Section>

      <Section>
        <Head eyebrow="The repurposing workflow" title={<>From finished episode <Glow>to scheduled post.</Glow></>} text="Five steps, one place." center />
        <Journey />
      </Section>

      <Section tone="alt">
        <Head eyebrow="Consistency" title={<>One episode. <Glow>A steady schedule.</Glow></>} text="Set how many clips you cut and how often you post, and see how long a single recording keeps the feed moving." />
        <Reveal><WeekPlan /></Reveal>
      </Section>

      <Section>
        <Head eyebrow="Benefits" title={<>More show, <Glow>less editing.</Glow></>} text="Qualitative benefits only. No listener numbers or results are claimed on this page." />
        <FeatureGrid items={BENEFITS} />
      </Section>

      <Section tone="alt">
        <div className="mx-auto max-w-[56rem]">
          <Head eyebrow="FAQ" title="Questions, answered." center />
          <Reveal><Faq items={FAQ} /></Reveal>
        </div>
      </Section>

      <CtaBand title={<>Your next episode is already <Glow>full of clips.</Glow></>} text="Open the Studio, run the sample episode and walk the whole way from upload to a scheduled clip." label="Upload an episode" second={{ label: "Explore the clip generator", href: "/products/ai-clip-generator" }} posters={["podcast", "ed-interview", "scene-sofa-trio"]} />
    </ProductShell>
  );
}
