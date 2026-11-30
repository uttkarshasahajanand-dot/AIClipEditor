import { useState, type CSSProperties, type ReactNode } from "react";
import type { StyleId } from "@/components/sections/captionStyles";
import { CaptionVideo } from "@/components/showcase/CaptionVideo";
import { ClippingStage } from "@/components/showcase/ClippingStage";
import { ReframeStage } from "@/components/showcase/ReframeStage";
import { CheckIcon, SelectorIcon } from "@/components/ui/icons";
import {
  SceneArt,
  type SceneAlign,
  type FootageScene,
  type SceneName,
} from "@/components/visuals/SceneArt";

/**
 * Product mockups for the demo carousel.
 * Every slide is laid out on a fixed 1000x600 canvas (the carousel scales the
 * canvas to the card width), so proportions stay identical at every size.
 */

export type SlideProps = {
  active: boolean;
  /** The slide is the active one or sits next to it. */
  near?: boolean;
  /** Changes whenever the visitor moves to a different slide. */
  epoch?: number;
};

/* ------------------------------------------------------------------ */
/* Shared helpers                                                       */
/* ------------------------------------------------------------------ */

const at = (left: number, top: number, width: number, height?: number): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width,
  ...(height === undefined ? {} : { height }),
});

/** Staggered entrance that plays whenever the slide becomes active. */
const pop = "group-data-[active=true]/slide:animate-pop-in";
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

function SlideRoot({
  active,
  backdrop,
  children,
}: {
  active: boolean;
  /** Scene used as a heavily blurred, tinted backdrop. */
  backdrop?: FootageScene;
  children: ReactNode;
}) {
  return (
    <div
      data-active={active}
      className="group/slide absolute inset-0 overflow-hidden bg-[#171718]"
    >
      {backdrop ? (
        <>
          <div className="absolute -inset-20 opacity-60 blur-[60px]">
            <SceneArt scene={backdrop} still />
          </div>
          <div className="absolute inset-0 bg-black/45" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_35%,#2a2e2f,#171718)]" />
      )}
      {children}
    </div>
  );
}

type FrameProps = {
  scene: FootageScene;
  align?: SceneAlign;
  style?: CSSProperties;
  className?: string;
  zoom?: { scale: number; origin: string };
  children?: ReactNode;
};

/** A video frame: scene art clipped to a rounded rectangle. */
function Frame({ scene, align, style, className = "", zoom, children }: FrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] bg-black ring-1 ring-white/10 ${className}`}
      style={style}
    >
      <div
        className="size-full"
        style={zoom ? { transform: `scale(${zoom.scale})`, transformOrigin: zoom.origin } : undefined}
      >
        <SceneArt scene={scene} align={align} />
      </div>
      {children}
    </div>
  );
}

/**
 * Deterministic pseudo-random integers in [min, max]. Rounded to whole numbers
 * so server and client render identical markup.
 */
function noise(count: number, seed: number, min: number, max: number): number[] {
  return Array.from({ length: count }, (_, i) => {
    const n = Math.abs(Math.sin((i + 1) * 12.9898 * seed) * 43758.5453) % 1;
    return Math.round(min + n * (max - min));
  });
}

/* ------------------------------------------------------------------ */
/* 1. AI clipping                                                       */
/* ------------------------------------------------------------------ */

export function ClippingSlide({ active, epoch }: SlideProps) {
  return (
    <SlideRoot active={active}>
      <ClippingStage playing={active} restartKey={epoch} />
    </SlideRoot>
  );
}

/* ------------------------------------------------------------------ */
/* 2. AI captioning                                                   */
/* ------------------------------------------------------------------ */

type CaptionTile = { name: string; sample: ReactNode; selected?: boolean };

const captionTiles: CaptionTile[] = [
  {
    name: "Karaoke",
    sample: (
      <span className="text-[13px] font-extrabold tracking-wide text-white">
        <span className="text-[#42e86b]">TO</span> GET STARTED
      </span>
    ),
  },
  {
    name: "Pop",
    sample: (
      <span className="text-[13px] font-extrabold tracking-wide text-white italic">
        CHOOSE A <span className="text-[#42e86b]">STYLE</span>
      </span>
    ),
  },
  {
    name: "Clean",
    selected: true,
    sample: (
      <span className="rounded bg-white/90 px-2 py-0.5 text-[12px] font-bold text-[#0b0b0c]">
        to get <span className="text-[#8d8d92]">started</span>
      </span>
    ),
  },
  {
    name: "Neon",
    sample: (
      <span className="text-[13px] font-extrabold tracking-wide text-[#ff4fd8] [text-shadow:0_0_8px_#ff4fd888]">
        GET STARTED
      </span>
    ),
  },
  {
    name: "Fade",
    sample: (
      <span className="text-[13px] font-extrabold tracking-wide text-white/90">
        TO <span className="text-white/35">GET STARTED</span>
      </span>
    ),
  },
  {
    name: "Bold",
    sample: (
      <span className="text-[13px] font-black tracking-wide text-white [text-shadow:0_2px_0_#000]">
        CHOOSE A STYLE
      </span>
    ),
  },
];

const styleToTile: Record<StyleId, string> = {
  clean: "Clean",
  karaoke: "Karaoke",
  bold: "Bold",
  pop: "Pop",
  neon: "Neon",
  minimal: "Fade",
};

export function CaptioningSlide({ active, near = active, epoch }: SlideProps) {
  const [auto, setAuto] = useState<StyleId>("clean");
  const selectedTile = styleToTile[auto];

  return (
    <SlideRoot active={active} backdrop="lifestyle">
      <span className="absolute top-3 right-4 z-10 rounded-md bg-black/55 px-2 py-1 text-[13px] leading-none font-medium text-white/75">Demo preview: no audio is processed</span>
      <div className="absolute overflow-hidden rounded-xl" style={at(60, 150, 520, 292)}>
        <CaptionVideo playing={near} restartKey={epoch} highlight="#ffe14d" onAutoStyle={setAuto} />
      </div>

      <div
        className="overflow-hidden border-l border-white/10 bg-black/40 backdrop-blur-md"
        style={at(652, 0, 348, 600)}
      >
        <div className="flex gap-5 border-b border-white/10 px-6 pt-5 pb-3 text-[14px] font-medium">
          <span className="text-white">Presets</span>
          <span className="text-white/45">Font</span>
          <span className="text-white/45">Effects</span>
        </div>
        <div className="flex flex-col gap-3.5 p-5">
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex h-[58px] w-full items-center justify-center rounded-lg bg-white/[0.07] text-white/50">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="m6.5 6.5 11 11" />
              </svg>
            </div>
            <span className="text-[12px] text-white/50">No captions</span>
          </div>
          {captionTiles.map((tile) => (
            <div key={tile.name} className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-[58px] w-full items-center justify-center rounded-lg bg-white/[0.07] ring-2 transition-shadow duration-200 ${
                  tile.name === selectedTile ? "ring-white" : "ring-transparent"
                }`}
              >
                {tile.sample}
              </div>
              <span className="text-[12px] text-white/50">{tile.name}</span>
            </div>
          ))}
        </div>
      </div>
    </SlideRoot>
  );
}

/* ------------------------------------------------------------------ */
/* 3. AI reframe                                                        */
/* ------------------------------------------------------------------ */


export function ReframeSlide({ active }: SlideProps) {
  return (
    <SlideRoot active={active} backdrop="hills">
      <ReframeStage src="/homepage/videos/reframe-card.mp4" poster="/homepage/posters/reframe-card.jpg" />
    </SlideRoot>
  );
}

/* ------------------------------------------------------------------ */
/* 4. AI B-roll                                                         */
/* ------------------------------------------------------------------ */

function Filmstrip({
  scene,
  left,
  top,
  width,
  height,
  tiles,
}: {
  scene: FootageScene;
  left: number;
  top: number;
  width: number;
  height: number;
  tiles: number;
}) {
  return (
    <div
      className="flex gap-[3px] overflow-hidden rounded-lg bg-black/55 p-1.5 ring-1 ring-white/10"
      style={at(left, top, width, height)}
    >
      {Array.from({ length: tiles }, (_, i) => (
        <div key={i} className="min-w-0 flex-1 overflow-hidden rounded-[4px]">
          <SceneArt scene={scene} still align={i % 3 === 0 ? "xMinYMid" : i % 3 === 1 ? "xMidYMid" : "xMaxYMid"} />
        </div>
      ))}
    </div>
  );
}

export function BrollSlide({ active }: SlideProps) {
  return (
    <SlideRoot active={active} backdrop="portal">
      <div className={pop} style={at(386, 22, 228, 405)}>
        <Frame scene="portal" align="xMidYMid" className="size-full rounded-xl">
          <span className="absolute inset-x-0 bottom-[12%] text-center text-[24px] font-black tracking-tight text-white [text-shadow:0_2px_0_#000]">
            SO IF I <span className="text-[#42e86b]">START</span>
          </span>
        </Frame>
      </div>

      <div
        className={`${pop} rounded-xl bg-black/45 p-5 ring-1 ring-white/10 backdrop-blur-md`}
        style={{ ...at(650, 40, 300, 150), ...delay(120) }}
      >
        <span className="text-[15px] font-medium text-white/70">B-Roll</span>
        <div className="mt-3 h-11 rounded-lg bg-white/10" />
        <span className="mt-4 flex h-10 items-center justify-center rounded-lg bg-white/15 text-[15px] font-medium text-white">
          Generate AI B-Roll
        </span>
      </div>

      {[
        { left: 90, scene: "island" as SceneName },
        { left: 440, scene: "studioDuo" as SceneName },
        { left: 720, scene: "sofaTrio" as SceneName },
      ].map((chip, i) => (
        <div
          key={chip.left}
          className={`${pop} flex items-center gap-2 rounded-lg bg-black/55 p-1.5 pr-3 ring-1 ring-white/10`}
          style={{ ...at(chip.left, 446, 150, 46), ...delay(220 + i * 90) }}
        >
          <div className="h-full w-[52px] overflow-hidden rounded-[5px]">
            <SceneArt scene={chip.scene} />
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-white/85">
            <CheckIcon className="text-[#42e86b]" />
            AI B-roll
          </span>
        </div>
      ))}

      <div className={pop} style={delay(420)}>
        <Filmstrip scene="vlogger" left={80} top={500} width={840} height={64} tiles={14} />
      </div>
      <span
        className="animate-playhead absolute top-[438px] h-[134px] w-0.5 rounded-full bg-white"
        style={{ left: 470, "--travel": "120px" } as CSSProperties}
      />
    </SlideRoot>
  );
}

/* ------------------------------------------------------------------ */
/* 5. AI audio enhance                                                  */
/* ------------------------------------------------------------------ */

type Word = { text: string; filler?: boolean };

const transcript: Word[] = [
  { text: "Editing" },
  { text: "a" },
  { text: "podcast" },
  { text: "is" },
  { text: "ummm", filler: true },
  { text: "actually" },
  { text: "so" },
  { text: "much" },
  { text: "work." },
  { text: "You" },
  { text: "record" },
  { text: "for" },
  { text: "an" },
  { text: "hour" },
  { text: "and" },
  { text: "uh", filler: true },
  { text: "you" },
  { text: "still" },
  { text: "have" },
  { text: "to" },
  { text: "find" },
  { text: "the" },
  { text: "good" },
  { text: "parts." },
  { text: "It's" },
  { text: "like", filler: true },
  { text: "really" },
  { text: "time-consuming" },
];

const waveHeights = noise(118, 0.83, 14, 84);

export function AudioSlide({ active }: SlideProps) {
  return (
    <SlideRoot active={active} backdrop="speaker">
      <span className="absolute top-3 right-4 z-10 rounded-md bg-black/55 px-2 py-1 text-[13px] leading-none font-medium text-white/75">Demo preview: no audio is processed</span>
      <p
        className={`${pop} text-[23px] leading-[1.55] text-white/90`}
        style={at(60, 120, 380)}
      >
        {transcript.map((word, i) => (
          <span
            key={`${word.text}-${i}`}
            className={word.filler ? "text-white/30 line-through decoration-white/40" : ""}
          >
            {word.text}{" "}
          </span>
        ))}
      </p>

      <div className={pop} style={{ ...at(504, 70, 436, 245), ...delay(120) }}>
        <Frame scene="speaker" className="size-full rounded-xl">
          <span className="absolute inset-x-0 bottom-[10%] text-center text-[24px] font-black tracking-tight text-white [text-shadow:0_2px_0_#000]">
            ACTUALLY SO <span className="text-[#42e86b]">MUCH</span> WORK
          </span>
        </Frame>
      </div>

      <div className={pop} style={delay(240)}>
        <Filmstrip scene="speaker" left={60} top={352} width={880} height={70} tiles={16} />
      </div>

      <div
        className={`${pop} flex items-center gap-[3px] rounded-lg bg-black/55 px-4 ring-1 ring-white/10`}
        style={{ ...at(60, 440, 880, 70), ...delay(340) }}
      >
        {waveHeights.map((h, i) => (
          <span
            key={i}
            className={`w-[4px] shrink-0 rounded-full ${i < 59 ? "bg-white" : "bg-white/35"}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <span
        className="animate-playhead absolute top-[346px] h-[170px] w-0.5 rounded-full bg-white"
        style={{ left: 470, "--travel": "90px" } as CSSProperties}
      />
    </SlideRoot>
  );
}

/* ------------------------------------------------------------------ */
/* 6. AI voice-over                                                     */
/* ------------------------------------------------------------------ */

const voiceBars = noise(26, 0.61, 25, 100);

export function VoiceoverSlide({ active }: SlideProps) {
  return (
    <SlideRoot active={active} backdrop="presenter">
      <div
        className={`${pop} flex flex-col rounded-xl bg-black/45 p-6 ring-1 ring-white/10 backdrop-blur-md`}
        style={at(56, 30, 340, 540)}
      >
        <span className="text-[15px] font-medium text-white">Auto-generate a hook</span>

        <span className="mt-5 text-[12px] text-white/55">Hook script</span>
        <div className="mt-2 h-[120px] rounded-lg bg-white/[0.08] p-3 text-[13px] text-white/35 ring-1 ring-white/10">
          Type your script here
        </div>

        <span className="mt-5 text-[12px] text-white/55">Voice</span>
        <div className="mt-2 flex h-10 items-center justify-between rounded-lg bg-white/[0.08] px-3 text-[14px] text-white/85 ring-1 ring-white/10">
          Jordan
          <SelectorIcon className="text-white/50" />
        </div>

        <span className="mt-5 text-[12px] text-white/55">Speed</span>
        <div className="mt-4 h-1 rounded-full bg-white/20">
          <div className="relative h-1 w-1/2 rounded-full bg-white">
            <span className="absolute top-1/2 right-0 size-3.5 -translate-y-1/2 rounded-full bg-white" />
          </div>
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-white/40">
          <span>-50%</span>
          <span>Normal</span>
          <span>50%</span>
        </div>

        <span className="mt-auto flex h-11 items-center justify-center rounded-lg bg-white text-[14px] font-semibold text-black">
          Generate hook
        </span>
      </div>

      <div className={pop} style={{ ...at(470, 30, 306, 540), ...delay(120) }}>
        <Frame scene="lifestyle" align="xMidYMid" className="size-full rounded-xl" />
      </div>

      <div
        className={`${pop} flex items-center gap-5 rounded-full bg-black/60 px-8 ring-1 ring-white/15 backdrop-blur-md`}
        style={{ ...at(410, 352, 500, 84), ...delay(260) }}
      >
        <span className="text-[26px] font-medium text-white">
          Text to speech
          <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-1 animate-pulse-ring bg-white" />
        </span>
        <div className="flex h-12 flex-1 items-center gap-[3px] overflow-hidden">
          {voiceBars.map((h, i) => (
            <span
              key={i}
              className="w-[4px] shrink-0 origin-center animate-wave rounded-full bg-white/80"
              style={{ height: `${h}%`, animationDelay: `${(i % 9) * 130}ms` }}
            />
          ))}
        </div>
      </div>
    </SlideRoot>
  );
}
