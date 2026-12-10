import {
  mockGuides,
  mockInterests,
  mockProfiles,
  mockReaderProfile,
} from "./mock-catalog.ts";
import type { DraftStorage } from "./local-draft.ts";

export const PREFERENCES_KEY = "panelpath.app-preferences";
export interface AppPreferences {
  readonly onboarded: boolean;
  readonly interests: readonly string[];
  readonly profile: { readonly name: string; readonly handle: string };
  readonly progress: Readonly<Record<string, number>>;
  readonly followingGuideIds: readonly string[];
  readonly followingProfileIds: readonly string[];
}
export const initialPreferences: AppPreferences = {
  onboarded: false,
  interests: [],
  profile: { name: mockReaderProfile.name, handle: mockReaderProfile.handle },
  progress: {
    "mock-spider-man": 64,
    "mock-x-men": 31,
    "mock-midnight-sons": 12,
  },
  followingGuideIds: mockGuides.slice(0, 8).map((guide) => guide.id),
  followingProfileIds: mockProfiles.map((profile) => profile.id),
};

const interestIds = new Set(mockInterests.map((interest) => interest.id));
const guideIds = new Set(mockGuides.map((guide) => guide.id));
const profileIds = new Set<string>(mockProfiles.map((profile) => profile.id));
function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function ids(value: unknown, known: ReadonlySet<string>): string[] | null {
  if (!Array.isArray(value) || value.length > known.size) return null;
  const result: string[] = [];
  for (const id of value) {
    if (typeof id !== "string" || !known.has(id) || result.includes(id))
      return null;
    result.push(id);
  }
  return result;
}

export function readPreferences(raw: string | null): AppPreferences | null {
  if (!raw || raw.length > 20000) return null;
  try {
    const saved: unknown = JSON.parse(raw);
    if (!record(saved) || saved.version !== 1 || !record(saved.data))
      return null;
    const data = saved.data;
    const interests = ids(data.interests, interestIds);
    const followingGuideIds = ids(data.followingGuideIds, guideIds);
    const followingProfileIds = ids(data.followingProfileIds, profileIds);
    if (
      typeof data.onboarded !== "boolean" ||
      !interests ||
      !followingGuideIds ||
      !followingProfileIds ||
      !record(data.profile) ||
      !record(data.progress)
    )
      return null;
    const { name, handle } = data.profile;
    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 60 ||
      typeof handle !== "string" ||
      !/^[a-zA-Z0-9_]{1,30}$/.test(handle)
    )
      return null;
    const progress: Record<string, number> = {};
    for (const [id, value] of Object.entries(data.progress)) {
      if (
        !guideIds.has(id) ||
        typeof value !== "number" ||
        !Number.isInteger(value) ||
        value < 0 ||
        value > 100
      )
        return null;
      progress[id] = value;
    }
    return {
      onboarded: data.onboarded,
      interests,
      profile: { name, handle },
      progress,
      followingGuideIds,
      followingProfileIds,
    };
  } catch {
    return null;
  }
}

export interface PreferencesSnapshot {
  readonly ready: boolean;
  readonly durable: boolean;
  readonly data: AppPreferences;
}

export function createPreferencesStore(
  getStorage: () => Pick<DraftStorage, "getItem" | "setItem">,
) {
  const initial: PreferencesSnapshot = {
    ready: false,
    durable: true,
    data: initialPreferences,
  };
  let snapshot = initial;
  let storage: Pick<DraftStorage, "getItem" | "setItem"> | undefined;
  const listeners = new Set<() => void>();
  function publish(next: PreferencesSnapshot) {
    snapshot = next;
    listeners.forEach((listener) => listener());
  }
  function load() {
    try {
      storage = getStorage();
      publish({
        ready: true,
        durable: true,
        data:
          readPreferences(storage.getItem(PREFERENCES_KEY)) ??
          initialPreferences,
      });
    } catch {
      publish({ ready: true, durable: false, data: initialPreferences });
    }
  }
  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      if (!snapshot.ready) load();
      return () => {
        listeners.delete(listener);
      };
    },
    update: (updater: (current: AppPreferences) => AppPreferences) => {
      if (!snapshot.ready) load();
      const data = updater(snapshot.data);
      const raw = JSON.stringify({ version: 1, data });
      if (!readPreferences(raw)) return false;
      try {
        if (!storage) throw new Error("Storage unavailable");
        storage.setItem(PREFERENCES_KEY, raw);
        publish({ ready: true, durable: true, data });
      } catch {
        publish({ ready: true, durable: false, data });
      }
      return true;
    },
  };
}

export function profileInitials(name: string) {
  if (name === mockReaderProfile.name) return mockReaderProfile.initials;
  const words = name.trim().split(/\s+/);
  return words.length > 1
    ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase();
}
