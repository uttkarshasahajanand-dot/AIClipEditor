import type { CSSProperties, ReactNode } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";

/**
 * Video frames used by the product mockups. SceneArt plays real stock footage;
 * the drawn scenes below remain only for custom layers (SceneLayer, Person).
 * Originally flat-vector "video frames".
 * Every scene is drawn on a 320x180 (16:9) canvas and rendered with
 * `preserveAspectRatio="slice"`, so the same art crops cleanly into vertical
 * 9:16 frames. `align` picks which part of the scene stays in view.
 */

export type SceneName =
  | "studioDuo"
  | "presenter"
  | "sofaTrio"
  | "island"
  | "vlogger"
  | "portal"
  | "hills"
  | "dunes";

export type SceneAlign = "xMinYMid" | "xMidYMid" | "xMaxYMid";

type PersonProps = {
  x: number;
  y: number;
  s?: number;
  shirt: string;
  skin?: string;
  hair?: string;
  style?: "short" | "long" | "cap" | "bald" | "bun";
  glasses?: boolean;
  beard?: boolean;
};

/** Simple front-facing person. (x, y) is the top of the shoulders. */
export function Person({
  x,
  y,
  s = 1,
  shirt,
  skin = "#d9a681",
  hair = "#2b1d16",
  style = "short",
  glasses = false,
  beard = false,
}: PersonProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-27 60 C-27 20 -14 8 0 8 C14 8 27 20 27 60 Z" fill={shirt} />
      <path d="M-5 0h10v12q-5 5-10 0z" fill={skin} />
      {style === "long" && (
        <path d="M-14 -16 C-15 -36 15 -36 14 -16 L17 14 L8 14 L8 -12 L-8 -12 L-8 14 L-17 14Z" fill={hair} />
      )}
      <ellipse cx="0" cy="-13" rx="12" ry="14" fill={skin} />
      {style === "short" && (
        <path d="M-12.5 -15 C-13 -32 13 -32 12.5 -15 C8 -22 -8 -22 -12.5 -15Z" fill={hair} />
      )}
      {style === "bun" && (
        <>
          <path d="M-12.5 -15 C-13 -32 13 -32 12.5 -15 C8 -22 -8 -22 -12.5 -15Z" fill={hair} />
          <circle cx="0" cy="-31" r="5" fill={hair} />
        </>
      )}
      {style === "long" && (
        <path d="M-12.5 -15 C-12 -30 12 -30 12.5 -15 C6 -21 -6 -21 -12.5 -15Z" fill={hair} />
      )}
      {style === "cap" && (
        <>
          <path d="M-13 -18 C-12 -35 12 -35 13 -18Z" fill={hair} />
          <rect x="-14" y="-19" width="30" height="4" rx="2" fill={hair} />
        </>
      )}
      {beard && (
        <path d="M-11.5 -10 C-11 5 11 5 11.5 -10 C6 -3 -6 -3 -11.5 -10Z" fill={hair} />
      )}
      {glasses ? (
        <>
          <rect x="-10" y="-17" width="8.5" height="6" rx="2.5" fill="#101012" />
          <rect x="1.5" y="-17" width="8.5" height="6" rx="2.5" fill="#101012" />
          <rect x="-2" y="-15.5" width="4" height="1.4" fill="#101012" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="-13" r="1.1" fill="#1a1210" />
          <circle cx="4.5" cy="-13" r="1.1" fill="#1a1210" />
        </>
      )}
    </g>
  );
}

function StudioDuo() {
  return (
    <>
      <defs>
        <linearGradient id="sd-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f3a44" />
          <stop offset="1" stopColor="#061519" />
        </linearGradient>
        <radialGradient id="sd-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#38d9ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#38d9ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#sd-bg)" />
      <circle cx="160" cy="70" r="92" fill="url(#sd-glow)" />
      <circle cx="160" cy="70" r="50" fill="none" stroke="#5be4ff" strokeWidth="5" />
      <circle cx="160" cy="70" r="38" fill="none" stroke="#5be4ff" strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M150 52v36M160 52v36M170 52v36M142 62h36M142 78h36" stroke="#5be4ff" strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="0" y="126" width="320" height="54" fill="#08181c" />
      <rect x="62" y="64" width="46" height="70" rx="12" fill="#14272d" />
      <rect x="212" y="64" width="46" height="70" rx="12" fill="#14272d" />
      <Person x={84} y={62} s={1.35} shirt="#303846" hair="#2f2018" style="short" beard glasses />
      <Person x={236} y={62} s={1.35} shirt="#aeb7c2" hair="#1d1612" style="short" />
      <path d="M52 128h216l-10 40H62z" fill="#16323a" />
      <rect x="52" y="124" width="216" height="8" rx="3" fill="#24505c" />
      <rect x="128" y="104" width="3" height="22" fill="#0a0f12" />
      <ellipse cx="129.5" cy="102" rx="7" ry="4" fill="#0a0f12" />
      <rect x="188" y="104" width="3" height="22" fill="#0a0f12" />
      <ellipse cx="189.5" cy="102" rx="7" ry="4" fill="#0a0f12" />
      <rect x="148" y="146" width="24" height="26" rx="4" fill="#0d2128" />
    </>
  );
}

function Presenter() {
  return (
    <>
      <defs>
        <linearGradient id="pr-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f39a3b" />
          <stop offset="1" stopColor="#d86a1c" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#pr-wall)" />
      <rect x="196" y="0" width="124" height="180" fill="#8cbc3c" />
      <rect x="205" y="10" width="106" height="72" fill="#7ba633" />
      <rect x="205" y="92" width="106" height="62" fill="#7ba633" />
      <rect x="205" y="84" width="106" height="4" fill="#4d6a1f" />
      {/* plants */}
      <rect x="226" y="64" width="16" height="18" rx="3" fill="#f2efe6" />
      <path d="M234 64c-16-8-18-26-8-30 2 12 6 18 8 30zM234 64c4-14 14-24 22-22-2 10-10 18-22 22z" fill="#2f6f3a" />
      <rect x="270" y="132" width="20" height="22" rx="3" fill="#f2efe6" />
      <path d="M280 132c-18-6-22-24-10-30 4 12 8 20 10 30zM280 132c6-16 16-24 26-22-2 12-12 20-26 22z" fill="#2c6b36" />
      <Person x={148} y={60} s={1.5} shirt="#17171d" skin="#dba98a" hair="#16110e" style="long" />
      <rect x="182" y="98" width="3" height="40" fill="#101012" transform="rotate(-18 182 98)" />
      <ellipse cx="175" cy="96" rx="7" ry="4.5" fill="#101012" />
      <rect x="0" y="148" width="210" height="22" fill="#1b2a63" />
      <rect x="0" y="148" width="210" height="3" fill="#f6c93a" />
      <rect x="14" y="156" width="92" height="5" rx="2" fill="#fff" fillOpacity="0.9" />
      <rect x="14" y="164" width="60" height="3" rx="1.5" fill="#fff" fillOpacity="0.5" />
    </>
  );
}

function SofaTrio() {
  return (
    <>
      <defs>
        <linearGradient id="st-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c58a4a" />
          <stop offset="1" stopColor="#a8703a" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#st-wall)" />
      <path d="M0 0v110M24 0v110M48 0v110M72 0v110M96 0v110M120 0v110M144 0v110M168 0v110M192 0v110M216 0v110M240 0v110M264 0v110M288 0v110M312 0v110" stroke="#000" strokeOpacity="0.1" strokeWidth="3" />
      <rect x="0" y="130" width="320" height="50" fill="#7b5230" />
      <Person x={78} y={54} s={1.2} shirt="#e9e4d6" skin="#e0b595" hair="#b98a52" style="long" />
      <Person x={160} y={56} s={1.2} shirt="#2b2d34" skin="#d6a07a" hair="#1f1511" style="short" glasses />
      <Person x={238} y={54} s={1.2} shirt="#d8d2c4" skin="#e3b89a" hair="#2a1c14" style="bun" />
      <rect x="22" y="100" width="276" height="46" rx="14" fill="#1b6b4c" />
      <rect x="12" y="92" width="28" height="64" rx="12" fill="#17583e" />
      <rect x="280" y="92" width="28" height="64" rx="12" fill="#17583e" />
      <circle cx="298" cy="116" r="24" fill="#e8731c" />
      <rect x="112" y="150" width="96" height="14" rx="5" fill="#f0e6d2" />
    </>
  );
}

function Island() {
  return (
    <>
      <defs>
        <linearGradient id="is-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#72c8ff" />
          <stop offset="1" stopColor="#d6f0ff" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#is-sky)" />
      <circle cx="262" cy="34" r="16" fill="#fff6c2" />
      <path d="M0 96h320v84H0z" fill="#2aa7c9" />
      <path d="M0 110c60-8 120 8 180 0s100-6 140 2v68H0z" fill="#1f93b8" />
      <path d="M40 140c10-34 70-48 120-40s90 8 130 40c-30 12-90 22-150 22S60 154 40 140z" fill="#e9cf8f" />
      <path d="M70 134c10-26 56-38 100-32s70 8 100 30c-26 8-70 14-110 14s-72-4-90-12z" fill="#5da04a" />
      <rect x="116" y="82" width="5" height="40" fill="#7a4e2a" transform="rotate(-6 118 100)" />
      <path d="M118 84c-20-4-30 6-34 14 14-4 26-6 34-14zM118 84c18-8 34-2 40 8-14-2-30-2-40-8zM118 84c-4-14 6-24 18-22-6 8-12 14-18 22z" fill="#2f7d3c" />
      <rect x="214" y="92" width="5" height="34" fill="#7a4e2a" transform="rotate(8 216 108)" />
      <path d="M216 94c-18-2-28 8-30 16 12-6 24-8 30-16zM216 94c16-8 32-2 36 8-12-2-26-2-36-8z" fill="#2f7d3c" />
      <circle cx="172" cy="116" r="6" fill="#e0a77f" />
      <path d="M164 124c0-8 4-12 8-12s8 4 8 12l2 14h-20z" fill="#f2c230" />
      <rect x="8" y="8" width="64" height="36" rx="5" fill="#000" fillOpacity="0.45" />
      <rect x="14" y="14" width="40" height="5" rx="2" fill="#fff" fillOpacity="0.85" />
      <rect x="14" y="24" width="52" height="4" rx="2" fill="#6ee57a" />
      <rect x="14" y="32" width="30" height="4" rx="2" fill="#fff" fillOpacity="0.5" />
    </>
  );
}

function Vlogger() {
  return (
    <>
      <defs>
        <linearGradient id="vl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cfc7b6" />
          <stop offset="1" stopColor="#8d8573" />
        </linearGradient>
        <pattern id="vl-peg" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.2" fill="#000" fillOpacity="0.18" />
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#vl-bg)" />
      <rect width="320" height="180" fill="url(#vl-peg)" />
      <rect x="0" y="40" width="96" height="5" fill="#5a4a33" />
      <rect x="10" y="14" width="22" height="26" rx="3" fill="#b8402e" />
      <rect x="38" y="22" width="18" height="18" rx="3" fill="#2d5d7a" />
      <rect x="62" y="10" width="24" height="30" rx="3" fill="#d8a02a" />
      <rect x="236" y="30" width="84" height="5" fill="#5a4a33" />
      <rect x="246" y="8" width="26" height="22" rx="3" fill="#3f7a52" />
      <rect x="280" y="14" width="30" height="16" rx="3" fill="#b8402e" />
      <rect x="0" y="150" width="320" height="30" fill="#5a4a33" />
      <Person x={160} y={44} s={1.9} shirt="#17171a" skin="#d3a07a" hair="#1c1c20" style="cap" glasses />
      <rect x="218" y="98" width="3" height="50" fill="#222" transform="rotate(14 218 98)" />
      <ellipse cx="226" cy="96" rx="8" ry="5" fill="#222" />
    </>
  );
}

function Portal() {
  return (
    <>
      <defs>
        <radialGradient id="po-bg" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#1e3c5e" />
          <stop offset="1" stopColor="#0a1220" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#po-bg)" />
      {[78, 66, 54, 42, 30, 18].map((r, i) => (
        <circle
          key={r}
          cx="160"
          cy="90"
          r={r}
          fill="none"
          stroke={i % 2 ? "#ff9a3c" : "#46d5e6"}
          strokeWidth={i % 2 ? 2 : 3}
          strokeOpacity={0.9 - i * 0.08}
        />
      ))}
      <circle cx="160" cy="90" r="10" fill="#ffd27a" />
      <path d="M160 6v168M76 90h168M101 31l118 118M219 31 101 149" stroke="#46d5e6" strokeOpacity="0.35" strokeWidth="1.5" />
      <rect x="40" y="130" width="240" height="50" fill="#0c1a2c" fillOpacity="0.6" />
      <path d="M20 168h56v12H20zM244 160h56v20h-56zM108 152h28v28h-28z" fill="#173456" />
    </>
  );
}

/** Empty landscape with no people, used for subject-tracking demos. */
function Hills() {
  return (
    <>
      <defs>
        <linearGradient id="hl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb0ff" />
          <stop offset="1" stopColor="#ffd9a8" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#hl-sky)" />
      <circle cx="262" cy="46" r="18" fill="#fff4c2" />
      <path d="M0 118C60 78 120 108 180 94S280 88 320 108V180H0Z" fill="#7bb37a" />
      <path d="M0 140C70 110 150 150 230 128S300 124 320 134V180H0Z" fill="#478f5a" />
      <path d="M0 166C80 150 200 176 320 160V180H0Z" fill="#2f6e45" />
      {[30, 74, 268].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="128" width="4" height="18" fill="#6a4a2c" />
          <circle cx={x} cy="122" r="12" fill="#2f7a46" />
        </g>
      ))}
    </>
  );
}

/** Warm desert landscape with no people, used for the subject-tracking card. */
function Dunes() {
  return (
    <>
      <defs>
        <linearGradient id="dn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6d3b4" />
          <stop offset="1" stopColor="#f3e2c3" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#dn-sky)" />
      <path d="M0 98C60 84 120 102 190 92S290 84 320 96V180H0Z" fill="#dcb985" />
      <path d="M0 124C80 106 170 134 250 116S300 114 320 120V180H0Z" fill="#c99b5c" />
      <path d="M0 154C90 142 200 168 320 150V180H0Z" fill="#b5834a" />
      <ellipse cx="44" cy="142" rx="10" ry="4" fill="#8a7a4b" />
      <ellipse cx="252" cy="128" rx="8" ry="3" fill="#8a7a4b" />
      <ellipse cx="292" cy="154" rx="12" ry="4" fill="#7d6d42" />
    </>
  );
}

const scenes: Record<SceneName, () => ReactNode> = {
  dunes: Dunes,
  hills: Hills,
  studioDuo: StudioDuo,
  presenter: Presenter,
  sofaTrio: SofaTrio,
  island: Island,
  vlogger: Vlogger,
  portal: Portal,
};

/** Scene contents without the <svg> wrapper, for composing custom layers. */
export function SceneLayer({ scene }: { scene: SceneName }) {
  const Scene = scenes[scene];
  return <Scene />;
}

/** Scenes that only exist as footage (there is no drawn version). */
export type FootageScene = SceneName | "speaker" | "lifestyle";

const V = "/homepage/videos";
const P = "/homepage/posters";
/** Each scene name is a real, licensed stock clip. See public/homepage/SOURCES.md. */
const footage: Record<FootageScene, { src: string; poster: string }> = {
  studioDuo: { src: `${V}/auto-edit.mp4`, poster: `${P}/auto-edit.jpg` },
  presenter: { src: `${V}/scene-presenter.mp4`, poster: `${P}/scene-presenter.jpg` },
  sofaTrio: { src: `${V}/scene-sofa-trio.mp4`, poster: `${P}/scene-sofa-trio.jpg` },
  island: { src: `${V}/scene-island.mp4`, poster: `${P}/scene-island.jpg` },
  vlogger: { src: `${V}/scene-vlogger.mp4`, poster: `${P}/scene-vlogger.jpg` },
  portal: { src: `${V}/cta-bg.mp4`, poster: `${P}/cta-bg.jpg` },
  hills: { src: `${V}/reframe-card.mp4`, poster: `${P}/reframe-card.jpg` },
  dunes: { src: `${V}/scene-dunes.mp4`, poster: `${P}/scene-dunes.jpg` },
  speaker: { src: `${V}/scene-speaker.mp4`, poster: `${P}/scene-speaker.jpg` },
  lifestyle: { src: `${V}/scene-lifestyle.mp4`, poster: `${P}/scene-lifestyle.jpg` },
};

const position: Record<SceneAlign, string> = {
  xMinYMid: "object-[0%_50%]",
  xMidYMid: "object-[50%_50%]",
  xMaxYMid: "object-[100%_50%]",
};

type SceneArtProps = {
  scene: FootageScene;
  align?: SceneAlign;
  className?: string;
  style?: CSSProperties;
  /** Show only a frame of the footage (filmstrip thumbnails, blurred backdrops) instead of a playing clip. */
  still?: boolean;
};

/**
 * A video frame in the product mockups. It plays a real stock clip (muted,
 * looping, only while visible and while its slide is active); `align` picks
 * which part of the frame stays in view when the clip is cropped. `still` uses
 * a frame of the same footage for small thumbnails and backgrounds.
 */
export function SceneArt({ scene, align = "xMidYMid", className = "", style, still = false }: SceneArtProps) {
  const clip = footage[scene];
  if (still) {
    // eslint-disable-next-line @next/next/no-img-element -- plain files in /public
    return <img src={clip.poster} alt="" loading="lazy" decoding="async" className={`block size-full object-cover ${position[align]} ${className}`} style={style} aria-hidden="true" />;
  }
  return (
    <div className={`size-full ${className}`} style={style} aria-hidden="true">
      <ClipVideo name={scene} srcUrl={clip.src} posterUrl={clip.poster} className="size-full" videoClassName={position[align]} />
    </div>
  );
}
