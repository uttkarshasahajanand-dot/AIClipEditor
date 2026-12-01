import type { MessageKey } from "./en";

/** A translation file may hold any subset of the English keys; a missing key falls back to English. */
export type Dict = Partial<Record<MessageKey, string>>;
