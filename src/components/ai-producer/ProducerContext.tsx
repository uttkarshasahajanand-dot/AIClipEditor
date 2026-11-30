"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { recordVideo } from "@/lib/producer-store";
import type { StyleDef } from "./styles-data";

export type Footage = { name: string; size: number; url: string };
export type Reference =
  | { kind: "preset"; label: string; styleId: string }
  | { kind: "link"; label: string }
  | { kind: "upload"; label: string };
export type Plugin = "claude" | "chatgpt";

export const ACCEPTED = ["video/mp4", "video/quicktime", "video/webm"];
export const ACCEPT_ATTR = "video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm";
const MAX_MB = 500;

type Studio = {
  footage: Footage | null;
  reference: Reference | null;
  plugin: Plugin;
  prompt: string;
  notice: { tone: "error" | "info"; text: string } | null;
  setPlugin: (p: Plugin) => void;
  setPrompt: (v: string) => void;
  addFootage: (file: File | undefined) => void;
  removeFootage: () => void;
  selectStyle: (s: StyleDef | null) => void;
  setLinkReference: (url: string) => boolean;
  addReferenceFile: (file: File | undefined) => void;
  removeReference: () => void;
  send: () => void;
  say: (tone: "error" | "info", text: string) => void;
};

const Ctx = createContext<Studio | null>(null);

export function useStudio(): Studio {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStudio must be used inside ProducerStudio");
  return v;
}

function isSupportedUrl(value: string): boolean {
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    return /(^|\.)(youtube\.com|youtu\.be|tiktok\.com|instagram\.com)$/i.test(u.hostname);
  } catch {
    return false;
  }
}

/**
 * State shared by the hero panel, the gallery and the floating composer.
 * Everything here is a front-end demonstration: files stay in the browser
 * and nothing is sent anywhere.
 */
export function ProducerStudio({ children }: { children: ReactNode }) {
  const [footage, setFootage] = useState<Footage | null>(null);
  const [reference, setReference] = useState<Reference | null>(null);
  const [plugin, setPlugin] = useState<Plugin>("claude");
  const [prompt, setPrompt] = useState("");
  const [notice, setNotice] = useState<Studio["notice"]>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const say = useCallback((tone: "error" | "info", text: string) => setNotice({ tone, text }), []);

  const addFootage = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const okType = ACCEPTED.includes(file.type) || /\.(mp4|mov|webm)$/i.test(file.name);
      if (!okType) return say("error", "Please choose an MP4, MOV or WebM video.");
      if (file.size > MAX_MB * 1024 * 1024) return say("error", `That file is over ${MAX_MB} MB.`);
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(file);
      urlRef.current = url;
      setFootage({ name: file.name, size: file.size, url });
      recordVideo({ name: file.name, size: file.size });
      setNotice(null);
    },
    [say],
  );

  const removeFootage = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setFootage(null);
  }, []);

  const value = useMemo<Studio>(
    () => ({
      footage,
      reference,
      plugin,
      prompt,
      notice,
      setPlugin,
      setPrompt,
      addFootage,
      removeFootage,
      selectStyle: (s) => {
        setReference(s ? { kind: "preset", label: s.name, styleId: s.id } : null);
        if (s) setNotice(null);
      },
      setLinkReference: (url) => {
        const v = url.trim();
        if (!isSupportedUrl(v)) {
          say("error", "Paste a YouTube, TikTok or Instagram video link.");
          return false;
        }
        setReference({ kind: "link", label: v.replace(/^https?:\/\//, "").slice(0, 40) });
        setNotice(null);
        return true;
      },
      addReferenceFile: (file) => {
        if (!file) return;
        if (!file.type.startsWith("video/")) return say("error", "Please choose a video file as the reference.");
        setReference({ kind: "upload", label: file.name });
        setNotice(null);
      },
      removeReference: () => setReference(null),
      send: () => {
        if (!footage) return say("error", "Add raw footage first.");
        say(
          "info",
          `Demo only: ClipForge has no AI editing backend yet, so nothing was sent to ${
            plugin === "claude" ? "Claude" : "ChatGPT"
          }. Your footage stays in this browser tab.`,
        );
      },
      say,
    }),
    [footage, reference, plugin, prompt, notice, addFootage, removeFootage, say],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
