import type { Dict } from "../types";
import { common } from "./common";
import { shell } from "./shell";
import { settings } from "./settings";
import { dashboard } from "./dashboard";
import { clips } from "./clips";
import { publish } from "./publish";

export const hi: Dict = { ...common, ...shell, ...settings, ...dashboard, ...clips, ...publish };
