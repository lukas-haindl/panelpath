import {
  characters,
  comicCatalog,
  storyArcs,
  teams,
} from "./fictional-catalog.ts";
import type { ReadingGuide, ReadingGuideEntry } from "./reading-guide.ts";

export const LOCAL_DRAFT_KEY = "panelpath.reading-guide-draft";
export const LOCAL_DRAFT_VERSION = 1;
export const draftLimits = {
  title: 200,
  description: 10000,
  notes: 5000,
} as const;

const knownIssues = new Set(comicCatalog.map((issue) => issue.id));
const knownCharacters = new Set(characters.map((character) => character.id));
const knownTeams = new Set(teams.map((team) => team.id));
const knownArcs = new Set(storyArcs.map((arc) => arc.id));

export interface DraftStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

type DraftReadResult =
  | { kind: "empty" | "invalid" | "obsolete" }
  | { kind: "restored"; guide: ReadingGuide };

export interface LocalDraftSnapshot {
  readonly guide: ReadingGuide;
  readonly status: "loading" | "ready" | "saved" | "session-only";
  readonly notice:
    | "none"
    | "restored"
    | "invalid"
    | "obsolete"
    | "discarded"
    | "discard-failed";
}

function emptyGuide(): ReadingGuide {
  return { title: "", description: "", entries: [] };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.length <= limit;
}

function readTags(
  value: unknown,
  knownIds: ReadonlySet<string>,
): string[] | null {
  if (!Array.isArray(value) || value.length > knownIds.size) return null;
  const tags: string[] = [];
  for (const id of value) {
    if (typeof id !== "string" || !knownIds.has(id) || tags.includes(id))
      return null;
    tags.push(id);
  }
  return tags;
}

function readGuide(value: unknown): ReadingGuide | null {
  if (!isRecord(value)) return null;
  const { title, description, entries } = value;
  if (
    !isText(title, draftLimits.title) ||
    !isText(description, draftLimits.description) ||
    !Array.isArray(entries) ||
    entries.length > knownIssues.size
  )
    return null;

  const result: ReadingGuideEntry[] = [];
  const seenIssues = new Set<string>();
  for (const entry of entries) {
    if (!isRecord(entry)) return null;
    const { issueId, notes, relevance } = entry;
    if (
      typeof issueId !== "string" ||
      !knownIssues.has(issueId) ||
      seenIssues.has(issueId) ||
      !isText(notes, draftLimits.notes) ||
      (relevance !== "essential" && relevance !== "optional")
    )
      return null;
    const characterIds = readTags(entry.characterIds, knownCharacters);
    const teamIds = readTags(entry.teamIds, knownTeams);
    const storyArcIds = readTags(entry.storyArcIds, knownArcs);
    if (!characterIds || !teamIds || !storyArcIds) return null;
    result.push({
      issueId,
      notes,
      relevance,
      characterIds,
      teamIds,
      storyArcIds,
    });
    seenIssues.add(issueId);
  }
  return { title, description, entries: result };
}

/** Treat browser storage as untrusted; reconstruct only supported fields. */
export function readLocalDraft(raw: string | null): DraftReadResult {
  if (raw === null) return { kind: "empty" };
  if (raw.length > 1000000) return { kind: "invalid" };
  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value)) return { kind: "invalid" };
    if (
      typeof value.version === "number" &&
      value.version !== LOCAL_DRAFT_VERSION
    )
      return { kind: "obsolete" };
    if (value.version !== LOCAL_DRAFT_VERSION) return { kind: "invalid" };
    const guide = readGuide(value.guide);
    return guide ? { kind: "restored", guide } : { kind: "invalid" };
  } catch {
    return { kind: "invalid" };
  }
}

/** Storage is accessed only when React subscribes after hydration, never during render. */
export function createLocalDraftStore(getStorage: () => DraftStorage) {
  const initial: LocalDraftSnapshot = {
    guide: emptyGuide(),
    status: "loading",
    notice: "none",
  };
  let snapshot = initial;
  let loaded = false;
  let storage: DraftStorage | undefined;
  const listeners = new Set<() => void>();

  function publish(next: LocalDraftSnapshot) {
    snapshot = next;
    for (const listener of listeners) listener();
  }

  function load() {
    loaded = true;
    try {
      storage = getStorage();
      const result = readLocalDraft(storage.getItem(LOCAL_DRAFT_KEY));
      publish({
        guide: result.kind === "restored" ? result.guide : emptyGuide(),
        status: result.kind === "restored" ? "saved" : "ready",
        notice: result.kind === "empty" ? "none" : result.kind,
      });
    } catch {
      publish({ guide: emptyGuide(), status: "session-only", notice: "none" });
    }
  }

  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      if (!loaded) load();
      return () => {
        listeners.delete(listener);
      };
    },
    updateGuide: (update: (guide: ReadingGuide) => ReadingGuide) => {
      // Ignore writes until the existing draft has been read successfully or recovered.
      if (!loaded) return;
      const guide = update(snapshot.guide);
      if (guide === snapshot.guide) return;
      try {
        if (!storage) throw new Error("Storage unavailable");
        storage.setItem(
          LOCAL_DRAFT_KEY,
          JSON.stringify({ version: LOCAL_DRAFT_VERSION, guide }),
        );
        publish({ guide, status: "saved", notice: "none" });
      } catch {
        publish({ guide, status: "session-only", notice: "none" });
      }
    },
    discardDraft: () => {
      if (!loaded) return false;
      try {
        if (!storage) throw new Error("Storage unavailable");
        storage.removeItem(LOCAL_DRAFT_KEY);
        publish({ guide: emptyGuide(), status: "ready", notice: "discarded" });
        return true;
      } catch {
        // Keep the current work when the saved copy could not be removed.
        publish({
          ...snapshot,
          status: "session-only",
          notice: "discard-failed",
        });
        return false;
      }
    },
  };
}
