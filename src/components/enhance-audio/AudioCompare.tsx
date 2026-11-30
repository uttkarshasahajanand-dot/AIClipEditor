"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Wave, AudSection, Eyebrow, audioUrl, eaPoster, usePeaks, waveIcon } from "./Aud";

type Mode = "original" | "enhanced";

/**
 * The reference's Original / Enhanced player. One silent clip plays with two
 * real audio files kept in step with it: a narration with synthetic noise
 * added, and the same narration clean. The toggle only changes which file you
 * hear and which real waveform is drawn. The "enhanced" sound is the noise-free
 * source, not the output of an AI model, and the page says so.
 */
export function AudioCompare() {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const audios = useRef<Record<Mode, HTMLAudioElement | null>>({ original: null, enhanced: null });
  const [mode, setMode] = useState<Mode>("enhanced");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const peaks = { original: usePeaks(audioUrl("original")), enhanced: usePeaks(audioUrl("enhanced")) };

  const pauseAll = useCallback(() => {
    video.current?.pause();
    audios.current.original?.pause();
    audios.current.enhanced?.pause();
    setPlaying(false);
  }, []);

  const toggle = useCallback(async () => {
    const v = video.current;
    if (!v) return;
    if (!v.paused) return pauseAll();
    try {
      await v.play();
      const t = v.currentTime;
      for (const a of Object.values(audios.current)) {
        if (!a) continue;
        a.currentTime = t;
        void a.play().catch(() => undefined);
      }
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, [pauseAll]);

  // which file is audible
  useEffect(() => {
    const { original, enhanced } = audios.current;
    if (original) original.muted = muted || mode !== "original";
    if (enhanced) enhanced.muted = muted || mode !== "enhanced";
  }, [mode, muted]);

  // keep the audio in step with the video and track progress
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const onTime = () => {
      // the demonstration sound is shorter than the clip: loop the pair at the sound's length
      const len = audios.current.enhanced?.duration;
      if (len && v.currentTime >= len - 0.05) v.currentTime = 0;
      setProgress(len ? Math.min(1, v.currentTime / len) : v.duration ? v.currentTime / v.duration : 0);
      for (const a of Object.values(audios.current)) if (a && Math.abs(a.currentTime - v.currentTime) > 0.35) a.currentTime = v.currentTime;
    };
    const onEnd = () => {
      v.currentTime = 0;
      void v.play();
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
    };
  }, []);

  // pause when scrolled away
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && pauseAll(), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [pauseAll]);

  const seek = (p: number) => {
    const v = video.current;
    if (!v || !v.duration) return;
    v.currentTime = p * (audios.current.enhanced?.duration || v.duration);
    for (const a of Object.values(audios.current)) if (a) a.currentTime = v.currentTime;
    setProgress(p);
  };

  const pill = (m: Mode, label: string) => (
    <button type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={`h-[44px] cursor-pointer rounded-full px-[26px] text-[15px] leading-5 font-medium transition-colors duration-300 max-[480px]:h-9 max-[480px]:px-4 max-[480px]:text-[13px] ${mode === m ? "bg-white/90 text-black" : "text-white/70 hover:text-white"}`}>
      {label}
    </button>
  );

  return (
    <AudSection id="ea-sharpen" className="min-[768px]:pb-[130px]" eyebrow={<Eyebrow icon={waveIcon}>Speech enhancement</Eyebrow>} title="The easiest way to sharpen your audio" text="Speech enhancement isolates the speaker vocals and removes any background sound, including music and overlapping voices, allowing you to have crisp audio every single time.">
      <div className="relative mx-auto w-full max-w-[800px]">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[3%] -top-[3%] -bottom-[8%] rounded-[40px] bg-[radial-gradient(ellipse_at_50%_55%,rgb(120_150_110/0.35),transparent_70%)] motion-safe:animate-[ea-glow_6s_ease-in-out_infinite]" />
        <div ref={frame} className="relative rounded-[28px] border border-white/10 bg-[#0a0a0a] p-[14px] shadow-[0_30px_80px_rgb(0_0_0/0.6)] max-[480px]:p-2">
          <div className="relative aspect-[772/396] overflow-hidden rounded-[20px] bg-black max-[480px]:aspect-[4/3]">
            <video ref={video} src="/enhance-audio/videos/wall-vlog.mp4" poster={eaPoster("wall-vlog")} muted playsInline loop preload="metadata" className="size-full object-cover" />
            <audio ref={(el) => { audios.current.original = el; }} src={audioUrl("original")} preload="auto" loop />
            <audio ref={(el) => { audios.current.enhanced = el; }} src={audioUrl("enhanced")} preload="auto" loop />
            <div className="absolute top-4 left-4 flex rounded-full bg-black/45 p-1 backdrop-blur-md max-[480px]:top-2 max-[480px]:left-2" role="radiogroup" aria-label="Which audio to hear">
              {pill("original", "Original")}
              {pill("enhanced", "Enhanced")}
            </div>
            <button type="button" onClick={() => setMuted((m) => !m)} aria-pressed={muted} aria-label={muted ? "Unmute" : "Mute"} className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full bg-black/45 text-white backdrop-blur-md hover:bg-black/65 max-[480px]:top-2 max-[480px]:right-2">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9ZM17 9l4 6M21 9l-4 6" className={muted ? "" : "hidden"} /><path d="M4 9v6h4l5 4V5L8 9Z" className={muted ? "hidden" : ""} /><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12" className={muted ? "hidden" : ""} /></svg>
            </button>
            <button type="button" onClick={() => void toggle()} aria-label={playing ? "Pause" : `Play the ${mode} sample`} className="absolute top-[calc(50%-30px)] left-[calc(50%-30px)] grid size-[60px] cursor-pointer place-items-center rounded-full bg-black/40 text-white backdrop-blur-md transition-transform hover:scale-105">
              {playing ? <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /></svg> : <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 4.500 19 12 8 19.500Z" /></svg>}
            </button>
            <button type="button" aria-label="Seek" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); seek((e.clientX - r.left) / r.width); }} className="absolute inset-x-0 bottom-0 h-[34%] cursor-pointer bg-gradient-to-t from-black/60 to-transparent px-4 pb-4 max-[480px]:px-2 max-[480px]:pb-2">
              <span key={mode} className="animate-fade-in block size-full motion-reduce:animate-none">
                <Wave peaks={peaks[mode]} progress={progress} className="size-full pt-6" restClass={mode === "enhanced" ? "bg-white/85" : "bg-white/45"} />
              </span>
            </button>
          </div>
        </div>
        <p className="m-0 mt-5 text-center text-xs leading-4 text-white/40" role="status">
          {mode === "original" ? "Playing the original: a synthesised voice with added fan, traffic and wind noise." : "Playing the enhanced sample: the same voice without the noise."} Demonstration audio: no AI model processed it.
        </p>
      </div>
    </AudSection>
  );
}
