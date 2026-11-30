"use client";

import { useEffect, useRef, useState } from "react";
import { ClipVideo } from "@/components/clipanything/ClipVideo";
import { useInView } from "@/lib/useInView";

const cv = (n: string) => ({ name: n, srcUrl: `/export-to-xml/videos/${n}.mp4`, posterUrl: `/export-to-xml/posters/${n}.jpg` });
const W = 1104;
const H = 284;

const lbl = "text-[8.5px] leading-[11px] text-[#b9b9b9]";
const val = "font-mono text-[8.5px] leading-[11px] text-[#4da3ff]";

function Row({ l, v, v2 }: { l: string; v?: string; v2?: string }) {
  return (
    <div className="flex h-[17px] items-center gap-2 pl-5">
      <span className="size-[7px] rounded-full border border-[#8a8a8a]" />
      <span className={`${lbl} w-[88px]`}>{l}</span>
      {v && <span className={`${val} w-[46px]`}>{v}</span>}
      {v2 && <span className={val}>{v2}</span>}
    </div>
  );
}

/** Purple clips on the upper video tracks: many short segments, like the reference's cut-up timeline. */
const SEG = [0, 9, 14, 22, 27, 33, 41, 46, 52, 59, 64, 71, 77, 84, 90];

/**
 * The reference's hero picture is a 9 second looping screen recording on a
 * 1104x284 canvas (radius 20): on a dark navy panel a purple "Export to
 * Premiere Pro" button turns into an XML file icon, then a video editor slides
 * up showing its effect controls and program monitor (two stacked clips) and
 * pans down to the timeline where a cursor drags a clip's edge and a tooltip
 * shows its start, end and duration. This is the same sequence built from
 * React and CSS on that canvas, scaled to the width it is shown at, with real
 * licensed clips in the monitor and project panel. It is a generic editing
 * application, not any product's real interface. The loop runs only while the
 * picture is on screen; reduced motion shows the timeline frame.
 */
export function ExportHeroVisual() {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="mx-auto w-full max-w-[1104px]" style={{ ["--xv-ps" as string]: inView ? "running" : "paused" }}>
      <div ref={box} role="img" aria-label="Animation: an Export button turns into an XML file, then a video editor opens on a timeline" className="relative aspect-[1104/284] w-full overflow-hidden rounded-[20px]">
        <div className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          <div className="absolute top-3 right-2 left-2 h-[600px] rounded-t-[14px] bg-[#141720]" />
          {/* Posters for the monitor clips load now: the monitor starts outside the visible frame, so they would otherwise load late. */}
          {["ap-talk", "ap-portrait"].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element -- plain file in /public
            <img key={n} src={`/export-to-xml/posters/${n}.jpg`} alt="" aria-hidden="true" className="pointer-events-none absolute size-px opacity-0" />
          ))}

          {/* 1. The button */}
          <div className="xv-run xv-button absolute top-[84px] left-1/2 flex h-[42px] -translate-x-1/2 items-center gap-2.5 rounded-[10px] bg-[#6a2cff] pr-4 pl-2.5 text-[15px] font-semibold whitespace-nowrap text-white shadow-[0_8px_24px_rgb(106_44_255/0.35)]">
            <span className="grid size-[22px] place-items-center rounded-md bg-white text-[11px] font-bold text-[#6a2cff]">Pr</span>
            Export to Premiere Pro
          </div>

          {/* 2. The XML file */}
          <div className="xv-run xv-file absolute top-[64px] left-1/2 -ml-[26px] h-[64px] w-[52px] rounded-[5px] bg-[#e4e6ee]">
            <span className="absolute top-0 right-0 size-[16px] rounded-bl-[4px] bg-[#c3c6d4]" style={{ clipPath: "polygon(0 0,100% 100%,0 100%)" }} />
            <span className="absolute top-[7px] left-[6px] text-[11px] leading-3 font-extrabold text-[#6a2cff]">XML</span>
            {[24, 33, 42, 51].map((t) => (
              <span key={t} className="absolute left-[6px] h-[2px] w-[40px] rounded bg-[#b9bdd0]" style={{ top: t }} />
            ))}
          </div>

          {/* 3. The editor, 1088 wide and 500 tall, entering from below and panning to the timeline */}
          <div className="xv-run xv-app absolute top-3 left-2 h-[500px] w-[1088px] overflow-hidden rounded-t-[14px] bg-[#1e1e20] text-[#b9b9b9]">
            {/* Row 1: effect controls and program monitor */}
            <div className="flex h-[236px] border-b border-black">
              <div className="w-[560px] flex-none border-r border-black bg-[#232325]">
                <div className="flex h-[18px] items-center gap-4 border-b border-black bg-[#1b1b1c] pl-3 text-[8.5px]">
                  <span className="text-[#7d7d7d]">Source: (no clips)</span>
                  <span className="border-b border-[#4da3ff] pb-px text-white">Effect Controls</span>
                  <span className="text-[#7d7d7d]">Audio Clip Mixer</span>
                </div>
                <div className="pt-1.5 pl-1">
                  <p className="m-0 pl-3 text-[8.5px] text-[#7d7d7d]">Video</p>
                  <p className={`m-0 pl-3 ${lbl} text-white`}>Motion</p>
                  <Row l="Position" v="960.0" v2="540.0" />
                  <Row l="Scale" v="100.0" />
                  <Row l="Scale Width" v="100.0" />
                  <div className="flex h-[17px] items-center gap-2 pl-[116px]">
                    <span className="size-2 rounded-[2px] border border-[#8a8a8a] bg-[#4da3ff]/60" />
                    <span className={lbl}>Uniform Scale</span>
                  </div>
                  <Row l="Rotation" v="0.0" />
                  <Row l="Anchor Point" v="960.0" v2="540.0" />
                  <Row l="Anti-flicker Filter" v="0.00" />
                  <p className={`m-0 pl-3 ${lbl} text-white`}>Opacity</p>
                  <Row l="Opacity" v="100.0 %" />
                  <Row l="Blend Mode" v="Normal" />
                  <p className={`m-0 pl-3 ${lbl} text-white`}>Time Remapping</p>
                  <Row l="Speed" v="100.00%" />
                </div>
              </div>
              <div className="relative min-w-0 flex-1 bg-[#161617]">
                <div className="flex h-[18px] items-center border-b border-black bg-[#1b1b1c] pl-3 text-[8.5px] text-[#b9b9b9]">Program: ClipForge sample sequence</div>
                <div className="absolute top-[24px] left-1/2 flex h-[200px] w-[112px] -translate-x-1/2 flex-col overflow-hidden bg-black">
                  <div className="relative min-h-0 flex-1">
                    <ClipVideo {...cv("ap-talk")} className="size-full" />
                  </div>
                  <div className="relative min-h-0 flex-1">
                    <ClipVideo {...cv("ap-portrait")} className="size-full" />
                  </div>
                  <span className="absolute inset-x-0 top-[96px] text-center text-[9px] leading-3 font-black text-white uppercase [text-shadow:0_1px_3px_#000]">
                    Stacked <span className="bg-[#ffe14a] px-0.5 text-black">clips</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Row 2: monitor controls */}
            <div className="relative h-[52px] border-b border-black bg-[#232325]">
              <span className="absolute top-2 left-[570px] font-mono text-[9px] text-[#4da3ff]">00:00:36:19</span>
              <span className="absolute top-2 left-[640px] text-[8.5px]">Fit</span>
              <span className="absolute top-2 right-[96px] font-mono text-[9px]">00:00:46:17</span>
              <span className="absolute top-[22px] right-[8px] left-[570px] h-px bg-white/15" />
              <div className="absolute top-[30px] left-[760px] flex items-center gap-3 text-[11px] text-[#d0d0d0]">
                {["◂◂", "❙◂", "▶", "▸❙", "▸▸"].map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>
            </div>

            {/* Row 3: project, tools, timeline */}
            <div className="flex h-[212px] bg-[#232325]">
              <div className="w-[205px] flex-none border-r border-black p-2">
                <p className="m-0 mb-1.5 text-[8.5px] text-white">Project: result_12</p>
                <div className="mb-2 h-[14px] rounded-sm bg-[#1b1b1c]" />
                <div className="grid grid-cols-2 gap-2">
                  {["podcast", "ap-desk"].map((n) => (
                    <div key={n} className="relative aspect-video overflow-hidden rounded-[2px]">
                      {/* eslint-disable-next-line @next/next/no-img-element -- plain file in /public */}
                      <img src={`/export-to-xml/posters/${n}.jpg`} alt="" className="size-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex w-[22px] flex-none flex-col items-center gap-2 border-r border-black pt-3 text-[9px] text-[#8a8a8a]">
                {["▸", "⇥", "✎", "⌖", "▭", "✋", "T"].map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>
              <div className="relative min-w-0 flex-1">
                <div className="flex h-[18px] items-center border-b border-black bg-[#1b1b1c] pl-3 text-[8.5px] text-white">ClipForge sample sequence</div>
                <span className="absolute top-[22px] left-3 font-mono text-[11px] text-[#4da3ff]">00:00:36:19</span>
                <div className="absolute top-[22px] right-[44px] left-[170px] flex justify-between font-mono text-[8px] text-[#7d7d7d]">
                  {["00:00:00", "00:00:15", "00:00:30", "00:00:45", "00:01:00", "00:01:15"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {[
                  { n: "V3", top: 44 },
                  { n: "V2", top: 66 },
                  { n: "V1", top: 88 },
                  { n: "A1", top: 118 },
                  { n: "A2", top: 150 },
                ].map((t) => (
                  <div key={t.n} className="absolute left-0 flex h-[20px] items-center gap-1 pl-2 text-[8px]" style={{ top: t.top }}>
                    <span className={t.n === "V1" || t.n === "A1" ? "rounded-[2px] bg-[#4da3ff] px-1 text-black" : "text-[#8a8a8a]"}>{t.n}</span>
                    <span className="size-[7px] rounded-full border border-[#8a8a8a]" />
                    <span className="size-[7px] rounded-[2px] border border-[#8a8a8a]" />
                  </div>
                ))}
                <div className="absolute top-[44px] right-[44px] left-[170px] bottom-0">
                  <div className="absolute top-0 right-0 left-0 h-[20px]">
                    {SEG.map((s, i) => (
                      <span key={s} className="absolute top-0 h-full rounded-[2px] bg-[#9b82e6]" style={{ left: `${s}%`, width: `${(SEG[i + 1] ?? 100) - s - 1}%` }} />
                    ))}
                  </div>
                  <div className="absolute top-[22px] h-[20px] w-[16%] rounded-[2px] bg-[#8a72dc] px-1 text-[8px] leading-[20px] text-white" style={{ left: "30%" }}>
                    Lower third
                  </div>
                  <div className="xv-run xv-grow absolute top-[22px] h-[20px] w-[22%] rounded-[2px] border border-white/70 bg-[#6aa0e8] px-1 text-[8px] leading-[18px] text-white" style={{ left: "47%" }}>
                    5.000.mp4
                  </div>
                  <div className="absolute top-[44px] right-0 left-0 flex h-[20px] gap-px">
                    {Array.from({ length: 9 }, (_, i) => (
                      <span key={i} className="relative flex-1 rounded-[2px] bg-[#6aa0e8] px-1 text-[8px] leading-[20px] text-white">
                        <span className="mr-1 inline-block size-1 rounded-full bg-[#7fe0a0]" />
                        {i === 0 ? "5.000.mp4" : "5.000"}
                      </span>
                    ))}
                  </div>
                  <div className="absolute top-[74px] right-0 left-0 flex h-[26px] items-center gap-[1px] overflow-hidden rounded-[2px] bg-[#27415e]">
                    {Array.from({ length: 120 }, (_, i) => (
                      <span key={i} className="flex-1 rounded-full bg-[#5ea0e0]" style={{ height: `${Math.round(18 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)) * 82)}%` }} />
                    ))}
                  </div>
                  <span className="absolute top-[-22px] bottom-0 left-[41%] w-px bg-[#4da3ff]" />
                  <div className="xv-run xv-cursor absolute top-[40px] left-[68%]">
                    <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true">
                      <path d="M1 1v14l4-3.500 2.800 5.500 2.400-1.200-2.700-5.300H13Z" fill="#fff" stroke="#000" strokeWidth="1" />
                    </svg>
                    <div className="absolute top-5 left-3 w-[104px] rounded-[3px] border border-black bg-[#2c2c2e] p-1.5 font-mono text-[7.5px] leading-[10px] text-[#d0d0d0] shadow-lg">
                      5.000.mp4
                      <br />
                      Start: 00:00:35:06
                      <br />
                      End: 00:00:38:20
                      <br />
                      Duration: 00:00:03:15
                    </div>
                  </div>
                </div>
                <div className="absolute top-[44px] right-0 bottom-0 flex w-[34px] justify-center gap-1 border-l border-black bg-[#1b1b1c] pt-1">
                  <span className="h-[150px] w-[3px] bg-[linear-gradient(#e24d4d,#e8c34a_25%,#59c46a_55%)] opacity-70" />
                  <span className="h-[150px] w-[3px] bg-[linear-gradient(#e24d4d,#e8c34a_25%,#59c46a_55%)] opacity-70" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
