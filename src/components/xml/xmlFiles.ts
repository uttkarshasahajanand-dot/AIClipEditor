/** Builders for the two sample files the export demo really downloads. Plain text, made in the browser. */

export type ExportClip = { id: string; name: string; file: string; poster: string; seconds: number };
export type Cue = { id: number; start: number; end: number; text: string };

export const EXPORT_CLIPS: ExportClip[] = [
  { id: "c1", name: "Clip 1: the opening hook", file: "0_0.mp4", poster: "ap-desk", seconds: 38 },
  { id: "c2", name: "Clip 2: the key point", file: "1_0.mp4", poster: "ap-talk", seconds: 44 },
  { id: "c3", name: "Clip 3: the call to action", file: "2_0.mp4", poster: "ap-portrait", seconds: 29 },
];

const FPS = 30;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * A minimal xmeml (Final Cut Pro 7 XML) sequence with one video clip item per chosen clip. It is a sample
 * made for this demo: it has not been opened in Premiere Pro or DaVinci Resolve, and the media files it
 * names are not included, so an editor would show them as offline.
 */
export function buildXml(clips: ExportClip[], target: "premiere" | "davinci", handles: boolean) {
  const pad = handles ? 30 : 0;
  let cursor = 0;
  const items = clips.map((c, i) => {
    const len = c.seconds * FPS;
    const fileLen = (c.seconds + pad * 2) * FPS;
    const inF = pad * FPS;
    const item = `        <clipitem id="clipitem-${i + 1}">
          <name>${esc(c.name)}</name>
          <duration>${fileLen}</duration>
          <rate><timebase>${FPS}</timebase><ntsc>FALSE</ntsc></rate>
          <start>${cursor}</start>
          <end>${cursor + len}</end>
          <in>${inF}</in>
          <out>${inF + len}</out>
          <file id="file-${i + 1}">
            <name>${esc(c.file)}</name>
            <pathurl>file://localhost/${esc(c.file)}</pathurl>
            <duration>${fileLen}</duration>
            <rate><timebase>${FPS}</timebase><ntsc>FALSE</ntsc></rate>
          </file>
        </clipitem>`;
    cursor += len;
    return item;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- ClipForge demo export (${target === "premiere" ? "Adobe Premiere Pro" : "DaVinci Resolve"} sample).
     Made in your browser from sample data. Not tested in any editing application; the media files are not included. -->
<xmeml version="4">
  <sequence id="sequence-1">
    <name>ClipForge demo project</name>
    <duration>${cursor}</duration>
    <rate><timebase>${FPS}</timebase><ntsc>FALSE</ntsc></rate>
    <media>
      <video>
        <track>
${items.join("\n")}
        </track>
      </video>
    </media>
  </sequence>
</xmeml>
`;
}

export const fmtSrt = (t: number) => {
  const ms = Math.round(t * 1000);
  const p = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor((ms % 3600000) / 60000))}:${p(Math.floor((ms % 60000) / 1000))},${p(ms % 1000, 3)}`;
};

export function buildSrt(cues: Cue[]) {
  return cues.map((c, i) => `${i + 1}\n${fmtSrt(c.start)} --> ${fmtSrt(c.end)}\n${c.text}\n`).join("\n");
}

export const SAMPLE_CUES: Cue[] = [
  { id: 1, start: 0, end: 2.4, text: "Export your clips to XML" },
  { id: 2, start: 2.4, end: 4.8, text: "and keep editing in the app" },
  { id: 3, start: 4.8, end: 7.2, text: "you are most comfortable with" },
];

export function download(name: string, text: string, mime: string) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
