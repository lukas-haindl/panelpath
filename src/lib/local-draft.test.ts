import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createLocalDraftStore,
  draftLimits,
  LOCAL_DRAFT_KEY,
  LOCAL_DRAFT_VERSION,
  readLocalDraft,
  type DraftStorage,
} from "./local-draft.ts";
import { addIssue, type ReadingGuide } from "./reading-guide.ts";

const guide: ReadingGuide = {
  title: "A saved reading path <not markup>",
  description: "Two crews.\nOne signal. 🛰️",
  entries: [
    {
      issueId: "signal-lost-3",
      notes: "Read the resolution first for this test.",
      relevance: "essential",
      characterIds: ["ren-iko"],
      teamIds: ["night-shift"],
      storyArcIds: ["signal-lost"],
    },
    {
      issueId: "orbit-city-1",
      notes: "Then meet Mira.",
      relevance: "optional",
      characterIds: ["mira-vale"],
      teamIds: ["relay-crew"],
      storyArcIds: ["city-in-orbit"],
    },
  ],
};

function encode(value: unknown = guide, version = LOCAL_DRAFT_VERSION) {
  return JSON.stringify({ version, guide: value });
}

class MemoryStorage implements DraftStorage {
  values = new Map<string, string>();
  reads = 0;
  writes = 0;
  removals = 0;
  failRead = false;
  failWrite = false;
  failRemove = false;

  getItem(key: string) {
    this.reads++;
    if (this.failRead) throw new Error("Read blocked");
    return this.values.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    if (this.failWrite) throw new Error("Quota exceeded");
    this.writes++;
    this.values.set(key, value);
  }
  removeItem(key: string) {
    if (this.failRemove) throw new Error("Removal blocked");
    this.removals++;
    this.values.delete(key);
  }
}

test("versioned drafts preserve all fields and copy only validated properties", () => {
  const result = readLocalDraft(
    encode({ ...guide, ignored: "untrusted metadata" }),
  );
  assert.equal(result.kind, "restored");
  if (result.kind !== "restored") return;
  assert.deepEqual(result.guide, guide);
  assert.notEqual(result.guide, guide);
  assert.deepEqual(
    result.guide.entries.map((entry) => entry.issueId),
    ["signal-lost-3", "orbit-city-1"],
  );
});

test("missing, malformed and unsupported drafts recover without throwing", () => {
  assert.deepEqual(readLocalDraft(null), { kind: "empty" });
  for (const raw of [
    "",
    "{broken",
    "null",
    "[]",
    "{}",
    JSON.stringify({ version: "1", guide }),
    encode(null),
    encode({ ...guide, title: 12 }),
    "x".repeat(1000001),
  ]) {
    assert.deepEqual(readLocalDraft(raw), { kind: "invalid" });
  }
  for (const version of [0, 2, 999]) {
    assert.deepEqual(readLocalDraft(encode(guide, version)), {
      kind: "obsolete",
    });
  }
});

test("draft validation rejects unknown or duplicate issues, invalid relevance and bad tags", () => {
  const entry = guide.entries[0];
  const invalidEntries: unknown[] = [
    null,
    { ...entry, issueId: "unknown" },
    { ...entry, issueId: 3 },
    { ...entry, notes: null },
    { ...entry, relevance: "important" },
    { ...entry, characterIds: "ren-iko" },
    { ...entry, characterIds: ["unknown"] },
    { ...entry, characterIds: ["ren-iko", "ren-iko"] },
    { ...entry, teamIds: [4] },
    { ...entry, teamIds: ["unknown"] },
    { ...entry, storyArcIds: null },
    { ...entry, storyArcIds: ["unknown"] },
  ];
  for (const invalid of invalidEntries) {
    assert.deepEqual(readLocalDraft(encode({ ...guide, entries: [invalid] })), {
      kind: "invalid",
    });
  }
  assert.deepEqual(
    readLocalDraft(encode({ ...guide, entries: [entry, entry] })),
    { kind: "invalid" },
  );
  assert.deepEqual(readLocalDraft(encode({ ...guide, entries: "issues" })), {
    kind: "invalid",
  });
});

test("draft text limits agree with editor limits and still allow empty guides", () => {
  for (const [field, length] of [
    ["title", draftLimits.title],
    ["description", draftLimits.description],
  ] as const) {
    assert.equal(
      readLocalDraft(encode({ ...guide, [field]: "x".repeat(length) })).kind,
      "restored",
    );
    assert.equal(
      readLocalDraft(encode({ ...guide, [field]: "x".repeat(length + 1) }))
        .kind,
      "invalid",
    );
  }
  assert.equal(
    readLocalDraft(
      encode({
        ...guide,
        entries: [
          { ...guide.entries[0], notes: "x".repeat(draftLimits.notes + 1) },
        ],
      }),
    ).kind,
    "invalid",
  );
  assert.equal(
    readLocalDraft(encode({ title: "", description: "", entries: [] })).kind,
    "restored",
  );
});

test("hydration never reads or overwrites storage before subscription, including strict resubscription", () => {
  const storage = new MemoryStorage();
  storage.values.set(LOCAL_DRAFT_KEY, encode());
  const store = createLocalDraftStore(() => storage);
  const serverSnapshot = store.getServerSnapshot();
  assert.equal(store.getSnapshot().status, "loading");
  store.updateGuide(() => ({ title: "", description: "", entries: [] }));
  assert.equal(store.discardDraft(), false);
  assert.equal(storage.reads, 0);
  assert.equal(storage.writes, 0);
  const unsubscribe = store.subscribe(() => {});
  assert.deepEqual(store.getSnapshot().guide, guide);
  assert.equal(store.getSnapshot().notice, "restored");
  unsubscribe();
  store.subscribe(() => {});
  assert.equal(storage.reads, 1);
  assert.equal(storage.writes, 0);
  assert.equal(storage.values.get(LOCAL_DRAFT_KEY), encode());
  assert.equal(store.getServerSnapshot(), serverSnapshot);
  assert.equal(serverSnapshot.status, "loading");
});

test("edits save once and a new editor instance restores the latest draft", () => {
  const storage = new MemoryStorage();
  const store = createLocalDraftStore(() => storage);
  store.subscribe(() => {});
  assert.equal(store.getSnapshot().status, "ready");
  assert.equal(storage.writes, 0);
  store.updateGuide(() => guide);
  assert.equal(storage.writes, 1);
  assert.equal(store.getSnapshot().status, "saved");
  store.updateGuide((current) => current);
  assert.equal(storage.writes, 1);
  const returnedEditor = createLocalDraftStore(() => storage);
  returnedEditor.subscribe(() => {});
  assert.deepEqual(returnedEditor.getSnapshot().guide, guide);
});

test("invalid and obsolete saved data remain untouched until an explicit edit or discard", () => {
  for (const [raw, notice] of [
    ["{broken", "invalid"],
    [encode(guide, 0), "obsolete"],
  ] as const) {
    const storage = new MemoryStorage();
    storage.values.set(LOCAL_DRAFT_KEY, raw);
    const store = createLocalDraftStore(() => storage);
    store.subscribe(() => {});
    assert.equal(store.getSnapshot().notice, notice);
    assert.deepEqual(store.getSnapshot().guide.entries, []);
    assert.equal(storage.values.get(LOCAL_DRAFT_KEY), raw);
    assert.equal(storage.writes, 0);
    store.updateGuide((current) => addIssue(current, "orbit-city-1"));
    assert.equal(
      readLocalDraft(storage.values.get(LOCAL_DRAFT_KEY) ?? null).kind,
      "restored",
    );
  }
});

test("discard removes only the local draft and stays empty after reopening", () => {
  const storage = new MemoryStorage();
  storage.values.set(LOCAL_DRAFT_KEY, encode());
  storage.values.set("theme", "dark");
  const store = createLocalDraftStore(() => storage);
  store.subscribe(() => {});
  assert.equal(store.discardDraft(), true);
  assert.equal(store.getSnapshot().notice, "discarded");
  assert.deepEqual(store.getSnapshot().guide, {
    title: "",
    description: "",
    entries: [],
  });
  assert.equal(storage.values.has(LOCAL_DRAFT_KEY), false);
  assert.equal(storage.values.get("theme"), "dark");
  const returnedEditor = createLocalDraftStore(() => storage);
  returnedEditor.subscribe(() => {});
  assert.deepEqual(returnedEditor.getSnapshot().guide.entries, []);
});

test("unavailable storage and read errors retain an editable session-only draft", () => {
  const brokenStorage = new MemoryStorage();
  brokenStorage.failRead = true;
  brokenStorage.failWrite = true;
  for (const getStorage of [
    () => {
      throw new Error("Storage getter blocked");
    },
    () => brokenStorage,
  ]) {
    const store = createLocalDraftStore(getStorage);
    store.subscribe(() => {});
    assert.equal(store.getSnapshot().status, "session-only");
    store.updateGuide(() => guide);
    assert.deepEqual(store.getSnapshot().guide, guide);
    assert.equal(store.getSnapshot().status, "session-only");
  }
});

test("quota and removal failures preserve current work and never report a successful discard", () => {
  const storage = new MemoryStorage();
  storage.values.set(LOCAL_DRAFT_KEY, encode());
  const store = createLocalDraftStore(() => storage);
  store.subscribe(() => {});
  storage.failWrite = true;
  store.updateGuide((current) => ({ ...current, title: "Unsaved changes" }));
  assert.equal(store.getSnapshot().status, "session-only");
  assert.equal(store.getSnapshot().guide.title, "Unsaved changes");
  assert.equal(storage.values.get(LOCAL_DRAFT_KEY), encode());
  storage.failRemove = true;
  assert.equal(store.discardDraft(), false);
  assert.equal(store.getSnapshot().notice, "discard-failed");
  assert.equal(store.getSnapshot().guide.title, "Unsaved changes");
  storage.failWrite = false;
  store.updateGuide((current) => ({ ...current, title: "Saving works again" }));
  assert.equal(store.getSnapshot().status, "saved");
});
