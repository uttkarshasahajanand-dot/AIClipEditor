"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { Person, SceneArt, SceneLayer } from "@/components/visuals/SceneArt";
import { easeInOutSine, lerp, seg, usePlayer } from "@/lib/choreo";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type Ratio = "9:16" | "4:5" | "1:1" | "16:9";

/** Crop width in scene units. The scene is 320 wide and 180 tall (16:9). */
export const cropWidth: Record<Ratio, number> = {
  "9:16": 101.25,
  "4:5": 144,
  "1:1": 180,
  "16:9": 320,
};

export const RATIOS: { id: Ratio; w: number; h: number }[] = [
  { id: "9:16", w: 9, h: 16 },
  { id: "4:5", w: 4, h: 5 },
  { id: "1:1", w: 1, h: 1 },
  { id: "16:9", w: 16, h: 9 },
];

/**
 * Loop length in seconds. The reference loop length was not measured, so this
 * is a natural-looking walk: right, pause, back left, pause.
 */
export const REFRAME_LOOP = 7.6;

const REACH = 52;
const PATH: [number, number, number, number][] = [
  [0, 3.2, -REACH, REACH],
  [3.2, 3.8, REACH, REACH],
  [3.8, 7.0, REACH, -REACH],
  [7.0, REFRAME_LOOP, -REACH, -REACH],
];

/** Where the speaker stands (scene units from center) at time t. */
function subjectX(t: number): number {
  for (const [a, b, from, to] of PATH) {
    if (t >= a && t < b) return lerp(from, to, easeInOutSine(seg(t, a, b)));
  }
  return -REACH;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type ReframeOptions = {
  playing: boolean;
  restartKey?: unknown;
  ratio: Ratio;
  tracking: boolean;
};

/**
 * Animates the reframing demo through CSS variables on `rootRef`:
 *  --xu  speaker offset, --fx face-box offset (lags slightly, like a detector),
 *  --bob / --sway  walking motion, --cx  crop center, --w  crop width.
 * The crop follows the speaker with a small dead zone and easing; turning
 * tracking off eases it back to the center, and changing the ratio eases its
 * width. Nothing here triggers a React re-render.
 */
export function useReframe(
  rootRef: RefObject<HTMLElement | null>,
  { playing, restartKey, ratio, tracking }: ReframeOptions,
) {
  const reduced = useReducedMotion();
  const ratioRef = useRef(ratio);
  const trackingRef = useRef(tracking);
  const state = useRef({ w: cropWidth[ratio], cx: 0, fx: -REACH, last: 0 });

  useEffect(() => {
    ratioRef.current = ratio;
    trackingRef.current = tracking;
  }, [ratio, tracking]);

  const draw = (t: number, snap: boolean) => {
    const root = rootRef.current;
    if (!root) return;
    const s = state.current;
    const now = performance.now();
    const dt = snap || s.last === 0 ? 1 : Math.min(0.05, (now - s.last) / 1000);
    s.last = now;
    const ease = (rate: number) => (snap ? 1 : 1 - Math.exp(-dt * rate));

    const xu = reduced ? 0 : subjectX(t);
    // Walking cadence: bob and sway scale with how fast the speaker is moving.
    const speed = reduced ? 0 : Math.min(1, Math.abs(subjectX(t + 0.05) - subjectX(t - 0.05)) / 0.1 / 40);
    const stride = Math.sin(2 * Math.PI * 1.9 * t);
    const bob = Math.abs(stride) * 1.3 * speed;
    const sway = stride * 0.9 * speed;

    s.w += (cropWidth[ratioRef.current] - s.w) * ease(12);
    const limit = Math.max(0, 160 - s.w / 2);
    const dead = 3;
    let target = s.cx;
    if (trackingRef.current) {
      const d = xu - s.cx;
      if (Math.abs(d) > dead) target = xu - Math.sign(d) * dead;
      target = clamp(target, -limit, limit);
      s.cx += (target - s.cx) * ease(7);
    } else {
      s.cx += (0 - s.cx) * ease(5);
    }
    s.fx += (xu + Math.sin(t * 11) * 0.35 - s.fx) * ease(16);

    root.style.setProperty("--xu", xu.toFixed(2));
    root.style.setProperty("--fx", s.fx.toFixed(2));
    root.style.setProperty("--bob", bob.toFixed(2));
    root.style.setProperty("--sway", sway.toFixed(2));
    root.style.setProperty("--cx", s.cx.toFixed(2));
    root.style.setProperty("--w", s.w.toFixed(2));
  };

  usePlayer({
    playing,
    duration: REFRAME_LOOP,
    restartKey,
    staticTime: 1.2,
    frame: (t) => draw(t, false),
  });

  // With reduced motion there is no loop, so redraw the still frame on every change.
  useEffect(() => {
    if (reduced) draw(1.2, true);
  });
}

/** Initial values so the first paint (and server render) is already valid. */
export const reframeVars = {
  "--xu": 0,
  "--fx": 0,
  "--bob": 0,
  "--sway": 0,
  "--cx": 0,
  "--w": cropWidth["9:16"],
} as CSSProperties;

const walk: CSSProperties = {
  transformOrigin: "160px 180px",
  transform:
    "translate(calc(var(--xu) * 1px), calc(var(--bob) * -1px)) rotate(calc(var(--sway) * 1deg))",
};

const faceMove: CSSProperties = {
  transform: "translate(calc(var(--fx) * 1px), calc(var(--bob) * -1px))",
};

/** The speaker and, when tracking is on, the speaker and face boxes. */
export function Subject({ tracking }: { tracking: boolean }) {
  const fade = `transition-opacity duration-300 ${tracking ? "opacity-100" : "opacity-0"}`;
  return (
    <>
      <g style={walk}>
        <Person x={160} y={84} s={1.6} shirt="#e2552f" hair="#2b1d16" style="short" />
      </g>
      <g style={faceMove} className={fade}>
        <rect x="112" y="80" width="96" height="100" rx="5" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.4" strokeDasharray="5 4" />
        <rect x="112" y="69" width="44" height="11" rx="2" fill="#fff" fillOpacity="0.92" />
        <text x="116" y="77.5" fontSize="7" fontWeight="700" fill="#111">Speaker 1</text>
        <rect x="136" y="36" width="48" height="54" rx="5" fill="none" stroke="#9be55d" strokeWidth="2" />
        <rect x="136" y="25" width="26" height="11" rx="2" fill="#9be55d" />
        <text x="140" y="33.5" fontSize="7" fontWeight="700" fill="#0b1a06">Face</text>
      </g>
    </>
  );
}

/** The landscape source with the speaker, tracking boxes and the crop window. */
export function SourceFrame({
  ratio,
  tracking,
  className = "",
}: {
  ratio: Ratio;
  tracking: boolean;
  className?: string;
}) {
  return (
    <div className={`@container relative aspect-video overflow-hidden rounded-xl bg-black ${className}`}>
      {/* The background drifts the opposite way, like a camera panning after the speaker. */}
      <div
        className="absolute inset-0"
        style={{ transform: "translateX(calc(var(--xu) * -0.0375%)) scale(1.06)" }}
      >
        <SceneArt scene="hills" />
      </div>
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <Subject tracking={tracking} />
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 border-2 border-[#a78bfa] shadow-[0_0_0_999px_rgb(0_0_0/0.55)]"
        style={{
          width: "calc(var(--w) / 320 * 100%)",
          transform: "translateX(calc(-50% + var(--cx) / 320 * 100cqw))",
        }}
      >
        <span className="absolute -top-px left-1/2 -translate-x-1/2 rounded-b bg-[#a78bfa] px-2 py-0.5 text-[11px] font-bold text-black">
          {ratio}
        </span>
      </div>
    </div>
  );
}

/**
 * The reframed output. The scene slides past while the speaker stays centered.
 * Needs `--h` (the stage height) set on an ancestor.
 */
export function OutputFrame({ ratio, tracking }: { ratio: Ratio; tracking: boolean }) {
  return (
    <div className="flex h-[var(--h)] items-center justify-center">
      <div
        className="@container relative overflow-hidden rounded-xl bg-black"
        style={{
          width: "min(100%, calc(var(--h) * var(--w) / 180))",
          aspectRatio: "calc(var(--w) / 180)",
        }}
        role="img"
        aria-label={`Reframed ${ratio} output with the speaker ${tracking ? "kept in the center" : "free to leave the frame"}`}
      >
        <svg
          viewBox="0 0 320 180"
          preserveAspectRatio="none"
          className="absolute top-0 left-1/2 block"
          style={{
            width: "calc(320 / var(--w) * 100%)",
            aspectRatio: "16 / 9",
            transform: "translateX(calc(-50% - var(--cx) / var(--w) * 100cqw))",
          }}
          aria-hidden="true"
        >
          <SceneLayer scene="hills" />
          <Subject tracking={tracking} />
        </svg>
      </div>
    </div>
  );
}
