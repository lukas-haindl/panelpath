import type { ReadingGuide, ReadingGuideEntry } from "./reading-guide.ts";

export interface DemoGuide extends ReadingGuide {
  readonly id: string;
  readonly slug: string;
  /** The guide's editorial focus, excluding incidental crossover appearances. */
  readonly interests: Pick<ReadingGuideEntry, "characterIds" | "teamIds">;
  /** Editorial demo selection, never a live popularity ranking. */
  readonly spotlight: {
    readonly order: number;
    readonly reason: string;
  } | null;
}

export const demoGuides: readonly DemoGuide[] = [
  {
    id: "demo-orbit-city-beginnings",
    slug: "orbit-city-beginnings",
    title: "Orbit City: First Contact",
    interests: { characterIds: ["mira-vale"], teamIds: ["relay-crew"] },
    description:
      "Start with Mira Vale above the clouds, follow a distress call below the city, and return after the blackout. Side trips introduce the engineers who make the crossover possible.",
    spotlight: {
      order: 1,
      reason: "A first journey through our fictional city.",
    },
    entries: [
      {
        issueId: "orbit-city-1",
        notes:
          "Start here to meet Mira and understand the city's fragile orbit.",
        relevance: "essential",
        characterIds: ["mira-vale"],
        teamIds: ["relay-crew"],
        storyArcIds: ["city-in-orbit"],
      },
      {
        issueId: "night-shift-1",
        notes: "An optional detour reveals what Oren heard beneath the grid.",
        relevance: "optional",
        characterIds: ["oren-flint", "ren-iko"],
        teamIds: ["night-shift"],
        storyArcIds: ["city-in-orbit", "signal-lost"],
      },
      {
        issueId: "signal-lost-1",
        notes: "The blackout brings Mira and Oren's investigations together.",
        relevance: "optional",
        characterIds: ["mira-vale", "oren-flint"],
        teamIds: ["relay-crew", "night-shift"],
        storyArcIds: ["signal-lost"],
      },
      {
        issueId: "signal-lost-3",
        notes:
          "Keep this resolution even when following only Mira's crew: Ren discovers who is calling.",
        relevance: "essential",
        characterIds: ["ren-iko"],
        teamIds: ["night-shift"],
        storyArcIds: ["signal-lost"],
      },
      {
        issueId: "orbit-city-2",
        notes: "Return to Mira for the quieter consequences of the rescue.",
        relevance: "optional",
        characterIds: ["mira-vale"],
        teamIds: ["relay-crew"],
        storyArcIds: ["after-the-blackout"],
      },
    ],
  },
  {
    id: "demo-night-shift-signals",
    slug: "night-shift-signals",
    title: "Night Shift: Under the Grid",
    interests: {
      characterIds: ["oren-flint", "ren-iko"],
      teamIds: ["night-shift"],
    },
    description:
      "Follow Oren and Ren from a buried signal to the transmitter. This route starts underground and crosses into Signal Lost only after the engineers have found their own clues.",
    spotlight: {
      order: 2,
      reason: "See the same crossover from below the city.",
    },
    entries: [
      {
        issueId: "night-shift-1",
        notes:
          "Oren and Ren uncover the signal. Their discovery anchors this route.",
        relevance: "essential",
        characterIds: ["oren-flint", "ren-iko"],
        teamIds: ["night-shift"],
        storyArcIds: ["city-in-orbit", "signal-lost"],
      },
      {
        issueId: "night-shift-2",
        notes: "Stay with Ren for a climb through the abandoned tower.",
        relevance: "optional",
        characterIds: ["ren-iko"],
        teamIds: ["night-shift"],
        storyArcIds: ["signal-lost"],
      },
      {
        issueId: "signal-lost-2",
        notes: "Oren and Mira compare clues before the final transmission.",
        relevance: "optional",
        characterIds: ["oren-flint", "mira-vale"],
        teamIds: ["night-shift", "relay-crew"],
        storyArcIds: ["signal-lost"],
      },
      {
        issueId: "signal-lost-3",
        notes: "Finish at the transmitter with both crews together.",
        relevance: "essential",
        characterIds: ["oren-flint", "ren-iko", "mira-vale"],
        teamIds: ["night-shift", "relay-crew"],
        storyArcIds: ["signal-lost"],
      },
    ],
  },
  {
    id: "demo-city-side-trips",
    slug: "city-side-trips",
    title: "City Side Trips",
    interests: {
      characterIds: ["mira-vale", "ren-iko"],
      teamIds: ["relay-crew", "night-shift"],
    },
    description:
      "Already read the main story? Explore three optional character moments around the blackout. There are no essential entries here, so you can choose a detour or skip them all.",
    spotlight: null,
    entries: [
      {
        issueId: "night-shift-2",
        notes:
          "Take Ren's tower detour for a view of the city from its wiring.",
        relevance: "optional",
        characterIds: ["ren-iko"],
        teamIds: ["night-shift"],
        storyArcIds: ["signal-lost"],
      },
      {
        issueId: "signal-lost-2",
        notes:
          "Spend a little more time with Oren as the clues fall into place.",
        relevance: "optional",
        characterIds: ["oren-flint"],
        teamIds: ["relay-crew", "night-shift"],
        storyArcIds: ["signal-lost"],
      },
      {
        issueId: "orbit-city-2",
        notes: "Catch up with Mira once the lights are back on.",
        relevance: "optional",
        characterIds: ["mira-vale"],
        teamIds: ["relay-crew"],
        storyArcIds: ["after-the-blackout"],
      },
    ],
  },
];

export function getDemoGuide(slug: string): DemoGuide | undefined {
  return demoGuides.find((guide) => guide.slug === slug);
}
