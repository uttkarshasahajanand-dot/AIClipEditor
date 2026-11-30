"use client";

import { useState } from "react";
import { sampleClips } from "@/lib/studio/mock";
import type { Clip } from "@/lib/studio/types";

/** The Studio's sample clips (bundled stock footage), created once per page. */
export const useSampleClips = (): Clip[] => useState(() => sampleClips())[0];
