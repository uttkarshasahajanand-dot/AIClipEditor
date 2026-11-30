"use client";

import { useRef, useState, type DragEvent, type ReactNode } from "react";
import { ACCEPT_ATTR, useStudio } from "./ProducerContext";

const Icon = ({ children, size = 16 }: { children: ReactNode; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const FilmIcon = ({ size }: { size?: number }) => (
  <Icon size={size}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M9 4v16M15 4v16M4 9h5M15 9h5M4 15h5M15 15h5" />
  </Icon>
);
const RefIcon = ({ size }: { size?: number }) => (
  <Icon size={size}>
    <rect x="8" y="8" width="12" height="12" rx="2.5" />
    <path d="M16 8V6.5A2.500 2.500 0 0 0 13.500 4h-7A2.500 2.500 0 0 0 4 6.500v7A2.500 2.500 0 0 0 6.500 16H8M12 12.500v3l2.500-1.500Z" />
  </Icon>
);
const UploadGlyph = () => (
  <Icon>
    <path d="M12 16V5m0 0-4 4m4-4 4 4M5 19h14" />
  </Icon>
);
const LinkGlyph = () => (
  <Icon>
    <path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" />
  </Icon>
);
const PresetGlyph = () => (
  <Icon>
    <rect x="4" y="4" width="7" height="7" rx="1.500" />
    <rect x="13" y="4" width="7" height="7" rx="1.500" />
    <rect x="4" y="13" width="7" height="7" rx="1.500" />
    <path d="M16.500 13v7M13 16.500h7" />
  </Icon>
);
const SparkGlyph = () => (
  <Icon size={18}>
    <path d="M12 4 13.600 9.400 19 11l-5.400 1.600L12 18l-1.600-5.400L5 11l5.400-1.600Z" />
  </Icon>
);
const AppleGlyph = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M16.400 12.600c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9-.7 0-1.900-.8-3.100-.8-1.600 0-3.100.9-3.900 2.400-1.700 2.900-.4 7.200 1.200 9.500.8 1.100 1.800 2.400 3 2.400 1.200 0 1.700-.8 3.100-.8s1.800.8 3.100.8c1.300 0 2.100-1.200 2.900-2.300.9-1.300 1.300-2.600 1.300-2.700-.1 0-2.700-1-2.700-4.100ZM14.100 5.800c.6-.8 1.100-1.900.9-3-1 0-2.100.6-2.800 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.200-.5 2.900-1.300Z" />
  </svg>
);
const ClaudeGlyph = () => (
  <span className="inline-flex size-[18px] items-center justify-center rounded-[5px] bg-[#d97757] text-white">
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M12 3l1.600 6.400L20 11l-6.400 1.600L12 19l-1.600-6.400L4 11l6.400-1.600Z" />
    </svg>
  </span>
);
const ChatGptGlyph = () => (
  <span className="inline-flex size-[18px] items-center justify-center rounded-full bg-white text-black">
    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="6.500" />
      <path d="M12 5.500v13M6.400 8.700l11.200 6.600M17.600 8.700 6.400 15.300" />
    </svg>
  </span>
);

const chipBtn =
  "inline-flex h-9.5 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] px-2.5 text-sm leading-[17px] font-medium text-white transition-colors duration-200 ease-[ease]";

function size(n: number) {
  return n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`;
}

/** Step 1: add raw footage. Drop a file, pick one, preview it, replace or remove it. */
function FootageCard() {
  const { footage, addFootage, removeFootage } = useStudio();
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDrag(false);
    addFootage(e.dataTransfer.files[0]);
  };

  return (
    <fieldset
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      className={`relative m-0 grid h-30 min-w-0 flex-1 basis-0 overflow-hidden rounded-2xl border-0 p-0 transition-[background-color,box-shadow] duration-200 max-md:flex-none ${
        drag ? "bg-white/15 ring-1 ring-white/40" : "bg-white/5 hover:bg-white/[0.08]"
      }`}
    >
      <legend className="sr-only">Add raw footage</legend>
      <input ref={inputRef} type="file" accept={ACCEPT_ATTR} hidden onChange={(e) => addFootage(e.target.files?.[0])} />
      {!footage ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 px-4 py-1.5 text-center text-white"
        >
          <FilmIcon size={18} />
          <span className="text-base leading-5 font-medium">Add raw footage</span>
          <span className="max-w-full truncate text-xs leading-[19px] text-white/50">
            Upload your talking-head video
          </span>
          <span className="sr-only">MP4, MOV or WebM. You can also drop a file here.</span>
        </button>
      ) : (
        <div className="flex min-w-0 items-center gap-3 p-3">
          <video src={footage.url} muted playsInline preload="metadata" aria-label="Uploaded footage preview" className="h-full max-h-24 w-[54px] flex-none rounded-lg bg-black object-cover" />
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
            <span className="max-w-full truncate text-sm leading-[17px] font-medium text-white" title={footage.name}>
              {footage.name}
            </span>
            <span className="text-[11px] leading-[14px] text-white/50">{size(footage.size)} · ready</span>
            <span className="flex gap-1.5">
              <button type="button" onClick={() => inputRef.current?.click()} className="h-7 cursor-pointer rounded-lg bg-white/10 px-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-white/20">
                Replace
              </button>
              <button type="button" onClick={removeFootage} className="h-7 cursor-pointer rounded-lg bg-white/10 px-2.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-white/20">
                Remove
              </button>
            </span>
          </div>
        </div>
      )}
    </fieldset>
  );
}

function OptionButton({ label, icon, grow, enabled, onClick }: { label: string; icon: ReactNode; grow?: boolean; enabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      tabIndex={enabled ? 0 : -1}
      onClick={onClick}
      className={`flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[0.06] px-2 text-xs leading-[15px] font-medium text-white transition-colors duration-200 ease-[ease] hover:bg-white/15 ${grow ? "flex-[2.2]" : "flex-1"}`}
    >
      {icon}
      <span className="truncate">{label}</span>
    </button>
  );
}

/** Step 2: optional reference. Its options appear on hover, focus or tap, as on the reference. */
function ReferenceCard({ onPickPreset }: { onPickPreset: () => void }) {
  const { reference, removeReference, setLinkReference, addReferenceFile } = useStudio();
  const inputRef = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(false);
  const [pasting, setPasting] = useState(false);
  const [url, setUrl] = useState("");

  const showOptions = (active || pasting) && !reference;
  const openPicker = () => inputRef.current?.click();
  const startPasting = () => setPasting(true);

  return (
    <fieldset
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setActive(false);
      }}
      style={{ flexGrow: showOptions ? 2.3 : 1 }}
      className="relative m-0 grid h-30 min-w-0 basis-0 overflow-hidden rounded-2xl border-0 bg-white/5 p-0 transition-[flex-grow,background-color] duration-300 ease-[cubic-bezier(.25,1,.5,1)] hover:bg-white/[0.08] max-md:!flex-none"
    >
      <legend className="sr-only">(Optional) Add a reference</legend>
      <input ref={inputRef} type="file" accept="video/*" hidden onChange={(e) => addReferenceFile(e.target.files?.[0])} />

      {reference ? (
        <div className="flex min-w-0 flex-col items-center justify-center gap-2 p-3 text-center">
          <span className="text-[11px] leading-[14px] text-white/50">Reference</span>
          <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 py-1 pr-1 pl-3 text-sm leading-[17px] font-medium text-white">
            <span className="truncate">{reference.label}</span>
            <button type="button" aria-label="Remove reference" onClick={removeReference} className="grid size-6 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/25">
              ×
            </button>
          </span>
        </div>
      ) : pasting ? (
        <form
          className="flex min-w-0 items-center gap-2 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (setLinkReference(url)) {
              setPasting(false);
              setUrl("");
            }
          }}
        >
          <label htmlFor="producer-ref-link" className="sr-only">
            Reference video link
          </label>
          <input
            id="producer-ref-link"
            autoFocus
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a YouTube, TikTok or Instagram link"
            className="h-9.5 min-w-0 flex-1 rounded-[10px] bg-black/30 px-3 text-sm text-white placeholder:text-white/40 focus:ring-1 focus:ring-white/30 focus:outline-none"
          />
          <button type="submit" className={`${chipBtn} bg-white !text-black hover:bg-[#e0e0e0]`}>
            Add
          </button>
          <button type="button" onClick={() => setPasting(false)} className={`${chipBtn} bg-white/10 hover:bg-white/20`}>
            Cancel
          </button>
        </form>
      ) : (
        <div className="relative grid min-w-0">
          <button
            type="button"
            onClick={() => setActive(true)}
            tabIndex={showOptions ? -1 : 0}
            aria-hidden={showOptions}
            className={`col-start-1 row-start-1 flex min-w-0 cursor-pointer flex-col items-center justify-center gap-1 px-4 py-1.5 text-center text-white transition-opacity duration-200 ${showOptions ? "pointer-events-none opacity-0" : "opacity-100"}`}
          >
            <RefIcon size={18} />
            <span className="text-base leading-5 font-medium">(Optional) Add a reference</span>
            <span className="max-w-full truncate text-xs leading-[19px] text-white/50">
              Show AI Producer the style you&apos;d like to recreate
            </span>
          </button>
          <div className={`col-start-1 row-start-1 flex min-w-0 items-stretch gap-1 p-1.5 transition-opacity duration-200 ${showOptions ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <OptionButton label="Pick a style preset" icon={<PresetGlyph />} grow enabled={showOptions} onClick={onPickPreset} />
            <OptionButton label="Paste a link" icon={<LinkGlyph />} enabled={showOptions} onClick={startPasting} />
            <OptionButton label="Upload" icon={<UploadGlyph />} enabled={showOptions} onClick={openPicker} />
          </div>
        </div>
      )}
    </fieldset>
  );
}

/**
 * Hero, measured on the reference at 1440px: 64px above a 182x30 badge, a 36px
 * headline, a 16px subtitle, then a 760px panel (50% grey, 24px radius, 12px
 * padding) holding the two 120px cards and the plugin row, and under it a link
 * and a download button. The three steps live in the panel: add footage, add an
 * optional reference, then open the project in Claude or ChatGPT.
 * This is a front-end demonstration: nothing is uploaded or edited.
 */
export function ProducerHero({ onPickPreset }: { onPickPreset: () => void }) {
  const { footage, plugin, setPlugin, send, notice, say } = useStudio();
  const name = plugin === "claude" ? "Claude" : "ChatGPT";

  return (
    <section aria-labelledby="producer-title" className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 px-4 pt-10 pb-8 min-[768px]:px-10 min-[768px]:pt-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="pb-1">
          <span className="inline-flex rounded-full bg-[linear-gradient(135deg,#6a6a6a,#2c2c2c_35%,#555_60%,#2c2c2c)] p-[1.5px]">
            <span className="inline-flex h-[27px] items-center rounded-full bg-[#272727] px-2.5 text-sm leading-[18px] font-medium tracking-[0.1px] whitespace-nowrap text-white">
              AI Producer by ClipForge
            </span>
          </span>
        </div>
        <h1 id="producer-title" className="m-0 text-balance text-[36px] leading-[39.6px] font-semibold tracking-[-1.08px] text-white">
          Edit videos for free by chatting with AI
        </h1>
        <p className="m-0 max-w-[585px] text-balance text-base leading-5 font-medium text-white/50">
          Drop in raw footage, add a reference, and get a publish-ready video in minutes.
        </p>
      </div>

      <div id="producer-panel" className="relative flex w-full max-w-[760px] flex-col gap-4 rounded-3xl bg-[#444]/50 p-3 backdrop-blur-[20px]">
        <div className="flex gap-2 max-md:flex-col">
          <FootageCard />
          <ReferenceCard onPickPreset={onPickPreset} />
        </div>

        <div className="flex items-center gap-3 max-md:flex-col max-md:items-stretch">
          <fieldset className="m-0 flex min-w-0 flex-1 items-center gap-2 border-0 p-0 max-md:w-full">
            <legend className="sr-only">Open the project in</legend>
            {(
              [
                ["claude", "Claude Plugin", <ClaudeGlyph key="c" />],
                ["chatgpt", "ChatGPT Plugin", <ChatGptGlyph key="g" />],
              ] as const
            ).map(([id, label, glyph]) => (
              <button
                key={id}
                type="button"
                aria-pressed={plugin === id}
                onClick={() => setPlugin(id)}
                className={`flex h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-transparent px-2.5 text-sm leading-[17px] font-medium text-white transition-colors duration-200 ease-[ease] max-md:flex-1 max-md:justify-center ${
                  plugin === id ? "bg-white/10" : "hover:bg-white/[0.06]"
                }`}
              >
                {glyph}
                {label}
              </button>
            ))}
          </fieldset>
          <button
            type="button"
            onClick={send}
            aria-disabled={!footage}
            title={footage ? `Send & Start in ${name}` : "Add raw footage first"}
            className={`relative inline-flex h-[38px] flex-none items-center justify-center gap-2 rounded-[10px] px-2.5 text-sm leading-[17px] font-medium transition-colors duration-200 max-md:w-full ${
              footage ? "cursor-pointer bg-white text-black hover:bg-[#e0e0e0]" : "cursor-not-allowed bg-white/10 text-white/40"
            } md:w-[38px]`}
          >
            <SparkGlyph />
            <span className="md:sr-only">Send &amp; Start in {name}</span>
          </button>
        </div>
        <p className="m-0 px-1 text-xs leading-[18px] text-white/40">
          Step 3: send your footage to the AI editing workflow, then describe the edit you want in chat.
        </p>
      </div>

      {notice && (
        <p
          role={notice.tone === "error" ? "alert" : "status"}
          className={`m-0 max-w-[560px] rounded-lg px-3 py-2 text-center text-sm leading-5 ${
            notice.tone === "error" ? "bg-[#e2e3e7] text-[#0e1015]" : "bg-white/10 text-white/80"
          }`}
        >
          {notice.text}
        </p>
      )}

      <nav aria-label="Get started" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-0.5 max-[389px]:gap-x-4">
        <a
          href="#producer-panel"
          className="rounded-sm text-base leading-5 font-medium whitespace-nowrap text-white/50 transition-colors duration-200 ease-[ease] hover:text-white"
        >
          Start editing in your browser
        </a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            say("info", "The desktop app is not available in this preview yet.");
          }}
          className="inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-white/10 px-3 text-sm leading-[17px] font-medium text-white transition-colors duration-200 ease-[ease] hover:bg-white/20"
        >
          <AppleGlyph />
          Download for Mac
        </a>
      </nav>
    </section>
  );
}
