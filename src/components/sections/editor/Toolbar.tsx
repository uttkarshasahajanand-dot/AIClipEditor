"use client";

import type { ReactNode } from "react";
import {
  CaptionsIcon,
  CropIcon,
  RedoIcon,
  SplitIcon,
  TrimIcon,
  UndoIcon,
  WaveformIcon,
} from "@/components/ui/icons";
import type { Tool } from "./model";

const tools: { id: Tool; label: string; icon: ReactNode }[] = [
  { id: "trim", label: "Trim", icon: <TrimIcon /> },
  { id: "split", label: "Split", icon: <SplitIcon /> },
  { id: "crop", label: "Crop", icon: <CropIcon width={18} height={18} /> },
  { id: "captions", label: "Captions", icon: <CaptionsIcon width={18} height={18} /> },
  { id: "audio", label: "Audio", icon: <WaveformIcon width={18} height={18} /> },
];

type ToolbarProps = {
  tool: Tool;
  onTool: (tool: Tool) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
};

const historyButton =
  "inline-flex size-9 items-center justify-center rounded-lg text-white/75 sm:size-10 transition-colors duration-200 hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-30";

export function Toolbar({ tool, onTool, canUndo, canRedo, onUndo, onRedo }: ToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label="Editing tools"
      className="flex flex-wrap items-center gap-1 rounded-xl bg-black/40 p-1.5 ring-1 ring-white/10 sm:gap-1.5"
    >
      <button type="button" aria-label="Undo" disabled={!canUndo} onClick={onUndo} className={historyButton}>
        <UndoIcon />
      </button>
      <button type="button" aria-label="Redo" disabled={!canRedo} onClick={onRedo} className={historyButton}>
        <RedoIcon />
      </button>
      <span aria-hidden="true" className="mx-1 h-6 w-px bg-white/15" />
      {tools.map((item) => {
        const active = item.id === tool;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            aria-label={item.label}
            onClick={() => onTool(item.id)}
            className={`inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-[14px] sm:h-10 sm:px-3 font-medium transition-[background-color,color,box-shadow] duration-200 ${
              active
                ? "bg-accent text-white shadow-[0_0_18px_rgb(103_35_255/0.55)]"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.icon}
            <span className="max-sm:sr-only">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
