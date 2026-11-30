/**
 * The sample thumbnails are drawn in the browser (canvas) from licensed stock
 * frames plus text and shapes. The same drawing code makes the 269x151 gallery
 * cards, the previews and the 1280x720 files that can be downloaded, so what
 * you see is what you download. They are illustrations: not AI generated and
 * not made from a visitor's video.
 */

export type Layout = "left" | "neon" | "vs" | "day" | "steps" | "question" | "badge" | "arrow";

export type ThumbSpec = {
  id: string;
  frame: string;
  frame2?: string;
  layout: Layout;
  lines: string[];
  sub?: string;
  accent: string;
  tag?: string;
};

export const SPECS: ThumbSpec[] = [
  { id: "hard-mode", frame: "gaming", layout: "left", lines: ["100 NIGHTS", "HARD MODE"], accent: "#ffd23f" },
  { id: "too-far", frame: "basketball", layout: "arrow", lines: ["TOO FAR?"], accent: "#ff4d4d" },
  { id: "day-12", frame: "wildlife", layout: "day", lines: ["DAY", "12"], accent: "#ffffff" },
  { id: "versus", frame: "soccer", frame2: "basketball", layout: "vs", lines: ["VS"], accent: "#ff3b3b" },
  { id: "weirdest", frame: "studio-vlog", layout: "left", lines: ["WEIRDEST", "FIND EVER?"], accent: "#5ad1ff" },
  { id: "real-story", frame: "podcast", layout: "badge", lines: ["THE REAL", "STORY"], accent: "#ffd23f", tag: "EP 42" },
  { id: "three-steps", frame: "talk-show", layout: "steps", lines: ["3 SIMPLE", "STEPS"], sub: "SPEAK WITH CONFIDENCE", accent: "#ffd23f" },
  { id: "best-trail", frame: "hike", layout: "left", lines: ["BEST TRAIL", "EVER"], accent: "#8dff6a" },
  { id: "stop-losing", frame: "wall-finance", layout: "arrow", lines: ["STOP LOSING", "MONEY"], accent: "#ff4d4d" },
  { id: "learn-7", frame: "guitar", layout: "badge", lines: ["LEARN IN", "7 DAYS"], accent: "#ff7a3d", tag: "#1 TIP" },
  { id: "wild-waves", frame: "surf", layout: "neon", lines: ["WILD", "WAVES"], accent: "#3de2ff" },
  { id: "worth-hype", frame: "street-eating", layout: "badge", lines: ["WORTH THE", "HYPE?"], accent: "#ffd23f", tag: "TASTE TEST" },
  { id: "hidden-valley", frame: "aerial", layout: "neon", lines: ["HIDDEN", "VALLEY"], accent: "#ffffff" },
  { id: "ai-takeover", frame: "wall-robot", layout: "neon", lines: ["AI", "TAKEOVER?"], accent: "#ff4fd8" },
  { id: "cant-believe", frame: "laughing", layout: "left", lines: ["I CAN'T", "BELIEVE IT"], accent: "#ffd23f" },
  { id: "facing-choices", frame: "wall-teacher", layout: "question", lines: ["FACING", "CHOICES?"], sub: "ACT OF CONSCIENCE", accent: "#2b2118" },
  { id: "grow-faster", frame: "wall-webinar", layout: "arrow", lines: ["GROW", "FASTER"], accent: "#ffd23f" },
  { id: "live-tonight", frame: "concert", layout: "neon", lines: ["LIVE", "TONIGHT"], accent: "#ff9a3d" },
];

export const FRAMES = [...new Set(SPECS.flatMap((s) => [s.frame, s.frame2 ?? s.frame]))];

const cache = new Map<string, Promise<HTMLImageElement>>();
export function loadImage(src: string) {
  let p = cache.get(src);
  if (!p) {
    p = new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error(`Could not load ${src}`));
      i.src = src;
    });
    cache.set(src, p);
  }
  return p;
}
export const frameUrl = (n: string) => `/youtube-thumbnail-maker/images/frames/${n}.jpg`;

const FONT = "Impact, Haettenschweiler, 'Arial Narrow Bold', 'Arial Black', sans-serif";

function cover(ctx: CanvasRenderingContext2D, img: CanvasImageSource & { width: number; height: number }, x: number, y: number, w: number, h: number) {
  const iw = img.width;
  const ih = img.height;
  const s = Math.max(w / iw, h / ih);
  const dw = iw * s;
  const dh = ih * s;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function fit(ctx: CanvasRenderingContext2D, text: string, maxW: number, size: number) {
  let s = size;
  ctx.font = `${s}px ${FONT}`;
  while (ctx.measureText(text).width > maxW && s > 8) {
    s -= 2;
    ctx.font = `${s}px ${FONT}`;
  }
  return s;
}

function outlined(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, fill: string, stroke: string, lw: number) {
  ctx.lineJoin = "round";
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function draw(ctx: CanvasRenderingContext2D, spec: ThumbSpec, W: number, H: number, face?: HTMLImageElement | null) {
  const img = await loadImage(frameUrl(spec.frame));
  const img2 = spec.frame2 ? await loadImage(frameUrl(spec.frame2)) : null;
  ctx.save();
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#101012";
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = "alphabetic";
  const u = H / 360;
  /* With a face in the corner, centred text moves left and gets narrower so the photo never covers it. */
  const cx = face ? W * 0.4 : W / 2;
  const tw = face ? W * 0.7 : W * 0.9;

  const grade = (strong = true) => {
    ctx.filter = strong ? "saturate(1.45) contrast(1.12) brightness(1.02)" : "saturate(1.2) contrast(1.05)";
  };
  const plain = () => {
    ctx.filter = "none";
  };

  switch (spec.layout) {
    case "left": {
      grade();
      cover(ctx, img, 0, 0, W, H);
      plain();
      const g = ctx.createLinearGradient(0, 0, W * 0.75, 0);
      g.addColorStop(0, "rgba(0,0,0,0.88)");
      g.addColorStop(0.6, "rgba(0,0,0,0.4)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const lines = spec.lines;
      const size = Math.min(78 * u, (H * 0.8) / lines.length);
      let y = H * 0.5 - ((lines.length - 1) * size * 0.92) / 2 + size * 0.3;
      lines.forEach((l, i) => {
        const s = fit(ctx, l, W * 0.56, size);
        outlined(ctx, l, 26 * u, y, i === lines.length - 1 ? spec.accent : "#ffffff", "#000", s * 0.14);
        y += size * 0.95;
      });
      break;
    }
    case "neon": {
      grade();
      cover(ctx, img, 0, 0, W, H);
      plain();
      ctx.fillStyle = "rgba(4,6,14,0.55)";
      ctx.fillRect(0, 0, W, H);
      const lines = spec.lines;
      const size = Math.min(104 * u, (H * 0.82) / lines.length);
      ctx.textAlign = "center";
      let y = H * 0.5 - ((lines.length - 1) * size * 0.9) / 2 + size * 0.32;
      lines.forEach((l) => {
        const s = fit(ctx, l, tw * 0.95, size);
        ctx.shadowColor = spec.accent;
        ctx.shadowBlur = 26 * u;
        ctx.fillStyle = spec.accent;
        ctx.fillText(l, cx, y);
        ctx.shadowBlur = 8 * u;
        ctx.fillStyle = "#fff";
        ctx.fillText(l, cx, y);
        ctx.shadowBlur = 0;
        void s;
        y += size * 0.92;
      });
      ctx.textAlign = "left";
      break;
    }
    case "vs": {
      grade();
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W * 0.56, 0);
      ctx.lineTo(W * 0.44, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.clip();
      cover(ctx, img, 0, 0, W, H);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(W * 0.56, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, H);
      ctx.lineTo(W * 0.44, H);
      ctx.closePath();
      ctx.clip();
      cover(ctx, img2 ?? img, 0, 0, W, H);
      ctx.restore();
      plain();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 6 * u;
      ctx.beginPath();
      ctx.moveTo(W * 0.56, 0);
      ctx.lineTo(W * 0.44, H);
      ctx.stroke();
      ctx.textAlign = "center";
      const s = 120 * u;
      ctx.font = `${s}px ${FONT}`;
      outlined(ctx, "VS", W / 2, H / 2 + s * 0.34, spec.accent, "#fff", s * 0.1);
      ctx.textAlign = "left";
      break;
    }
    case "day": {
      grade(false);
      cover(ctx, img, 0, 0, W, H);
      plain();
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "right";
      const big = 210 * u;
      ctx.font = `${big}px ${FONT}`;
      ctx.globalAlpha = 0.92;
      outlined(ctx, spec.lines[1] ?? "", W - 24 * u, H * 0.5 + big * 0.28, "#fff", "rgba(0,0,0,0.35)", 6 * u);
      ctx.globalAlpha = 1;
      ctx.textAlign = "left";
      ctx.font = `${58 * u}px ${FONT}`;
      outlined(ctx, spec.lines[0] ?? "", 24 * u, 70 * u, "#fff", "rgba(0,0,0,0.5)", 6 * u);
      break;
    }
    case "steps": {
      grade(false);
      cover(ctx, img, W * 0.3, 0, W * 0.7, H);
      plain();
      const g = ctx.createLinearGradient(0, 0, W * 0.6, 0);
      g.addColorStop(0, "#0a0a0c");
      g.addColorStop(0.55, "rgba(10,10,12,0.95)");
      g.addColorStop(1, "rgba(10,10,12,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W * 0.65, H);
      const size = 74 * u;
      let y = H * 0.34;
      spec.lines.forEach((l) => {
        fit(ctx, l, W * 0.5, size);
        outlined(ctx, l, 24 * u, y, "#fff", "#000", 3 * u);
        y += size * 0.95;
      });
      const sub = spec.sub ?? "";
      const s2 = fit(ctx, sub, W * 0.58, 40 * u);
      const tw = ctx.measureText(sub).width;
      ctx.fillStyle = spec.accent;
      roundRect(ctx, 16 * u, H * 0.74, tw + 28 * u, s2 * 1.5, 6 * u);
      ctx.fill();
      ctx.fillStyle = "#101012";
      ctx.fillText(sub, 30 * u, H * 0.74 + s2 * 1.1);
      break;
    }
    case "question": {
      ctx.fillStyle = "#d8bd8c";
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      roundRect(ctx, W * 0.5, H * 0.1, W * 0.44, H * 0.8, 14 * u);
      ctx.clip();
      grade(false);
      cover(ctx, img, W * 0.5, H * 0.1, W * 0.44, H * 0.8);
      ctx.restore();
      plain();
      ctx.lineWidth = 5 * u;
      ctx.strokeStyle = spec.accent;
      roundRect(ctx, W * 0.5, H * 0.1, W * 0.44, H * 0.8, 14 * u);
      ctx.stroke();
      let y = H * 0.34;
      spec.lines.forEach((l) => {
        fit(ctx, l, W * 0.42, 70 * u);
        ctx.fillStyle = spec.accent;
        ctx.fillText(l, 22 * u, y);
        y += 66 * u;
      });
      fit(ctx, spec.sub ?? "", W * 0.4, 30 * u);
      ctx.fillStyle = "rgba(43,33,24,0.8)";
      ctx.fillText(spec.sub ?? "", 22 * u, H * 0.82);
      break;
    }
    case "badge": {
      grade();
      cover(ctx, img, 0, 0, W, H);
      plain();
      const g = ctx.createLinearGradient(0, H * 0.35, 0, H);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,0.85)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const tag = spec.tag ?? "";
      const ts = fit(ctx, tag, W * 0.4, 30 * u);
      const tw = ctx.measureText(tag).width;
      ctx.fillStyle = spec.accent;
      roundRect(ctx, 16 * u, 16 * u, tw + 24 * u, ts * 1.55, 8 * u);
      ctx.fill();
      ctx.fillStyle = "#111";
      ctx.fillText(tag, 28 * u, 16 * u + ts * 1.15);
      const size = Math.min(70 * u, (H * 0.4) / spec.lines.length);
      let y = H - 28 * u - (spec.lines.length - 1) * size * 0.95;
      spec.lines.forEach((l, i) => {
        const s = fit(ctx, l, W * 0.9, size);
        outlined(ctx, l, 20 * u, y, i === spec.lines.length - 1 ? spec.accent : "#fff", "#000", s * 0.12);
        y += size * 0.95;
      });
      break;
    }
    case "arrow": {
      grade();
      cover(ctx, img, 0, 0, W, H);
      plain();
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.6);
      g.addColorStop(0, "rgba(0,0,0,0.7)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "center";
      const size = Math.min(84 * u, (H * 0.5) / spec.lines.length);
      let y = 18 * u + size * 0.82;
      spec.lines.forEach((l, i) => {
        const s = fit(ctx, l, tw, size);
        outlined(ctx, l, cx, y, i === spec.lines.length - 1 ? spec.accent : "#fff", "#000", s * 0.14);
        y += size * 0.95;
      });
      ctx.textAlign = "left";
      ctx.strokeStyle = spec.accent === "#ffd23f" ? "#ff4d4d" : spec.accent;
      ctx.lineWidth = 9 * u;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(W * 0.16, H * 0.66);
      ctx.quadraticCurveTo(W * 0.2, H * 0.42, W * 0.42, H * 0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(W * 0.42 - 24 * u, H * 0.5 - 20 * u);
      ctx.lineTo(W * 0.42, H * 0.5);
      ctx.lineTo(W * 0.42 - 26 * u, H * 0.5 + 18 * u);
      ctx.stroke();
      break;
    }
  }

  if (face) {
    const r = H * 0.22;
    const cx = W - r - 14 * u;
    const cy = H - r - 14 * u;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    cover(ctx, face, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    ctx.lineWidth = 5 * u;
    ctx.strokeStyle = "#fff";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export async function renderBlob(spec: ThumbSpec, type: "image/jpeg" | "image/png", face?: HTMLImageElement | null) {
  const c = document.createElement("canvas");
  c.width = 1280;
  c.height = 720;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  await draw(ctx, spec, 1280, 720, face);
  return new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Could not make the image"))), type, 0.92));
}

export async function downloadThumb(spec: ThumbSpec, type: "image/jpeg" | "image/png", face?: HTMLImageElement | null) {
  const blob = await renderBlob(spec, type, face);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `clipforge-sample-thumbnail-${spec.id}.${type === "image/png" ? "png" : "jpg"}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return blob;
}
