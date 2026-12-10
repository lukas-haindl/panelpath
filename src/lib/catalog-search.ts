import {
  mockInterests,
  type MockGuide,
  type GuideEra,
  type GuideExperience,
  type GuideKind,
} from "./mock-catalog.ts";

export type GuideLength = "Under 20 issues" | "20–50 issues" | "50+ issues";
export type GuideSort =
  "Relevance" | "Most popular" | "Trending" | "Newest" | "Shortest" | "Longest";
export interface CatalogFilters {
  readonly query: string;
  readonly kinds: readonly GuideKind[];
  readonly experiences: readonly GuideExperience[];
  readonly eras: readonly GuideEra[];
  readonly lengths: readonly GuideLength[];
  readonly sort: GuideSort;
  readonly interestIds: readonly string[];
}
export const emptyCatalogFilters: CatalogFilters = {
  query: "",
  kinds: [],
  experiences: [],
  eras: [],
  lengths: [],
  sort: "Relevance",
  interestIds: [],
};

function searchScore(guide: MockGuide, query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const title = guide.title.toLowerCase();
  const text = [
    guide.title,
    guide.subtitle,
    guide.descriptionHeading,
    ...guide.searchTerms,
    ...mockInterests
      .filter((interest) => guide.interestIds.includes(interest.id))
      .map((interest) => interest.name),
  ]
    .join(" ")
    .toLowerCase();
  if (!terms.every((term) => text.includes(term))) return -1;
  return terms.reduce(
    (score, term) => score + (title.includes(term) ? 2 : 1),
    0,
  );
}

export function searchCatalog(
  guides: readonly MockGuide[],
  filters: CatalogFilters,
): readonly MockGuide[] {
  const results = guides.filter((guide) => {
    const count = guide.issues.length;
    return (
      searchScore(guide, filters.query) >= 0 &&
      (!filters.interestIds.length ||
        filters.interestIds.some((id) => guide.interestIds.includes(id))) &&
      (!filters.kinds.length || filters.kinds.includes(guide.kind)) &&
      (!filters.experiences.length ||
        filters.experiences.includes(guide.experience)) &&
      (!filters.eras.length || filters.eras.includes(guide.era)) &&
      (!filters.lengths.length ||
        filters.lengths.some((length) =>
          length === "Under 20 issues"
            ? count < 20
            : length === "20–50 issues"
              ? count >= 20 && count <= 50
              : count > 50,
        ))
    );
  });
  return results.sort((first, second) => {
    switch (filters.sort) {
      case "Most popular":
        return second.popularity - first.popularity;
      case "Trending":
        return second.trending - first.trending;
      case "Newest":
        return second.published.localeCompare(first.published);
      case "Shortest":
        return first.issues.length - second.issues.length;
      case "Longest":
        return second.issues.length - first.issues.length;
      default:
        return (
          searchScore(second, filters.query) - searchScore(first, filters.query)
        );
    }
  });
}

export function recommendGuides(
  guides: readonly MockGuide[],
  interestIds: readonly string[],
) {
  if (!interestIds.length) return guides.slice(0, 3);
  return guides
    .map((guide, index) => ({
      guide,
      index,
      score: guide.interestIds.filter((id) => interestIds.includes(id)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ guide }) => guide);
}
