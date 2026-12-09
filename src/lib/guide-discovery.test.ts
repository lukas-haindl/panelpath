import assert from "node:assert/strict";
import { test } from "node:test";

import { demoGuides, getDemoGuide } from "./demo-guides.ts";
import {
  filterDiscoveryGuides,
  getDiscoveryGuides,
  getSpotlightGuides,
} from "./guide-discovery.ts";

const guides = getDiscoveryGuides(demoGuides);

test("unselected discovery shows every curated guide in its original order", () => {
  assert.deepEqual(
    filterDiscoveryGuides(guides, {}).map((guide) => guide.slug),
    ["orbit-city-beginnings", "night-shift-signals", "city-side-trips"],
  );
  for (const summary of guides) {
    const source = getDemoGuide(summary.slug);
    assert.ok(source);
    assert.equal(summary.id, source.id);
    assert.equal(summary.issueCount, source.entries.length);
    assert.deepEqual(summary.interests, source.interests);
  }
});

test("a character or team immediately narrows guides by editorial focus", () => {
  assert.deepEqual(
    filterDiscoveryGuides(guides, { characterId: "mira-vale" }).map(
      (guide) => guide.slug,
    ),
    ["orbit-city-beginnings", "city-side-trips"],
  );
  assert.deepEqual(
    filterDiscoveryGuides(guides, { teamId: "night-shift" }).map(
      (guide) => guide.slug,
    ),
    ["night-shift-signals", "city-side-trips"],
  );
  assert.deepEqual(
    filterDiscoveryGuides(guides, { characterId: "oren-flint" }).map(
      (guide) => guide.slug,
    ),
    ["night-shift-signals"],
  );
});

test("character and team choices combine and an impossible combination has no matches", () => {
  assert.deepEqual(
    filterDiscoveryGuides(guides, {
      characterId: "mira-vale",
      teamId: "night-shift",
    }).map((guide) => guide.slug),
    ["city-side-trips"],
  );
  assert.deepEqual(
    filterDiscoveryGuides(guides, {
      characterId: "oren-flint",
      teamId: "relay-crew",
    }),
    [],
  );
  assert.deepEqual(
    filterDiscoveryGuides(guides, { characterId: "unknown" }),
    [],
  );
  assert.deepEqual(filterDiscoveryGuides([], {}), []);
});

test("clearing choices restores the original list without mutating summaries or fixtures", () => {
  const before = structuredClone(guides);
  const fixtureBefore = structuredClone(demoGuides);
  filterDiscoveryGuides(guides, {
    characterId: "oren-flint",
    teamId: "relay-crew",
  });
  assert.deepEqual(filterDiscoveryGuides(guides, {}), guides);
  assert.deepEqual(guides, before);
  assert.deepEqual(demoGuides, fixtureBefore);
});

test("spotlight picks use editorial order and only point to real demo readers", () => {
  const picks = getSpotlightGuides([...demoGuides].reverse());
  assert.deepEqual(
    picks.map((guide) => guide.slug),
    ["orbit-city-beginnings", "night-shift-signals"],
  );
  for (const pick of picks) {
    const source = getDemoGuide(pick.slug);
    assert.ok(source?.spotlight);
    assert.equal(pick.reason, source.spotlight.reason);
    assert.equal(pick.issueCount, source.entries.length);
  }
  assert.deepEqual(getSpotlightGuides([]), []);
});
