"use client";

import { useState, useSyncExternalStore } from "react";

import { createLocalDraftStore } from "@/lib/local-draft";

export function useLocalDraft() {
  const [store] = useState(() =>
    createLocalDraftStore(() => window.localStorage),
  );
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  return {
    ...snapshot,
    setGuide: store.updateGuide,
    discardDraft: store.discardDraft,
  };
}
