"use client";

import { useSyncExternalStore } from "react";
import { createPreferencesStore } from "@/lib/app-preferences";

const store = createPreferencesStore(() => window.localStorage);

export function useAppPreferences() {
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  return { ...snapshot, update: store.update };
}
