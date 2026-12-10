import type {
  Character,
  ComicIssue,
  ReadingGuide,
  Team,
} from "./reading-guide.ts";

export interface InterestOption {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly color: string;
  readonly kind: "character" | "team";
}

export const mockInterests: readonly InterestOption[] = [
  {
    id: "spider-man",
    name: "Spider-Man",
    initials: "SM",
    color: "#e8c6c7",
    kind: "character",
  },
  {
    id: "daredevil",
    name: "Daredevil",
    initials: "D",
    color: "#e5b9ab",
    kind: "character",
  },
  {
    id: "ghost-rider",
    name: "Ghost Rider",
    initials: "GR",
    color: "#eed5a9",
    kind: "character",
  },
  {
    id: "moon-knight",
    name: "Moon Knight",
    initials: "MK",
    color: "#d9dde9",
    kind: "character",
  },
  {
    id: "wolverine",
    name: "Wolverine",
    initials: "W",
    color: "#e8dca4",
    kind: "character",
  },
  {
    id: "doctor-strange",
    name: "Doctor Strange",
    initials: "DS",
    color: "#c7d6e6",
    kind: "character",
  },
  {
    id: "x-men",
    name: "X-Men",
    initials: "XM",
    color: "#c8d6e8",
    kind: "team",
  },
  {
    id: "avengers",
    name: "Avengers",
    initials: "A",
    color: "#e8c8b7",
    kind: "team",
  },
  {
    id: "fantastic-four",
    name: "Fantastic Four",
    initials: "FF",
    color: "#d0dde8",
    kind: "team",
  },
  {
    id: "midnight-sons",
    name: "Midnight Sons",
    initials: "MS",
    color: "#d7c8df",
    kind: "team",
  },
  {
    id: "guardians",
    name: "Guardians",
    initials: "G",
    color: "#d4e1cf",
    kind: "team",
  },
  {
    id: "defenders",
    name: "Defenders",
    initials: "D",
    color: "#e5d2c0",
    kind: "team",
  },
];

export type GuideCover =
  | {
      readonly kind: "typographic";
      readonly lines: readonly string[];
      readonly color: string;
    }
  | { readonly kind: "image"; readonly src: string; readonly alt: string };

export type GuideExperience = "Beginner" | "Intermediate" | "Completionist";
export type GuideKind = "Character" | "Team" | "Event";
export type GuideEra = "Modern" | "Classic";

export interface MockGuide {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly descriptionHeading: string;
  readonly cover: GuideCover;
  readonly badge: string;
  readonly experience: GuideExperience;
  readonly kind: GuideKind;
  readonly era: GuideEra;
  readonly interestIds: readonly string[];
  readonly searchTerms: readonly string[];
  readonly published: string;
  readonly popularity: number;
  readonly trending: number;
  readonly issues: readonly ComicIssue[];
  readonly guide: ReadingGuide;
}

interface MockGuideSeed extends Omit<MockGuide, "issues" | "guide"> {
  readonly issueCount: number;
}

const seeds: readonly MockGuideSeed[] = [
  {
    id: "mock-spider-man",
    slug: "the-amazing-spider-man",
    title: "The Amazing Spider-Man",
    subtitle: "The essential reading order",
    descriptionHeading: "A friendly neighborhood starting point",
    cover: { kind: "typographic", lines: ["SPIDER", "MAN"], color: "#ad3844" },
    badge: "Beginner",
    experience: "Beginner",
    kind: "Character",
    era: "Modern",
    interestIds: ["spider-man", "avengers"],
    searchTerms: ["spider", "peter parker"],
    published: "2026-11-18",
    popularity: 96,
    trending: 64,
    issueCount: 42,
  },
  {
    id: "mock-daredevil",
    slug: "daredevil-born-again",
    title: "Daredevil: Born Again",
    subtitle: "A street-level classic",
    descriptionHeading: "Stories from the streets",
    cover: { kind: "typographic", lines: ["DARE", "DEVIL"], color: "#31394c" },
    badge: "Essential",
    experience: "Beginner",
    kind: "Character",
    era: "Classic",
    interestIds: ["daredevil", "defenders"],
    searchTerms: ["street level", "matt murdock"],
    published: "2026-09-10",
    popularity: 100,
    trending: 40,
    issueCount: 12,
  },
  {
    id: "mock-x-men",
    slug: "x-men-a-new-era",
    title: "X-Men: A New Era",
    subtitle: "Start the mutant journey",
    descriptionHeading: "Mutant stories and key issues",
    cover: { kind: "typographic", lines: ["X", "MEN"], color: "#536d8a" },
    badge: "Beginner",
    experience: "Beginner",
    kind: "Team",
    era: "Modern",
    interestIds: ["x-men", "wolverine"],
    searchTerms: ["mutants", "xmen"],
    published: "2026-11-22",
    popularity: 88,
    trending: 68,
    issueCount: 36,
  },
  {
    id: "mock-midnight-sons",
    slug: "midnight-sons",
    title: "Midnight Sons",
    subtitle: "Into the supernatural",
    descriptionHeading: "The darker corners of the universe",
    cover: {
      kind: "typographic",
      lines: ["MIDNIGHT", "SONS"],
      color: "#57435f",
    },
    badge: "Intermediate",
    experience: "Intermediate",
    kind: "Team",
    era: "Modern",
    interestIds: ["midnight-sons", "ghost-rider", "doctor-strange"],
    searchTerms: ["supernatural", "magic"],
    published: "2026-12-02",
    popularity: 82,
    trending: 98,
    issueCount: 28,
  },
  {
    id: "mock-blood-hunt",
    slug: "blood-hunt",
    title: "Blood Hunt",
    subtitle: "The complete event",
    descriptionHeading: "One event, a clear reading path",
    cover: { kind: "typographic", lines: ["BLOOD", "HUNT"], color: "#713c40" },
    badge: "Event",
    experience: "Completionist",
    kind: "Event",
    era: "Modern",
    interestIds: ["doctor-strange", "avengers", "midnight-sons"],
    searchTerms: ["vampires", "crossover"],
    published: "2026-12-08",
    popularity: 76,
    trending: 100,
    issueCount: 31,
  },
  {
    id: "mock-fantastic-four",
    slug: "fantastic-four",
    title: "Fantastic Four",
    subtitle: "Marvel's first family",
    descriptionHeading: "A family of explorers",
    cover: {
      kind: "typographic",
      lines: ["FANTASTIC", "FOUR"],
      color: "#467e99",
    },
    badge: "Beginner",
    experience: "Beginner",
    kind: "Team",
    era: "Classic",
    interestIds: ["fantastic-four"],
    searchTerms: ["family", "exploration"],
    published: "2026-08-03",
    popularity: 99,
    trending: 32,
    issueCount: 24,
  },
  {
    id: "mock-house-of-x",
    slug: "house-of-x-powers-of-x",
    title: "House of X / Powers of X",
    subtitle: "The Krakoa era begins",
    descriptionHeading: "Mutant stories and key issues",
    cover: { kind: "typographic", lines: ["HOUSE", "OF X"], color: "#556746" },
    badge: "Essential",
    experience: "Intermediate",
    kind: "Team",
    era: "Modern",
    interestIds: ["x-men", "wolverine"],
    searchTerms: ["mutants", "krakoa", "xmen"],
    published: "2026-10-17",
    popularity: 89,
    trending: 61,
    issueCount: 12,
  },
  {
    id: "mock-avengers",
    slug: "avengers-assemble",
    title: "Avengers: Assemble",
    subtitle: "Earth's mightiest heroes",
    descriptionHeading: "Team crossovers",
    cover: { kind: "typographic", lines: ["AVENGERS"], color: "#815d46" },
    badge: "Beginner",
    experience: "Beginner",
    kind: "Team",
    era: "Modern",
    interestIds: ["avengers", "spider-man"],
    searchTerms: ["x-men", "xmen", "team crossovers"],
    published: "2026-07-12",
    popularity: 98,
    trending: 36,
    issueCount: 44,
  },
  {
    id: "mock-moon-knight",
    slug: "moon-knight",
    title: "Moon Knight",
    subtitle: "From the shadows",
    descriptionHeading: "A journey through the shadows",
    cover: { kind: "typographic", lines: ["MOON", "KNIGHT"], color: "#48596b" },
    badge: "Intermediate",
    experience: "Intermediate",
    kind: "Character",
    era: "Modern",
    interestIds: ["moon-knight", "midnight-sons"],
    searchTerms: ["night", "marc spector"],
    published: "2026-12-01",
    popularity: 78,
    trending: 96,
    issueCount: 26,
  },
];

/** Synthetic issue-level records, never presented as an authoritative comic bibliography. */
export const mockGuides: readonly MockGuide[] = seeds.map(
  ({ issueCount, ...seed }) => {
    const issues: ComicIssue[] = Array.from(
      { length: issueCount },
      (_, index) => ({
        id: `${seed.id}-issue-${index + 1}`,
        series: seed.title,
        number: String(index + 1),
        title: `Demo issue ${index + 1}`,
        synopsis: "Replaceable sample issue metadata for the local UI demo.",
      }),
    );
    const guide: ReadingGuide = {
      title: seed.title,
      description:
        "A curated reading order with essential issues, optional stories and clear starting points. This is a synthetic demo, not an authoritative reading order.",
      entries: issues.map((issue, index) => ({
        issueId: issue.id,
        notes:
          index === 0
            ? "A sample starting point for this demo guide."
            : "Demo reading-order entry.",
        relevance: index % 4 === 0 ? "essential" : "optional",
        characterIds: seed.interestIds.filter((id) =>
          mockInterests.some(
            (interest) => interest.id === id && interest.kind === "character",
          ),
        ),
        teamIds: seed.interestIds.filter((id) =>
          mockInterests.some(
            (interest) => interest.id === id && interest.kind === "team",
          ),
        ),
        storyArcIds: [],
      })),
    };
    return { ...seed, issues, guide };
  },
);

export const mockReaderTags: {
  characters: readonly Character[];
  teams: readonly Team[];
  storyArcs: readonly { id: string; name: string }[];
} = {
  characters: mockInterests.filter((interest) => interest.kind === "character"),
  teams: mockInterests.filter((interest) => interest.kind === "team"),
  storyArcs: [],
};

export function getMockGuide(slug: string): MockGuide | undefined {
  return mockGuides.find((guide) => guide.slug === slug);
}

export const mockProfiles = [
  {
    id: "comic-archivist",
    name: "ComicArchivist",
    handle: "comicarchivist",
    bio: "Collecting clear paths through long-running stories.",
  },
  {
    id: "mutant-reads",
    name: "MutantReads",
    handle: "mutantreads",
    bio: "A local demo curator of mutant reading orders.",
  },
  {
    id: "street-level",
    name: "StreetLevel",
    handle: "streetlevel",
    bio: "Street-level stories and friendly starting points.",
  },
] as const;

export const mockCreatedGuideIds: readonly string[] = [
  "mock-spider-man",
  "mock-midnight-sons",
];

export const mockReaderProfile = {
  name: "Lukas",
  handle: "lukas",
  initials: "LH",
  memberSince: 2024,
  issuesRead: 128,
} as const;
