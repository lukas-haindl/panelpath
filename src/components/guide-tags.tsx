import { characters, storyArcs, teams } from "@/lib/fictional-catalog";
import { getGuideDiscoveryTags, type ReadingGuide } from "@/lib/reading-guide";
import type { ReaderTagCatalog } from "./reading-guide-reader";

export function GuideTags({
  guide,
  tagCatalog = { characters, teams, storyArcs },
}: {
  guide: ReadingGuide;
  tagCatalog?: ReaderTagCatalog;
}) {
  const tags = getGuideDiscoveryTags(guide);
  const groups = [
    {
      label: "Characters",
      options: tagCatalog.characters,
      ids: tags.characterIds,
    },
    { label: "Teams", options: tagCatalog.teams, ids: tags.teamIds },
    {
      label: "Story arcs",
      options: tagCatalog.storyArcs,
      ids: tags.storyArcIds,
    },
  ];

  return (
    <dl className="mt-5 space-y-2 text-sm">
      {groups.map(({ label, options, ids }) => (
        <div key={label} className="flex flex-wrap gap-x-3 gap-y-1">
          <dt className="font-semibold">{label}</dt>
          <dd className="text-muted-foreground">
            {options
              .filter((tag) => ids.includes(tag.id))
              .map((tag) => tag.name)
              .join(" · ") || "None"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
