import type { DemoGuide } from "./demo-guides.ts";
import type { ReaderFilters } from "./reading-guide.ts";

export type DiscoveryInterests = Pick<ReaderFilters, "characterId" | "teamId">;

export interface DiscoveryGuide {
  readonly id: DemoGuide["id"];
  readonly slug: DemoGuide["slug"];
  readonly title: string;
  readonly description: string;
  readonly interests: DemoGuide["interests"];
  readonly issueCount: number;
}

/** Send only discovery summaries to the landing's interactive boundary. */
export function getDiscoveryGuides(
  guides: readonly DemoGuide[],
): DiscoveryGuide[] {
  return guides.map(({ id, slug, title, description, interests, entries }) => ({
    id,
    slug,
    title,
    description,
    interests,
    issueCount: entries.length,
  }));
}

export function filterDiscoveryGuides(
  guides: readonly DiscoveryGuide[],
  interests: DiscoveryInterests,
): readonly DiscoveryGuide[] {
  return guides.filter(
    (guide) =>
      (!interests.characterId ||
        guide.interests.characterIds.includes(interests.characterId)) &&
      (!interests.teamId || guide.interests.teamIds.includes(interests.teamId)),
  );
}

export function getSpotlightGuides(guides: readonly DemoGuide[]) {
  return guides
    .flatMap((guide) =>
      guide.spotlight
        ? [
            {
              id: guide.id,
              slug: guide.slug,
              title: guide.title,
              issueCount: guide.entries.length,
              ...guide.spotlight,
            },
          ]
        : [],
    )
    .sort((first, second) => first.order - second.order)
    .slice(0, 3);
}
