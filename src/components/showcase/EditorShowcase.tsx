"use client";

import { useRef, type ReactNode } from "react";
import { SceneArt } from "@/components/visuals/SceneArt";
import {
  easeInOutCubic,
  easeOutBack,
  envelope,
  seg,
  track,
  usePlayer,
  type Keyframe,
} from "@/lib/choreo";
import { useInView } from "@/lib/useInView";

/**
 * Loop length in seconds. The reference loop length was not determined (no
 * identical frame came back within 73 seconds), so this is my own pacing of
 * the four beats that I saw repeat: text editing, B-roll drop, logo overlay,
 * and crop.
 */
const EDITOR_LOOP = 40;

const PREVIEW = { x: 585, y: 55, w: 225, h: 400 };
const MODAL = { x: 284, y: 126, w: 616, h: 446 };
const PLAYHEAD_X = 153;
const FILM = { x: 100, y: 622, w: 1082, h: 52 };

const rail = ["AI enhance", "Caption", "Text", "Upload", "Transitions", "AI hook", "B-roll", "Music"];

/** The arrow cursor with a name tag, like a teammate working in the editor. */
function Cursor({ color, name, k }: { color: string; name: string; k: string }) {
  return (
    <div data-k={k} className="pointer-events-none absolute top-0 left-0 z-40" style={{ opacity: 0 }} aria-hidden="true">
      <svg width="22" height="26" viewBox="0 0 24 28" className="drop-shadow-[0_2px_3px_rgb(0_0_0/0.45)]">
        <path d="M3 2l17 11-7.5 1.6L9 22z" fill={color} stroke="#000" strokeOpacity="0.5" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      <span
        className="absolute top-5 left-4 rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
        style={{ background: "rgb(30 28 20 / 0.82)", boxShadow: `inset 0 0 0 1px ${color}` }}
      >
        {name}
      </span>
    </div>
  );
}

function Panel({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={style}>
      {children}
    </div>
  );
}

/**
 * The AI editor showcase on a 1200x743 canvas. It plays by itself, like the
 * reference (which is a pre-recorded canvas with no controls): teammates edit
 * the transcript, drop B-roll on the timeline, place a logo and crop the video.
 * The whole scene loops every 40 seconds and restarts when it scrolls into view.
 */
export function EditorShowcase() {
  const [rootRef, inView] = useInView<HTMLDivElement>(0.25);
  const cache = useRef<Record<string, HTMLElement | null>>({});

  usePlayer({
    playing: inView,
    duration: EDITOR_LOOP,
    staticTime: 21.5,
    frame: (t) => {
      const el = (k: string) => {
        const hit = cache.current[k];
        if (hit && hit.isConnected) return hit;
        const found = rootRef.current?.querySelector<HTMLElement>(`[data-k="${k}"]`) ?? null;
        cache.current[k] = found;
        return found;
      };
      const set = (k: string, o: number, tf?: string) => {
        const e = el(k);
        if (!e) return;
        e.style.opacity = String(o);
        if (tf !== undefined) e.style.transform = tf;
      };

      /* Anchors measured from the real text, in canvas pixels. */
      const text = el("text");
      const sel = el("selPhrase");
      const word = el("typo");
      const tx = text?.offsetLeft ?? 27;
      const ty = text?.offsetTop ?? 54;
      const selL = tx + (sel?.offsetLeft ?? 0);
      const selT = ty + (sel?.offsetTop ?? 0);
      const selW = sel?.offsetWidth ?? 120;
      const wordL = tx + (word?.offsetLeft ?? 0);
      const wordT = ty + (word?.offsetTop ?? 0);
      const wordW = word?.offsetWidth ?? 60;

      /* Layout anchors for the popup and the logo. */
      const popL = wordL - 6;
      const popT = wordT + 28;
      const logoL = PREVIEW.x + 14;
      const logoT = PREVIEW.y + 16;
      const logoW = track(t, [[23.4, 88], [25.4, 140]], easeInOutCubic);
      const logoH = (logoW * 52) / 88;

      /* ------------------------------ Beat 1 ------------------------------ */
      const selGrow = easeInOutCubic(seg(t, 1.6, 2.8));
      const selShow = envelope(t, 1.6, 4.9, 0.1, 0.25);
      const sE = el("sel");
      if (sE) {
        sE.style.left = `${selL - 2}px`;
        sE.style.top = `${selT - 1}px`;
        sE.style.width = `${(selW + 4) * selGrow}px`;
        sE.style.opacity = String(selShow);
      }
      const bar = el("bar");
      if (bar) {
        bar.style.left = `${selL - 4}px`;
        bar.style.top = `${selT - 42}px`;
      }
      set("bar", envelope(t, 2.8, 4.7, 0.2, 0.2), `translateY(${(1 - easeInOutCubic(seg(t, 2.8, 3.0))) * 6}px)`);

      const pop = el("pop");
      if (pop) {
        pop.style.left = `${popL}px`;
        pop.style.top = `${popT}px`;
      }
      set("pop", envelope(t, 6.0, 8.3, 0.2, 0.2), `translateY(${(1 - easeInOutCubic(seg(t, 6.0, 6.2))) * 6}px)`);
      const typo = el("typo");
      if (typo) {
        const fixed = t >= 8.2 && t < 38.9;
        typo.style.textDecoration = fixed ? "none" : "underline wavy #ff6b6b";
        typo.style.textUnderlineOffset = "3px";
        typo.textContent = fixed ? "LinkedIn" : "Linkedn";
      }
      const correct = el("correct");
      if (correct) correct.style.backgroundColor = t >= 8.0 && t < 8.25 ? "rgb(255 255 255 / 0.18)" : "transparent";

      /* ------------------------------ Beat 2 ------------------------------ */
      const chipX = track(t, [[9.5, 112], [10.0, 112], [11.6, 330], [20, 330]], easeInOutCubic);
      const chipO = envelope(t, 9.4, 17.6, 0.2, 0.4);
      const dropped = t >= 11.7;
      const chip = el("chip");
      if (chip) {
        chip.style.left = `${chipX}px`;
        chip.style.top = `${t < 11.7 ? 580 : 588}px`;
        chip.style.opacity = String(chipO);
        chip.style.boxShadow = dropped ? "none" : "0 8px 20px rgb(0 0 0 / 0.45)";
        chip.style.borderStyle = dropped ? "solid" : "dashed";
      }
      const phX = track(t, [[0, PLAYHEAD_X], [11.8, PLAYHEAD_X], [12.4, 340], [16.0, 340], [16.8, PLAYHEAD_X]], easeInOutCubic);
      const ph = el("playhead");
      if (ph) ph.style.transform = `translateX(${phX}px)`;
      const broll = envelope(t, 12.3, 16.8, 0.4, 0.4);

      /* ------------------------------ Beat 3 ------------------------------ */
      const logoIn = easeOutBack(seg(t, 22.0, 22.3));
      const logoO = t >= 22.0 && t < 28.8 ? 1 - seg(t, 28.0, 28.8) : 0;
      const logo = el("logo");
      if (logo) {
        logo.style.left = `${logoL}px`;
        logo.style.top = `${logoT}px`;
        logo.style.width = `${logoW}px`;
        logo.style.height = `${logoH}px`;
        logo.style.opacity = String(logoO);
        logo.style.transform = `scale(${0.88 + 0.12 * logoIn})`;
      }
      const handles = el("handles");
      if (handles) {
        handles.style.left = `${logoL - 3}px`;
        handles.style.top = `${logoT - 3}px`;
        handles.style.width = `${logoW + 6}px`;
        handles.style.height = `${logoH + 6}px`;
        handles.style.opacity = String(envelope(t, 22.3, 26.3, 0.15, 0.25) * logoO);
      }
      // The logo travels from the panel to the preview as a ghost while dragged.
      const ghostX = track(t, [[20.1, 1000], [22.0, logoL]], easeInOutCubic);
      const ghostY = track(t, [[20.1, 96], [22.0, logoT]], easeInOutCubic);
      const ghost = el("ghost");
      if (ghost) {
        ghost.style.left = `${ghostX}px`;
        ghost.style.top = `${ghostY}px`;
        ghost.style.opacity = String(t >= 20.1 && t < 22.0 ? 0.85 : 0);
      }

      /* ------------------------------ Beat 4 ------------------------------ */
      const modal = envelope(t, 30.2, 36.4, 0.3, 0.3);
      set("dim", modal * 0.55);
      set("modal", modal, `scale(${0.97 + 0.03 * easeInOutCubic(seg(t, 30.2, 30.5))})`);
      const chips = ["Custom", "Original", "9:16", "1:1", "16:9", "4:3", "9:8"];
      chips.forEach((c, i) => {
        const e = el(`chip-${i}`);
        if (e) {
          const active = t >= 31.7 ? c === "9:16" : c === "Custom";
          e.style.backgroundColor = active ? "rgb(255 255 255 / 0.16)" : "transparent";
          e.style.color = active ? "#fff" : "rgb(255 255 255 / 0.65)";
        }
      });
      const cropL = track(t, [[31.9, 760], [32.0, 760], [34.5, 604]], easeInOutCubic);
      const cropT = track(t, [[32.0, 250], [34.5, 200]], easeInOutCubic);
      const cropW = track(t, [[32.0, 110], [34.5, 272]], easeInOutCubic);
      const cropH = track(t, [[32.0, 80], [34.5, 292]], easeInOutCubic);
      const crop = el("crop");
      if (crop) {
        crop.style.left = `${cropL}px`;
        crop.style.top = `${cropT}px`;
        crop.style.width = `${cropW}px`;
        crop.style.height = `${cropH}px`;
        crop.style.opacity = String(envelope(t, 31.9, 36.2, 0.2, 0.2));
      }
      const apply = el("apply");
      if (apply) apply.style.backgroundColor = t >= 35.9 && t < 36.15 ? "#d4d4d4" : "#fff";

      /* --------------------------- Preview layers -------------------------- */
      const split = envelope(t, 36.4, 39.4, 0.5, 0.9);
      set("speaker", 1);
      set("broll", broll);
      set("split", split);
      set("caption", (1 - broll) * (1 - split));

      /* ------------------------------- Cursors ----------------------------- */
      const tomasKeys = (xs: Keyframe[], ys: Keyframe[]) => [track(t, xs), track(t, ys)] as const;
      const [tX, tY] = tomasKeys(
        [
          [0, 800], [0.5, 800], [1.6, selL], [1.8, selL], [2.8, selL + selW], [4.6, selL + selW],
          [6.0, wordL + wordW / 2], [7.2, wordL + wordW / 2], [7.9, popL + 44], [8.4, popL + 44], [9.0, 760],
          [18.9, 760], [19.0, 1120], [20.0, 1032], [20.1, 1032], [22.0, logoL + 40], [22.6, logoL + 40],
          [23.3, logoL + 88], [23.4, logoL + 88], [25.4, logoL + 140], [26.0, 960], [28.0, 960], [28.8, 1020],
          [29.0, 1020], [30.0, 697], [30.8, 697], [31.6, 546], [34.5, 880], [34.8, 880], [35.8, 843],
          [36.5, 843], [37.4, 940], [40, 940],
        ],
        [
          [0, 260], [0.5, 260], [1.6, selT + 10], [1.8, selT + 10], [2.8, selT + 10], [4.6, selT + 10],
          [6.0, wordT + 10], [7.2, wordT + 10], [7.9, popT + 14], [8.4, popT + 14], [9.0, 330],
          [18.9, 330], [19.0, 90], [20.0, 112], [20.1, 112], [22.0, logoT + 24], [22.6, logoT + 24],
          [23.3, logoT + 52], [23.4, logoT + 52], [25.4, logoT + 84], [26.0, 300], [28.0, 300], [28.8, 430],
          [29.0, 430], [30.0, 255], [30.8, 255], [31.6, 168], [34.5, 335], [34.8, 335], [35.8, 543],
          [36.5, 543], [37.4, 600], [40, 600],
        ],
      );
      const press = (a: number) => 1 - 0.14 * (seg(t, a, a + 0.08) - seg(t, a + 0.08, a + 0.22));
      const tomasO =
        envelope(t, 0.2, 9.0, 0.3, 0.4) +
        envelope(t, 19.0, 28.8, 0.3, 0.6) +
        envelope(t, 29.0, 37.6, 0.3, 0.5);
      set(
        "tomas",
        Math.min(1, tomasO),
        `translate(${tX}px, ${tY}px) scale(${press(8.0) * press(20.1) * press(31.7) * press(35.9)})`,
      );

      const jX = track(t, [[0, 160], [9.0, 160], [9.4, 124], [10.0, 124], [11.6, 342], [11.9, 342], [12.4, 700], [17.0, 700], [17.5, 760], [40, 760]]);
      const jY = track(t, [[0, 740], [9.0, 740], [9.4, 598], [10.0, 598], [11.6, 604], [11.9, 604], [12.4, 560], [17.0, 560], [17.5, 520], [40, 520]]);
      set("james", Math.min(1, envelope(t, 9.0, 17.6, 0.3, 0.5)), `translate(${jX}px, ${jY}px) scale(${press(10.0)})`);
    },
  });

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(70% 38% at 50% 100%, rgb(112 66 52 / 0.55), transparent 70%), linear-gradient(180deg,#141414 0%,#181514 55%,#2a1f1c 100%)",
      }}
    >
      {/* Top bar */}
      <Panel className="flex h-[26px] items-center rounded-md bg-white/[0.07] px-3 text-[12.5px] text-white/80" style={{ left: 22, top: 16 }}>
        + Add a section
      </Panel>
      <Panel className="flex gap-10 text-[13px] text-white/85" style={{ left: 432, top: 18 }}>
        <span>9:16</span>
        <span>Layout: Fill</span>
        <span>Track: ON</span>
      </Panel>

      {/* Transcript */}
      <div data-k="text" className="absolute w-[420px] text-[15px] leading-[22px] text-white/90" style={{ left: 27, top: 54 }}>
        <p>
          How would you <span data-k="selPhrase" className="text-[#b6f26b]">plan the launch</span> of a new product?
        </p>
        <p className="mt-[26px]">
          The first thing I&apos;m doing is figuring out what kind of <span className="text-[#b6f26b]">creator</span> I need to be. Am I going to be on YouTube or{" "}
          <span data-k="typo" style={{ textDecoration: "underline wavy #ff6b6b", textUnderlineOffset: 3 }}>Linkedn</span>? What&apos;s my{" "}
          <span className="text-[#b6f26b]">product</span>, what&apos;s my <span className="text-[#b6f26b]">market</span>? Then I start creating, and I make videos on the{" "}
          <span className="text-[#b6f26b]">daily</span> because I&apos;m time rich and I have the time to make something every single day.
        </p>
      </div>
      <div data-k="sel" className="absolute rounded-[3px] bg-[#6d8f3a]/45" style={{ height: 24, width: 0, opacity: 0 }} aria-hidden="true" />
      <div
        data-k="bar"
        className="absolute z-20 flex h-[30px] items-center gap-3 rounded-md bg-[#2c2c2c] px-3 text-[12px] text-white/85 ring-1 ring-white/10"
        style={{ opacity: 0 }}
        aria-hidden="true"
      >
        <span>Add</span>
        <span>Edit</span>
        <span>Timing</span>
        <span>Highlight v</span>
        <span className="h-4 w-px bg-white/15" />
        <span>Del</span>
      </div>
      <div
        data-k="pop"
        className="absolute z-20 flex h-[30px] items-center gap-1 rounded-md bg-[#2c2c2c] px-1.5 text-[12px] text-white/85 ring-1 ring-white/10"
        style={{ opacity: 0 }}
        aria-hidden="true"
      >
        <span data-k="correct" className="rounded px-2 py-1">Correct</span>
        <span className="rounded px-2 py-1">Correct everywhere (18)</span>
        <span className="px-2 py-1 text-white/50">Cancel</span>
      </div>

      {/* Preview */}
      <div className="absolute overflow-hidden rounded-xl bg-black" style={{ left: PREVIEW.x, top: PREVIEW.y, width: PREVIEW.w, height: PREVIEW.h }}>
        <div data-k="speaker" className="absolute inset-0">
          <SceneArt scene="presenter" />
        </div>
        <div data-k="broll" className="absolute inset-0" style={{ opacity: 0 }}>
          <SceneArt scene="sofaTrio" />
          <div className="absolute inset-x-5 top-8 rounded-md bg-[#2b3a8a] px-3 py-5 text-center text-[17px] leading-tight font-black tracking-tight text-white">
            WELCOME TO
            <br />
            THE LAUNCH
          </div>
        </div>
        <div data-k="split" className="absolute inset-0 grid grid-rows-2" style={{ opacity: 0 }}>
          <div className="overflow-hidden">
            <SceneArt scene="studioDuo" align="xMinYMid" />
          </div>
          <div className="overflow-hidden border-t border-black/70">
            <SceneArt scene="studioDuo" align="xMaxYMid" />
          </div>
        </div>
        <div data-k="caption" className="absolute inset-x-3 bottom-[18%] text-center text-[19px] leading-[1.1] font-black text-white uppercase [text-shadow:0_2px_0_#000]">
          Plan the <span className="text-[#42e86b]">launch</span>
        </div>
      </div>

      {/* Logo overlay and its handles */}
      <div
        data-k="logo"
        className="absolute z-10 flex items-center justify-center rounded-sm bg-[#f6c945] text-center text-[11px] leading-[1.05] font-black text-black"
        style={{ opacity: 0, width: 88, height: 52 }}
        aria-hidden="true"
      >
        FORGE
        <br />
        LABS
      </div>
      <div data-k="handles" className="absolute z-10 border border-white" style={{ opacity: 0 }} aria-hidden="true">
        {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((p) => (
          <span key={p} className={`absolute size-[7px] bg-white ${p}`} />
        ))}
      </div>
      <div
        data-k="ghost"
        className="pointer-events-none absolute z-30 flex h-[52px] w-[88px] items-center justify-center rounded-sm bg-[#f6c945] text-center text-[11px] leading-[1.05] font-black text-black"
        style={{ opacity: 0 }}
        aria-hidden="true"
      >
        FORGE
        <br />
        LABS
      </div>

      {/* Right panel and rail */}
      <Panel className="rounded-xl bg-[#2a2a2a] p-4 ring-1 ring-white/10" style={{ left: 969, top: 40, width: 136, height: 222 }}>
        <span className="text-[13px] text-white/85">Upload</span>
        <div className="mt-3 flex h-[56px] items-center justify-center rounded-md bg-[#f6c945] text-center text-[11px] leading-[1.05] font-black text-black">
          FORGE
          <br />
          LABS
        </div>
        <span className="mt-1.5 block text-[11px] text-white/55">Logo.png</span>
        <div className="mt-3 h-[56px] overflow-hidden rounded-md">
          <SceneArt scene="vlogger" />
        </div>
        <span className="mt-1.5 block text-[11px] text-white/55">Intro video.mp4</span>
      </Panel>
      {rail.map((label, i) => (
        <div
          key={label}
          className={`absolute flex w-[62px] flex-col items-center justify-center gap-1 rounded-lg text-[10px] text-white/70 ${label === "Upload" ? "bg-white/10 text-white" : ""}`}
          style={{ left: 1111, top: 28 + i * 62, height: 56 }}
        >
          <span className="size-[18px] rounded-[5px] border-[1.5px] border-current opacity-80" />
          {label}
        </div>
      ))}

      {/* Playback bar */}
      <Panel className="flex items-center gap-4 text-[12.5px] text-white/75" style={{ left: 38, top: 492 }}>
        <span>Hide timeline</span>
        <span className="text-white/45">Undo Redo</span>
      </Panel>
      <Panel className="flex items-center gap-4 text-[13px] text-white/85" style={{ left: 477, top: 490 }}>
        <span className="h-3 w-[3px] bg-current" />
        <span className="border-y-[6px] border-l-[10px] border-y-transparent border-l-current" />
        <span className="h-3 w-[3px] bg-current" />
        <span className="ml-1 text-white/60 tabular-nums">
          00:02:00 <span className="text-white/35">/ 00:58:03</span>
        </span>
      </Panel>
      <Panel className="flex items-center gap-3 text-white/70" style={{ left: 1000, top: 490 }}>
        <span className="text-[11px]">-</span>
        <span className="relative h-[3px] w-[84px] rounded-full bg-white/30">
          <span className="absolute -top-[5px] left-[56px] size-[13px] rounded-full bg-white" />
        </span>
        <span className="text-[13px]">+</span>
      </Panel>

      {/* Timeline */}
      <div className="absolute text-[11px] text-white/45" style={{ left: 18, top: 538, width: 1164 }} aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} className="absolute" style={{ left: i * 97 - (i > 0 ? 4 : 0) }}>
            {i * 5}
          </span>
        ))}
      </div>
      <div className="absolute overflow-hidden rounded-md bg-[#1f1a19]" style={{ left: 18, top: FILM.y, width: 66, height: FILM.h }}>
        <SceneArt scene="vlogger" still />
        <span className="absolute inset-x-1 bottom-1 text-[8px] leading-none font-semibold text-white">Intro</span>
      </div>
      <div className="absolute flex overflow-hidden rounded-md" style={{ left: FILM.x, top: FILM.y, width: FILM.w, height: FILM.h }}>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="min-w-0 flex-1 overflow-hidden border-r border-black/50">
            <SceneArt scene={i % 5 === 3 ? "studioDuo" : "presenter"} still align={i % 5 === 3 ? "xMaxYMid" : "xMidYMid"} />
          </div>
        ))}
      </div>
      {[["Fill", 100], ["Fill", 280], ["Fill", 470], ["Split", 640], ["Fill", 1100]].map(([label, left]) => (
        <span key={`${label}-${left}`} className="absolute text-[10px] text-white/55" style={{ left: left as number, top: 606 }}>
          {label}
        </span>
      ))}
      <div className="absolute flex items-center gap-[2px] px-1" style={{ left: FILM.x, top: 686, width: FILM.w, height: 26 }} aria-hidden="true">
        {Array.from({ length: 150 }, (_, i) => (
          <span key={i} className="w-[3px] shrink-0 rounded-full bg-white/25" style={{ height: `${30 + ((i * 37) % 60)}%` }} />
        ))}
      </div>

      {/* B-roll chip dragged onto the timeline */}
      <div
        data-k="chip"
        className="absolute z-10 flex h-[34px] w-[118px] items-center gap-2 rounded-md border border-white/80 bg-[#2b2623] px-1.5 text-[10px] text-white"
        style={{ opacity: 0, left: 112, top: 580 }}
        aria-hidden="true"
      >
        <span className="h-6 w-9 overflow-hidden rounded-sm">
          <SceneArt scene="sofaTrio" />
        </span>
        AI B-roll
      </div>

      {/* Playhead */}
      <div data-k="playhead" className="pointer-events-none absolute top-0 left-0 z-10" style={{ transform: `translateX(${PLAYHEAD_X}px)` }} aria-hidden="true">
        <span className="absolute -ml-[6px] size-[12px] rounded-full border-2 border-white bg-[#1b1716]" style={{ top: 530 }} />
        <span className="absolute -ml-px w-[2px] bg-white" style={{ top: 540, height: 190 }} />
      </div>

      {/* Crop dialog */}
      <div data-k="dim" className="absolute inset-0 z-30 bg-black" style={{ opacity: 0 }} aria-hidden="true" />
      <div
        data-k="modal"
        className="absolute z-30 rounded-2xl bg-[#2b2b2b] shadow-[0_20px_60px_rgb(0_0_0/0.5)] ring-1 ring-white/10"
        style={{ left: MODAL.x, top: MODAL.y, width: MODAL.w, height: MODAL.h, opacity: 0 }}
        aria-hidden="true"
      >
        <div className="flex gap-2 px-5 pt-4 text-[13px]">
          {["Custom", "Original", "9:16", "1:1", "16:9", "4:3", "9:8"].map((c, i) => (
            <span key={c} data-k={`chip-${i}`} className="rounded-md px-3 py-1.5 transition-colors duration-150">
              {c}
            </span>
          ))}
        </div>
        <div className="absolute overflow-hidden rounded-lg" style={{ left: 22, top: 62, width: 572, height: 322 }}>
          <SceneArt scene="studioDuo" />
        </div>
        <div className="absolute flex items-center justify-between" style={{ left: 22, right: 22, bottom: 20 }}>
          <span className="rounded-md bg-white/10 px-4 py-2 text-[13px] text-white/80">Close</span>
          <span className="flex gap-2">
            <span className="rounded-md bg-white/10 px-4 py-2 text-[13px] text-white/80">Reset</span>
            <span data-k="apply" className="rounded-md bg-white px-5 py-2 text-[13px] font-semibold text-black transition-colors duration-100">
              Apply
            </span>
          </span>
        </div>
      </div>
      <div data-k="crop" className="absolute z-30 border border-white" style={{ opacity: 0, left: 760, top: 250, width: 110, height: 80 }} aria-hidden="true">
        {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((p) => (
          <span key={p} className={`absolute size-[7px] bg-white ${p}`} />
        ))}
      </div>

      <Cursor color="#e6a935" name="Ana" k="tomas" />
      <Cursor color="#6fcf5a" name="Kai" k="james" />
    </div>
  );
}

