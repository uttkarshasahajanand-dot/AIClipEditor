/** The languages the Studio can be shown in. `name` is how each one is written in its own language, so people can find theirs. */
export const LANGUAGES = [
  { code: "en", name: "English", locale: "en-US" },
  { code: "hi", name: "हिन्दी", locale: "hi-IN" },
  { code: "es", name: "Español", locale: "es-ES" },
  { code: "fr", name: "Français", locale: "fr-FR" },
  { code: "de", name: "Deutsch", locale: "de-DE" },
  { code: "pt", name: "Português", locale: "pt-BR" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

/** New accounts, signed-out visitors and anything without a saved choice use English. */
export const DEFAULT_LANG: Lang = "en";

export const isLang = (v: unknown): v is Lang => LANGUAGES.some((l) => l.code === v);

export const localeFor = (lang: Lang): string => LANGUAGES.find((l) => l.code === lang)?.locale ?? "en-US";
