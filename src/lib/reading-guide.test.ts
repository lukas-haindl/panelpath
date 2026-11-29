import assert from "node:assert/strict";
import { test } from "node:test";

import {
  addIssue,
  filterEntries,
  moveIssue,
  type ReadingGuide,
  type ReadingGuideEntry,
} from "./reading-guide.ts";

const emptyGuide: ReadingGuide = {
  title: "Test guide",
  description: "",
  entries: [],
};

const fixture = ["intro", "cameo", "crossover", "epilogue"].reduce(
  addIssue,
  emptyGuide,
);

function withEntry(
  issueId: string,
  details: Partial<ReadingGuideEntry>,
): ReadingGuideEntry {
  const entry = fixture.entries.find((entry) => entry.issueId === issueId);
  assert.ok(entry);
  return { ...entry, ...details };
}

const curatedGuide: ReadingGuide = {
  ...fixture,
  entries: [
    withEntry("intro", { relevance: "essential" }),
    withEntry("cameo", { characterIds: ["mira"], teamIds: ["relay"] }),
    withEntry("crossover", { relevance: "essential", characterIds: ["oren"] }),
    withEntry("epilogue", { characterIds: ["mira"], teamIds: ["night"] }),
  ],
};

test("adding appends one optional entry and rejects duplicates without replacing curated data", () => {
  const added = addIssue(curatedGuide, "bonus");
  assert.deepEqual(
    added.entries.map((entry) => entry.issueId),
    ["intro", "cameo", "crossover", "epilogue", "bonus"],
  );
  assert.equal(added.entries.at(-1)?.relevance, "optional");
  assert.equal(addIssue(curatedGuide, "cameo"), curatedGuide);
  assert.equal(curatedGuide.entries.length, 4);
});

test("moving in both directions preserves entry data and leaves the source order intact", () => {
  const moved = moveIssue(curatedGuide, "intro", 3);
  assert.deepEqual(
    moved.entries.map((entry) => entry.issueId),
    ["cameo", "crossover", "epilogue", "intro"],
  );
  const movedAgain = moveIssue(moved, "epilogue", 0);
  assert.deepEqual(
    movedAgain.entries.map((entry) => entry.issueId),
    ["epilogue", "cameo", "crossover", "intro"],
  );
  assert.equal(movedAgain.entries[0], curatedGuide.entries[3]);
  assert.equal(curatedGuide.entries[0].issueId, "intro");
});

test("out-of-range, missing and no-op moves leave the guide intact", () => {
  for (const targetIndex of [-1, 4, 1.5, 0]) {
    assert.equal(moveIssue(curatedGuide, "intro", targetIndex), curatedGuide);
  }
  assert.equal(moveIssue(curatedGuide, "unknown", 1), curatedGuide);
});

test("unfiltered preview includes every entry in author order", () => {
  assert.deepEqual(
    filterEntries(curatedGuide, {}).map(({ entry }) => entry),
    curatedGuide.entries,
  );
});

test("character and team filters apply together while preserving original positions", () => {
  const visible = filterEntries(curatedGuide, {
    characterId: "mira",
    teamId: "night",
  });
  assert.deepEqual(
    visible.map(({ entry, position }) => [entry.issueId, position]),
    [
      ["intro", 1],
      ["crossover", 3],
      ["epilogue", 4],
    ],
  );
  assert.equal(filterEntries(curatedGuide, { characterId: "mira" }).length, 4);
  assert.equal(filterEntries(curatedGuide, { teamId: "relay" }).length, 3);
});

test("essential issues survive unmatched filters and essentials-only excludes matching optional issues", () => {
  const essentials = [curatedGuide.entries[0], curatedGuide.entries[2]];
  const unmatched = filterEntries(curatedGuide, {
    characterId: "unknown",
    teamId: "unknown",
  });
  const essentialsOnly = filterEntries(curatedGuide, {
    characterId: "mira",
    teamId: "relay",
    essentialsOnly: true,
  });
  assert.deepEqual(
    unmatched.map(({ entry }) => entry),
    essentials,
  );
  assert.deepEqual(
    essentialsOnly.map(({ entry }) => entry),
    essentials,
  );
});

test("empty and entirely optional guides can both produce an empty preview", () => {
  assert.deepEqual(filterEntries(emptyGuide, {}), []);
  assert.deepEqual(filterEntries(fixture, { essentialsOnly: true }), []);
  assert.deepEqual(filterEntries(fixture, { characterId: "mira" }), []);
});
