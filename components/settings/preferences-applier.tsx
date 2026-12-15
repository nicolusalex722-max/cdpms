// components/settings/preferences-applier.tsx
"use client";

import { useEffect } from "react";
import { applyDensity } from "@/lib/cdpms/preferences";

/** Add once to the root layout so saved display preferences apply on every page. */
export function PreferencesApplier() {
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cdpms:appearance");
      if (raw) applyDensity(JSON.parse(raw).density ?? "comfortable");
    } catch {
      /* ignore */
    }
  }, []);

  return null;
}
