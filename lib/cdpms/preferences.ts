// lib/cdpms/preferences.ts
"use client";

import { useCallback, useEffect, useState } from "react";

const PREFIX = "cdpms:";

/**
 * A preference object persisted in localStorage.
 * TODO: store per-user preferences in your database and load them from the session.
 */
export function useLocalPreference<T extends Record<string, unknown>>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw) setValue({ ...initial, ...JSON.parse(raw) });
    } catch {
      /* storage unavailable: keep defaults */
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
  }, [key, value, ready]);

  const update = useCallback((patch: Partial<T>) => setValue((prev) => ({ ...prev, ...patch })), []);

  return [value, update, ready] as const;
}

export function applyDensity(density: string) {
  document.documentElement.dataset.density = density;
}

/** shadcn's SidebarProvider reads this cookie in your layout to set its default state. */
export function setSidebarCookie(expanded: boolean) {
  document.cookie = `sidebar_state=${expanded}; path=/; max-age=31536000`;
}
