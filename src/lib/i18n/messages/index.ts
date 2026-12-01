import type { Lang } from "../config";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { hi } from "./hi";
import { pt } from "./pt";
import type { Dict } from "./types";

export { en } from "./en";
export type { MessageKey } from "./en";

export const DICTIONARIES: Record<Lang, Dict> = { en, hi, es, fr, de, pt };
