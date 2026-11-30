import { SceneArt } from "@/components/visuals/SceneArt";

/**
 * The ClipAnything card. On the reference this card is a still image: no
 * motion, no hover effect and nothing that responds to the pointer. So this is
 * a still composition on the same 584x396 canvas: a prompt, the clip it found,
 * keyword chips, a filmstrip with the chosen frames outlined, and the finished
 * vertical clip.
 */
export function ClipAnythingVisual() {
  return (
    <div className="absolute inset-0">
      {/* Warm, blurred backdrop */}
      <div aria-hidden="true" className="absolute -inset-16 opacity-60 blur-[46px]">
        <SceneArt scene="vlogger" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

      <span className="absolute text-[16px] font-medium text-white" style={{ left: 29, top: 38 }}>
        Prompt
      </span>

      <div
        className="absolute flex items-center rounded-lg bg-white/[0.14] px-4 text-[14px] text-white"
        style={{ left: 27, top: 66, width: 330, height: 40 }}
      >
        Moment most likely to go viral on social media
      </div>

      {/* The clip the prompt found */}
      <div className="absolute overflow-hidden rounded-md" style={{ left: 115, top: 136, width: 158, height: 90 }}>
        <SceneArt scene="sofaTrio" />
      </div>

      {["Shower", "Airplane", "Surprise"].map((chip, i) => (
        <span
          key={chip}
          className="absolute flex items-center justify-center rounded-md bg-white/[0.16] text-[12px] text-white/85"
          style={{ left: [93, 160, 232][i], top: 240, width: [56, 64, 62][i], height: 26 }}
        >
          {chip}
        </span>
      ))}

      {/* Filmstrip with the chosen frames outlined */}
      <div
        className="absolute flex overflow-hidden rounded-lg outline-2 outline-white"
        style={{ left: 29, top: 297, width: 327, height: 58 }}
      >
        {(["xMinYMid", "xMidYMid", "xMaxYMid"] as const).map((align, i) => (
          <div key={align} className="relative flex-1 overflow-hidden">
            <SceneArt scene="vlogger" align={align} />
            {i !== 1 && <div className="absolute inset-0 bg-black/45" />}
          </div>
        ))}
      </div>

      {/* The finished vertical clip */}
      <div className="absolute overflow-hidden rounded-[10px]" style={{ left: 376, top: 40, width: 177, height: 315 }}>
        <SceneArt scene="vlogger" align="xMidYMid" />
      </div>
    </div>
  );
}
