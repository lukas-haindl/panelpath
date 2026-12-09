export interface ComicIssue {
  readonly id: string;
  readonly series: string;
  readonly number: string;
  readonly title: string;
  readonly synopsis: string;
}

export interface Character {
  readonly id: string;
  readonly name: string;
}

export interface Team {
  readonly id: string;
  readonly name: string;
}

export interface StoryArc {
  readonly id: string;
  readonly name: string;
}

export interface ReadingGuideEntry {
  readonly issueId: ComicIssue["id"];
  readonly notes: string;
  readonly relevance: "essential" | "optional";
  readonly characterIds: readonly Character["id"][];
  readonly teamIds: readonly Team["id"][];
  readonly storyArcIds: readonly StoryArc["id"][];
}

export interface ReadingGuide {
  readonly title: string;
  readonly description: string;
  /** The array order is the author's reading order. */
  readonly entries: readonly ReadingGuideEntry[];
}

export interface ReaderFilters {
  readonly characterId?: Character["id"];
  readonly teamId?: Team["id"];
  readonly essentialsOnly?: boolean;
}

/** Derive discovery metadata from entries so it cannot drift from the guide. */
export function getGuideDiscoveryTags(guide: ReadingGuide) {
  function collect(field: "characterIds" | "teamIds" | "storyArcIds") {
    return [...new Set(guide.entries.flatMap((entry) => entry[field]))];
  }

  return {
    characterIds: collect("characterIds"),
    teamIds: collect("teamIds"),
    storyArcIds: collect("storyArcIds"),
  };
}

export function addIssue(
  guide: ReadingGuide,
  issueId: ComicIssue["id"],
): ReadingGuide {
  if (guide.entries.some((entry) => entry.issueId === issueId)) return guide;

  const entry: ReadingGuideEntry = {
    issueId,
    notes: "",
    relevance: "optional",
    characterIds: [],
    teamIds: [],
    storyArcIds: [],
  };

  return { ...guide, entries: [...guide.entries, entry] };
}

export function moveIssue(
  guide: ReadingGuide,
  issueId: ComicIssue["id"],
  toIndex: number,
): ReadingGuide {
  const fromIndex = guide.entries.findIndex(
    (entry) => entry.issueId === issueId,
  );

  if (
    !Number.isInteger(toIndex) ||
    fromIndex < 0 ||
    toIndex < 0 ||
    toIndex >= guide.entries.length ||
    fromIndex === toIndex
  ) {
    return guide;
  }

  const entries = [...guide.entries];
  const [entry] = entries.splice(fromIndex, 1);
  entries.splice(toIndex, 0, entry);

  return { ...guide, entries };
}

export function filterEntries(guide: ReadingGuide, filters: ReaderFilters) {
  return guide.entries
    .map((entry, index) => ({ entry, position: index + 1 }))
    .filter(({ entry }) => {
      if (entry.relevance === "essential") return true;

      return (
        !filters.essentialsOnly &&
        (!filters.characterId ||
          entry.characterIds.includes(filters.characterId)) &&
        (!filters.teamId || entry.teamIds.includes(filters.teamId))
      );
    });
}
