import assert from "node:assert/strict";
import test from "node:test";
import {
  createPreferencesStore,
  initialPreferences,
  PREFERENCES_KEY,
  readPreferences,
} from "./app-preferences.ts";

test("validated interests, progress and following survive a new store", () => {
  const saved = new Map<string, string>();
  const storage = {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => {
      saved.set(key, value);
    },
  };
  const store = createPreferencesStore(() => storage);
  assert.equal(saved.size, 0);
  assert.equal(store.getServerSnapshot().ready, false);
  const unsubscribe = store.subscribe(() => {});
  assert.equal(
    store.update((current) => ({
      ...current,
      onboarded: true,
      interests: ["spider-man", "x-men"],
      progress: { "mock-spider-man": 80 },
      followingGuideIds: [],
      followingProfileIds: [],
      profile: { name: "A Reader", handle: "a_reader" },
    })),
    true,
  );
  const restored = createPreferencesStore(() => storage);
  restored.subscribe(() => {});
  assert.deepEqual(restored.getSnapshot().data, store.getSnapshot().data);
  assert.ok(saved.has(PREFERENCES_KEY));
  unsubscribe();
});
test("untrusted or obsolete persisted preferences fall back without overwriting storage", () => {
  const invalid = [
    "{",
    JSON.stringify({ version: 2, data: initialPreferences }),
    ...[
      { ...initialPreferences, interests: ["unknown"] },
      { ...initialPreferences, interests: ["x-men", "x-men"] },
      { ...initialPreferences, progress: { "mock-spider-man": 101 } },
      { ...initialPreferences, progress: { "mock-spider-man": 0.5 } },
      { ...initialPreferences, followingGuideIds: ["unknown"] },
      { ...initialPreferences, profile: { name: "", handle: "unsafe handle" } },
    ].map((data) => JSON.stringify({ version: 1, data })),
  ];
  for (const raw of invalid) {
    assert.equal(readPreferences(raw), null);
    let writes = 0;
    const store = createPreferencesStore(() => ({
      getItem: () => raw,
      setItem: () => {
        writes++;
      },
    }));
    store.subscribe(() => {});
    assert.equal(store.getSnapshot().data, initialPreferences);
    assert.equal(writes, 0);
  }
});
test("unavailable storage preserves interactive session state", () => {
  const store = createPreferencesStore(() => {
    throw new Error("Unavailable");
  });
  store.subscribe(() => {});
  assert.equal(store.getSnapshot().durable, false);
  assert.equal(
    store.update((current) => ({
      ...current,
      onboarded: true,
      interests: ["x-men"],
    })),
    true,
  );
  assert.deepEqual(store.getSnapshot().data.interests, ["x-men"]);
  assert.equal(
    store.update((current) => ({
      ...current,
      progress: { "mock-spider-man": -1 },
    })),
    false,
  );
  assert.deepEqual(store.getSnapshot().data.interests, ["x-men"]);
});
test("a failed write keeps preferences for the session and reports durability", () => {
  const store = createPreferencesStore(() => ({
    getItem: () => null,
    setItem: () => {
      throw new Error("Quota");
    },
  }));
  store.subscribe(() => {});
  store.update((current) => ({ ...current, interests: ["daredevil"] }));
  assert.equal(store.getSnapshot().durable, false);
  assert.deepEqual(store.getSnapshot().data.interests, ["daredevil"]);
});
