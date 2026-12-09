import { ReadingGuideReader } from "@/components/reading-guide-reader";
import type { ComicIssue, ReadingGuide } from "@/lib/reading-guide";

export function ReaderPreview({
  guide,
  issuesById,
}: {
  guide: ReadingGuide;
  issuesById: ReadonlyMap<string, ComicIssue>;
}) {
  return <ReadingGuideReader guide={guide} issuesById={issuesById} preview />;
}
