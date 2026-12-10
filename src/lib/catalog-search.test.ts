import assert from "node:assert/strict";
import test from "node:test";
import {
  emptyCatalogFilters,
  recommendGuides,
  searchCatalog,
} from "./catalog-search.ts";
import { mockGuides, mockInterests } from "./mock-catalog.ts";
import { demoGuides } from "./demo-guides.ts";

test("the design's modern X-Men query finds related team crossovers", () => {
  assert.deepEqual(
    searchCatalog(mockGuides, {
      ...emptyCatalogFilters,
      query: "X-Men",
      eras: ["Modern"],
    }).map((guide) => guide.id),
    ["mock-x-men", "mock-house-of-x", "mock-avengers"],
  );
});
test("filters combine groups with AND and values within groups with OR", () => {
  const found = searchCatalog(mockGuides, {
    ...emptyCatalogFilters,
    kinds: ["Team", "Event"],
    experiences: ["Intermediate", "Completionist"],
    eras: ["Modern"],
    lengths: ["Under 20 issues"],
  });
  assert.deepEqual(
    found.map((guide) => guide.id),
    ["mock-house-of-x"],
  );
  assert.equal(
    searchCatalog(mockGuides, {
      ...emptyCatalogFilters,
      lengths: ["50+ issues"],
    }).length,
    0,
  );
  assert.equal(
    searchCatalog(mockGuides, {
      ...emptyCatalogFilters,
      query: "no such story",
    }).length,
    0,
  );
});
test("sorts rank results without mutating the catalog", () => {
  const original = mockGuides.map((guide) => guide.id);
  assert.equal(
    searchCatalog(mockGuides, { ...emptyCatalogFilters, sort: "Trending" })[0]
      .id,
    "mock-blood-hunt",
  );
  assert.equal(
    searchCatalog(mockGuides, {
      ...emptyCatalogFilters,
      sort: "Most popular",
    })[0].id,
    "mock-daredevil",
  );
  assert.equal(
    searchCatalog(mockGuides, { ...emptyCatalogFilters, sort: "Newest" })[0].id,
    "mock-blood-hunt",
  );
  assert.equal(
    searchCatalog(mockGuides, { ...emptyCatalogFilters, sort: "Shortest" })[0]
      .issues.length,
    12,
  );
  assert.equal(
    searchCatalog(mockGuides, { ...emptyCatalogFilters, sort: "Longest" })[0]
      .issues.length,
    44,
  );
  assert.deepEqual(
    mockGuides.map((guide) => guide.id),
    original,
  );
});
test("recommendations follow multiple interests and support empty interests", () => {
  assert.deepEqual(
    recommendGuides(mockGuides, ["spider-man", "x-men"])
      .slice(0, 3)
      .map((guide) => guide.id),
    ["mock-spider-man", "mock-x-men", "mock-house-of-x"],
  );
  assert.equal(recommendGuides(mockGuides, []).length, 3);
  assert.deepEqual(recommendGuides(mockGuides, ["guardians"]), []);
  assert.ok(
    searchCatalog(mockGuides, {
      ...emptyCatalogFilters,
      interestIds: ["x-men"],
    }).every((guide) => guide.interestIds.includes("x-men")),
  );
});
test("replaceable mock presentation records resolve to the existing issue model", () => {
  const slugs = [...mockGuides, ...demoGuides].map((guide) => guide.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const guide of mockGuides) {
    assert.equal(
      new Set(guide.issues.map((issue) => issue.id)).size,
      guide.issues.length,
    );
    assert.deepEqual(
      guide.guide.entries.map((entry) => entry.issueId),
      guide.issues.map((issue) => issue.id),
    );
    assert.ok(
      guide.interestIds.every((id) =>
        mockInterests.some((interest) => interest.id === id),
      ),
    );
    assert.match(guide.guide.description, /synthetic demo/);
  }
});
