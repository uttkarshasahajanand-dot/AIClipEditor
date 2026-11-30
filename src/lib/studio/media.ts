/** Browser-only helpers for local videos. Files never leave the computer. */
export const MAX_FILE_BYTES = 4 * 1024 * 1024 * 1024;
export const VIDEO_EXT = [".mp4", ".mov", ".m4v", ".webm", ".mkv", ".avi"];
export const ACCEPT = "video/*," + VIDEO_EXT.join(",");

export function validateFile(file: File): string | null {
  const ext = "." + (file.name.split(".").pop() ?? "").toLowerCase();
  if (!file.type.startsWith("video/") && !VIDEO_EXT.includes(ext)) return "That file is not a video. Choose an MP4, MOV, WebM, MKV or AVI file.";
  if (file.size === 0) return "That file is empty.";
  if (file.size > MAX_FILE_BYTES) return "That file is larger than 4 GB, which this demo does not accept.";
  return null;
}

export function fmtSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1048576).toFixed(bytes < 10485760 ? 1 : 0)} MB`;
  return `${(bytes / 1073741824).toFixed(2)} GB`;
}

export function fmtTime(sec: number, decimals = false): string {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s - m * 60;
  const body = decimals ? r.toFixed(1).padStart(4, "0") : String(Math.floor(r)).padStart(2, "0");
  return `${m}:${body}`;
}

export type VideoMeta = { duration: number; width: number; height: number };

/** Reads duration and size by letting the browser load the file's metadata. Rejects if the browser cannot decode it. */
export function readVideoMeta(url: string): Promise<VideoMeta> {
  return new Promise((resolve, reject) => {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    const done = (fn: () => void) => {
      v.removeAttribute("src");
      v.load();
      fn();
    };
    v.onloadedmetadata = () => {
      const meta = { duration: v.duration, width: v.videoWidth, height: v.videoHeight };
      done(() => (Number.isFinite(meta.duration) && meta.duration > 0 ? resolve(meta) : reject(new Error("Could not read the video length."))));
    };
    v.onerror = () => done(() => reject(new Error("Your browser can not play this video format. Try an MP4 (H.264) file.")));
    v.src = url;
  });
}

/** Draws one frame of a video to a small JPEG data URL. Resolves null if the frame cannot be read. */
export function captureFrame(url: string, time: number, maxW = 480): Promise<string | null> {
  return new Promise((resolve) => {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.crossOrigin = "anonymous";
    const finish = (r: string | null) => {
      clearTimeout(timer);
      v.removeAttribute("src");
      v.load();
      resolve(r);
    };
    const timer = setTimeout(() => finish(null), 6000);
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(Math.max(0, time), Math.max(0, v.duration - 0.05));
    };
    v.onseeked = () => {
      try {
        const scale = Math.min(1, maxW / (v.videoWidth || maxW));
        const c = document.createElement("canvas");
        c.width = Math.round((v.videoWidth || maxW) * scale);
        c.height = Math.round((v.videoHeight || maxW * 0.5625) * scale);
        c.getContext("2d")?.drawImage(v, 0, 0, c.width, c.height);
        finish(c.toDataURL("image/jpeg", 0.72));
      } catch {
        finish(null);
      }
    };
    v.onerror = () => finish(null);
    v.src = url;
  });
}

/** Records the trimmed range of a playing video into a WebM file in real time. Captions are not burned in. */
export async function recordRange(video: HTMLVideoElement, start: number, end: number, onProgress: (f: number) => void): Promise<Blob> {
  const cap = (video as HTMLVideoElement & { captureStream?: () => MediaStream }).captureStream;
  if (!cap || typeof MediaRecorder === "undefined") throw new Error("This browser cannot record a clip. Use Chrome, Edge or Firefox.");
  const stream = cap.call(video);
  const rec = new MediaRecorder(stream, { mimeType: MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus") ? "video/webm;codecs=vp9,opus" : "video/webm" });
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const wasMuted = video.muted;
  video.pause();
  video.currentTime = start;
  await new Promise<void>((r) => video.addEventListener("seeked", () => r(), { once: true }));
  rec.start(250);
  await video.play();
  await new Promise<void>((resolve) => {
    let last = start;
    const tick = () => {
      const t = video.currentTime;
      onProgress(Math.min(1, Math.max(0, (t - start) / (end - start))));
      // A jump backwards means the player looped past the end between two frames: the range is done.
      const wrapped = t < last - 0.5;
      last = t;
      if (t >= end - 0.05 || wrapped || video.paused || video.ended) {
        window.clearInterval(timer);
        resolve();
      }
    };
    // A timer rather than requestAnimationFrame, so recording also finishes while the tab is in the background.
    const timer = window.setInterval(tick, 100);
    tick();
  });
  video.pause();
  video.muted = wasMuted;
  const stopped = new Promise<void>((r) => (rec.onstop = () => r()));
  rec.stop();
  await stopped;
  return new Blob(chunks, { type: "video/webm" });
}

export function downloadBlob(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
