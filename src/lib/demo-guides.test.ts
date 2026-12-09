import assert from "node:assert/strict";
import { test } from "node:test";

import { demoGuides, getDemoGuide } from "./demo-guides.ts";
import {
  characters,
  comicCatalog,
  storyArcs,
  teams,
} from "./fictional-catalog.ts";
import { filterEntries, getGuideDiscoveryTags } from "./reading-guide.ts";

test("demo guides have unique stable IDs, routable slugs and valid editorial metadata", () => {
  assert.ok(demoGuides.length >= 3);
  assert.equal(
    new Set(demoGuides.map((guide) => guide.id)).size,
    demoGuides.length,
  );
  assert.equal(
    new Set(demoGuides.map((guide) => guide.slug)).size,
    demoGuides.length,
  );
  const spotlightOrders: number[] = [];

  for (const guide of demoGuides) {
    assert.ok(guide.id.trim());
    assert.match(guide.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.notEqual(guide.slug, "new", "The editor route is reserved");
    assert.ok(guide.title.trim());
    assert.ok(guide.description.trim());
    const availableTags = getGuideDiscoveryTags(guide);
    for (const field of ["characterIds", "teamIds"] as const) {
      assert.ok(guide.interests[field].length > 0);
      assert.equal(
        new Set(guide.interests[field]).size,
        guide.interests[field].length,
      );
      for (const id of guide.interests[field]) {
        assert.ok(
          availableTags[field].includes(id),
          "Editorial interests must appear in the guide",
        );
      }
    }
    assert.equal(getDemoGuide(guide.slug), guide);
    if (guide.spotlight) {
      assert.ok(
        Number.isInteger(guide.spotlight.order) && guide.spotlight.order > 0,
      );
      assert.ok(guide.spotlight.reason.trim());
      spotlightOrders.push(guide.spotlight.order);
    }
  }
  assert.ok(spotlightOrders.length > 0);
  assert.equal(new Set(spotlightOrders).size, spotlightOrders.length);
  for (const unknown of [
    "missing-guide",
    "new",
    "constructor",
    "__proto__",
    "",
    "ORBIT-CITY-BEGINNINGS",
  ]) {
    assert.equal(getDemoGuide(unknown), undefined);
  }
});

test("fixture entries reference real fictional issues and tags without duplicates", () => {
  assert.equal(
    new Set(comicCatalog.map((issue) => issue.id)).size,
    comicCatalog.length,
  );
  const issueIds = new Set(comicCatalog.map((issue) => issue.id));
  const tagGroups = [
    { field: "characterIds", options: characters },
    { field: "teamIds", options: teams },
    { field: "storyArcIds", options: storyArcs },
  ] as const;

  for (const guide of demoGuides) {
    assert.ok(guide.entries.length > 0);
    assert.equal(
      new Set(guide.entries.map((entry) => entry.issueId)).size,
      guide.entries.length,
    );
    for (const entry of guide.entries) {
      assert.ok(
        issueIds.has(entry.issueId),
        `${guide.slug}: unknown issue ${entry.issueId}`,
      );
      assert.ok(entry.notes.trim());
      assert.ok(["essential", "optional"].includes(entry.relevance));
      for (const { field, options } of tagGroups) {
        assert.ok(entry[field].length > 0);
        assert.equal(new Set(entry[field]).size, entry[field].length);
        for (const id of entry[field]) {
          assert.ok(
            options.some((option) => option.id === id),
            `${guide.slug}: unknown ${field} tag ${id}`,
          );
        }
      }
    }
  }
});

test("discovery tags combine overlapping entries without duplicating metadata", () => {
  const guide = getDemoGuide("orbit-city-beginnings");
  assert.ok(guide);
  assert.deepEqual(getGuideDiscoveryTags(guide), {
    characterIds: ["mira-vale", "oren-flint", "ren-iko"],
    teamIds: ["relay-crew", "night-shift"],
    storyArcIds: ["city-in-orbit", "signal-lost", "after-the-blackout"],
  });
  assert.deepEqual(
    getGuideDiscoveryTags({ title: "Empty", description: "", entries: [] }),
    {
      characterIds: [],
      teamIds: [],
      storyArcIds: [],
    },
  );
});

test("seeded reader combines filters, keeps nonmatching essentials and original numbering", () => {
  const guide = getDemoGuide("orbit-city-beginnings");
  assert.ok(guide);
  const before = structuredClone(guide);
  const visible = filterEntries(guide, {
    characterId: "mira-vale",
    teamId: "relay-crew",
  });
  assert.deepEqual(
    visible.map(({ entry, position }) => [entry.issueId, position]),
    [
      ["orbit-city-1", 1],
      ["signal-lost-1", 3],
      ["signal-lost-3", 4],
      ["orbit-city-2", 5],
    ],
  );
  const nonmatchingEssential = visible.find(
    ({ entry }) => entry.issueId === "signal-lost-3",
  );
  assert.ok(nonmatchingEssential);
  assert.equal(nonmatchingEssential.entry.relevance, "essential");
  assert.ok(!nonmatchingEssential.entry.characterIds.includes("mira-vale"));
  assert.ok(!nonmatchingEssential.entry.teamIds.includes("relay-crew"));

  assert.deepEqual(
    filterEntries(guide, {
      characterId: "mira-vale",
      teamId: "night-shift",
    }).map(({ position }) => position),
    [1, 3, 4],
  );
  assert.deepEqual(
    filterEntries(guide, {
      characterId: "mira-vale",
      teamId: "night-shift",
      essentialsOnly: true,
    }).map(({ position }) => position),
    [1, 4],
  );
  assert.deepEqual(
    filterEntries(guide, {}).map(({ entry }) => entry),
    guide.entries,
  );
  assert.deepEqual(
    guide,
    before,
    "Filtering must not modify the source fixture",
  );
});

test("optional side trips can have no matches without being an empty guide", () => {
  const guide = getDemoGuide("city-side-trips");
  assert.ok(guide);
  assert.equal(guide.entries.length, 3);
  assert.equal(filterEntries(guide, { characterId: "mira-vale" }).length, 1);
  assert.equal(filterEntries(guide, { teamId: "night-shift" }).length, 2);
  assert.deepEqual(
    filterEntries(guide, { characterId: "mira-vale", teamId: "night-shift" }),
    [],
  );
  assert.deepEqual(filterEntries(guide, { essentialsOnly: true }), []);
  assert.equal(filterEntries(guide, {}).length, 3);
});
