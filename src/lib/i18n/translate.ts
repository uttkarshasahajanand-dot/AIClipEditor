import type { Lang } from "./config";
import { DICTIONARIES, en, type MessageKey } from "./messages";

export type Params = Record<string, string | number>;

const fill = (text: string, params?: Params) =>
  params ? text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in params ? String(params[name]) : whole)) : text;

/**
 * Looks a key up in the chosen language and falls back to English when that language has no entry. `{name}` style
 * placeholders are filled from `params`. Text the app does not own (names, titles, captions, URLs, emails) never goes
 * through here.
 */
export function translate(lang: Lang, key: MessageKey, params?: Params): string {
  return fill(DICTIONARIES[lang][key] ?? en[key] ?? key, params);
}

/** Plural helper: uses `${key}.one` when count is 1 and `${key}.other` otherwise, with {count} filled in. */
export function translatePlural(lang: Lang, key: string, count: number, params?: Params): string {
  const k = `${key}.${count === 1 ? "one" : "other"}` as MessageKey;
  return translate(lang, k, { count, ...params });
}

let reverse: Map<string, MessageKey> | null = null;

/**
 * Translates a message that arrives as ready-made English text, such as an error from one of our APIs. It finds the
 * English entry with exactly that text and returns it in the chosen language. Anything unknown comes back unchanged.
 */
export function translateMessage(lang: Lang, message: string): string {
  if (lang === "en") return message;
  if (!reverse) reverse = new Map((Object.entries(en) as [MessageKey, string][]).map(([k, v]) => [v, k]));
  const key = reverse.get(message);
  return key ? translate(lang, key) : message;
}
