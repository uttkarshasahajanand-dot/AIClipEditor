import { common } from "./common";
import { shell } from "./shell";
import { settings } from "./settings";
import { dashboard } from "./dashboard";
import { clips } from "./clips";
import { publish } from "./publish";

/** The English source strings. Every other language is checked against these keys. */
export const en = { ...common, ...shell, ...settings, ...dashboard, ...clips, ...publish } as const;
export type MessageKey = keyof typeof en;
