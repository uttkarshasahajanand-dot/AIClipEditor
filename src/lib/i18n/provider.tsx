"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { setLanguageWithApi, useAuth, type ProfileResult } from "@/lib/auth";
import { DEFAULT_LANG, LANGUAGES, isLang, localeFor, type Lang } from "./config";
import type { MessageKey } from "./messages";
import { translate, translateMessage, translatePlural, type Params } from "./translate";

export type I18n = {
  /** The language in use. */
  lang: Lang;
  /** A BCP 47 locale for dates and numbers, such as "hi-IN". */
  locale: string;
  /** Translate a key. Falls back to English when the chosen language has no entry. */
  t: (key: MessageKey, params?: Params) => string;
  /** Translate a plural: uses `${key}.one` for 1 and `${key}.other` otherwise, filling {count}. */
  tp: (key: string, count: number, params?: Params) => string;
  /** Translate an English message that arrives as plain text (for example an API error). Unknown text is returned as is. */
  tm: (message: string) => string;
  /** Switch language now and save it to the signed-in account. Resolves with the save result. */
  setLang: (lang: Lang) => Promise<ProfileResult>;
  languages: typeof LANGUAGES;
};

const make = (lang: Lang, setLang: I18n["setLang"]): I18n => ({
  lang,
  locale: localeFor(lang),
  t: (key, params) => translate(lang, key, params),
  tp: (key, count, params) => translatePlural(lang, key, count, params),
  tm: (message) => translateMessage(lang, message),
  setLang,
  languages: LANGUAGES,
});

// Outside the provider (public pages that reuse a Studio piece) everything simply reads in English.
const fallback = make(DEFAULT_LANG, async () => ({ ok: false, error: "Please log in again." }));
const Ctx = createContext<I18n>(fallback);

/**
 * Gives the Studio its language. It is read from the signed-in user's own saved preference (their MongoDB record, via
 * the same authenticated mirror the rest of the Studio uses), so each account has its own language. The Studio shows a
 * spinner until that account has loaded, so the screen never flashes the wrong language first.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const saved = user?.preferences?.language;
  const lang: Lang = isLang(saved) ? saved : DEFAULT_LANG;

  const value = useMemo(() => make(lang, (next) => setLanguageWithApi(next)), [lang]);

  // Screen readers and the browser's own tools read the page language from <html lang>.
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = DEFAULT_LANG; };
  }, [lang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** `const { t } = useT();` then `t("nav.home")`. */
export const useT = () => useContext(Ctx);
