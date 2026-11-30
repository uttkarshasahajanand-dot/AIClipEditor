"use client";

import { useRef } from "react";
import { Person, SceneArt, SceneLayer } from "@/components/visuals/SceneArt";
import { easeInOutCubic, lerp, seg, usePlayer } from "@/lib/choreo";
import { useInView } from "@/lib/useInView";

/**
 * Loop length in seconds. The reference video for this card runs 11.03s, so
 * this loop uses the same length.
 */
export const REFRAME_ANYTHING_LOOP = 11.03;

type Size = { w: number; h: number; label: string };

/** Output frame sizes measured on the reference at each aspect ratio. */
const SIZES: Record<"916" | "11" | "169", Size> = {
  "916": { w: 190, h: 320, label: "9:16" },
  "11": { w: 156, h: 156, label: "1:1" },
  "169": { w: 246, h: 138, label: "16:9" },
};

/**
 * The output frame changes shape on this schedule (seconds). The 9:16 to 1:1
 * change was observed at about 3s. The later timing is an estimate.
 */
const SCHEDULE: { from: number; to: number; a: keyof typeof SIZES; b: keyof typeof SIZES }[] = [
  { from: 0, to: 3.2, a: "916", b: "916" },
  { from: 3.2, to: 3.8, a: "916", b: "11" },
  { from: 3.8, to: 6.9, a: "11", b: "11" },
  { from: 6.9, to: 7.5, a: "11", b: "169" },
  { from: 7.5, to: 10.4, a: "169", b: "169" },
  { from: 10.4, to: REFRAME_ANYTHING_LOOP, a: "169", b: "916" },
];

function sizeAt(t: number): { w: number; h: number; label: string } {
  for (const s of SCHEDULE) {
    if (t >= s.from && t < s.to) {
      const p = easeInOutCubic(seg(t, s.from, s.to));
      const A = SIZES[s.a];
      const B = SIZES[s.b];
      return {
        w: lerp(A.w, B.w, p),
        h: lerp(A.h, B.h, p),
        label: p < 0.5 ? A.label : B.label,
      };
    }
  }
  return { ...SIZES["916"] };
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Where the output frame is centered on the canvas. */
const OUT_CX = 419;
const OUT_CY = 198;

/** Source frame, in canvas pixels. */
const SRC = { x: 48, y: 144, w: 196, h: 108 };
const SCENE_W = 320;
const SCENE_H = 180;

/** The walking subject. Origin of its transforms is at its feet. */
function Subject() {
  return <Person x={160} y={84} s={1.6} shirt="#2f6f8f" hair="#2b1d16" style="short" />;
}

/**
 * The ReframeAnything card: a looping demonstration that behaves like the
 * reference video. A subject walks through a small source frame while a
 * tracking box follows them. The output frame to the right shows what the
 * crop sees, with the subject kept centered, and changes shape from 9:16 to
 * 1:1 to 16:9 as the loop plays. Nothing reacts to the pointer, as on the
 * reference.
 */
export function ReframeAnythingVisual() {
  const [rootRef, inView] = useInView<HTMLDivElement>(0.2);

  const srcSubjectRef = useRef<SVGGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const outRef = useRef<HTMLDivElement>(null);
  const outSvgRef = useRef<SVGSVGElement>(null);
  const outSubjectRef = useRef<SVGGElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const lastLabel = useRef("9:16");
  const track = useRef({ cx: 0, last: 0 });

  usePlayer({
    playing: inView,
    duration: REFRAME_ANYTHING_LOOP,
    staticTime: 1.5,
    frame: (t) => {
      const now = performance.now();
      const tr = track.current;
      const dt = tr.last === 0 ? 1 : Math.min(0.05, (now - tr.last) / 1000);
      tr.last = now;

      // The subject walks right and back once per loop, so the loop is seamless.
      const phase = (2 * Math.PI * t) / REFRAME_ANYTHING_LOOP;
      const xu = 50 * Math.sin(phase);
      const speed = Math.abs(Math.cos(phase));
      const stride = Math.sin(2 * Math.PI * 1.7 * t);
      const bob = Math.abs(stride) * 1.2 * speed;
      const sway = stride * 0.8 * speed;
      const walk = `translate(${xu}px, ${-bob}px) rotate(${sway}deg)`;
      if (srcSubjectRef.current) srcSubjectRef.current.style.transform = walk;
      if (outSubjectRef.current) outSubjectRef.current.style.transform = walk;

      // Output frame size and aspect for this moment of the loop.
      const size = sizeAt(t);
      const crop = (SCENE_H * size.w) / size.h; // crop width, in scene units

      // The crop follows the subject with a small dead zone and easing.
      const limit = Math.max(0, SCENE_W / 2 - crop / 2);
      let target = tr.cx;
      const d = xu - tr.cx;
      if (Math.abs(d) > 3) target = xu - Math.sign(d) * 3;
      tr.cx += (clamp(target, -limit, limit) - tr.cx) * (1 - Math.exp(-dt * 7));

      // Tracking box in the source frame: the crop shape at 72% size.
      const box = boxRef.current;
      if (box) {
        const bw = crop * 0.72;
        const bh = SCENE_H * 0.72;
        const sx = SRC.w / SCENE_W;
        const sy = SRC.h / SCENE_H;
        box.style.width = `${bw * sx}px`;
        box.style.height = `${bh * sy}px`;
        box.style.left = `${(SCENE_W / 2 + tr.cx - bw / 2) * sx}px`;
        box.style.top = `${(112 - bh / 2) * sy}px`;
      }

      // Output frame: resized in place, showing the crop with the subject centered.
      const out = outRef.current;
      if (out) {
        out.style.width = `${size.w}px`;
        out.style.height = `${size.h}px`;
        out.style.left = `${OUT_CX - size.w / 2}px`;
        out.style.top = `${OUT_CY - size.h / 2}px`;
      }
      const svg = outSvgRef.current;
      if (svg) {
        const layerW = (size.w * SCENE_W) / crop;
        svg.style.width = `${layerW}px`;
        svg.style.height = `${size.h}px`;
        svg.style.transform = `translateX(${-layerW / 2 - (tr.cx / crop) * size.w}px)`;
      }
      const label = labelRef.current;
      if (label) {
        label.style.top = `${OUT_CY + size.h / 2 + 12}px`;
        if (size.label !== lastLabel.current) {
          lastLabel.current = size.label;
          label.textContent = size.label;
        }
      }
    },
  });

  return (
    <div ref={rootRef} className="absolute inset-0 cursor-default">
      {/* Warm, blurred backdrop, like a soft frame of the video itself */}
      <div aria-hidden="true" className="absolute -inset-16 opacity-60 blur-[46px]">
        <SceneArt scene="dunes" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      {/* Source frame with the tracking box */}
      <div
        className="absolute overflow-hidden rounded-lg bg-black"
        style={{ left: SRC.x, top: SRC.y, width: SRC.w, height: SRC.h }}
      >
        <svg
          viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          <SceneLayer scene="dunes" />
          <g ref={srcSubjectRef} style={{ transformOrigin: "160px 180px" }}>
            <Subject />
          </g>
        </svg>
        <div
          ref={boxRef}
          aria-hidden="true"
          className="absolute border border-[#7ee0b4]"
          style={{
            width: 42,
            height: 76,
            left: 77,
            top: 14,
            boxShadow: "0 0 0 1px rgb(0 0 0 / 0.25)",
          }}
        >
          {["-top-[2px] -left-[2px]", "-top-[2px] -right-[2px]", "-bottom-[2px] -left-[2px]", "-bottom-[2px] -right-[2px]"].map((pos) => (
            <span key={pos} className={`absolute size-[4px] rounded-full bg-white ${pos}`} />
          ))}
        </div>
      </div>

      {/* Connector dots */}
      <div className="absolute flex items-center gap-[14px]" style={{ left: 262, top: 195 }} aria-hidden="true">
        <span className="size-[6px] rounded-full bg-white/25" />
        <span className="size-[6px] rounded-full bg-white/35" />
        <span className="size-[6px] rounded-full bg-white/50" />
        <span className="size-[8px] rounded-full bg-white" />
      </div>

      {/* Reframed output */}
      <div
        ref={outRef}
        className="absolute overflow-hidden rounded-[10px] bg-black"
        style={{
          left: OUT_CX - SIZES["916"].w / 2,
          top: OUT_CY - SIZES["916"].h / 2,
          width: SIZES["916"].w,
          height: SIZES["916"].h,
        }}
        role="img"
        aria-label="Reframed output that keeps the subject centered"
      >
        <svg
          ref={outSvgRef}
          viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
          preserveAspectRatio="none"
          className="absolute top-0 left-1/2 block"
          style={{ width: 358, height: 320, transform: "translateX(-179px)" }}
          aria-hidden="true"
        >
          <SceneLayer scene="dunes" />
          <g ref={outSubjectRef} style={{ transformOrigin: "160px 180px" }}>
            <Subject />
          </g>
        </svg>
      </div>
      <span
        ref={labelRef}
        className="absolute text-[13px] text-white/70"
        style={{ left: OUT_CX - 30, width: 60, textAlign: "center", top: OUT_CY + SIZES["916"].h / 2 + 12 }}
      >
        9:16
      </span>
    </div>
  );
}
