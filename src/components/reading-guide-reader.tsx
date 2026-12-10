"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { characters, storyArcs, teams } from "@/lib/fictional-catalog";
import {
  filterEntries,
  type ComicIssue,
  type ReaderFilters,
  type ReadingGuide,
} from "@/lib/reading-guide";

import styles from "./reading-guide-reader.module.css";

export interface ReaderTagCatalog {
  characters: readonly { id: string; name: string }[];
  teams: readonly { id: string; name: string }[];
  storyArcs: readonly { id: string; name: string }[];
}
const defaultTags: ReaderTagCatalog = { characters, teams, storyArcs };

export function ReadingGuideReader({
  guide,
  issuesById,
  preview = false,
  tagCatalog = defaultTags,
}: {
  guide: ReadingGuide;
  issuesById: ReadonlyMap<string, ComicIssue>;
  preview?: boolean;
  tagCatalog?: ReaderTagCatalog;
}) {
  const { characters, teams, storyArcs } = tagCatalog;
  const [filters, setFilters] = useState<ReaderFilters>({});
  const visible = filterEntries(guide, filters);
  const sectionId = preview ? "reader-preview" : "reading-order";
  const IssueHeading = preview ? "h4" : "h3";

  return (
    <section
      id={sectionId}
      tabIndex={-1}
      aria-labelledby={`${sectionId}-heading`}
      className="mt-6 min-w-0 rounded-xl border border-border bg-surface px-4 py-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id={`${sectionId}-heading`}
          className="text-2xl font-extrabold tracking-tight"
        >
          {preview ? "Reader preview" : "Reading order"}
        </h2>
        <p
          role="status"
          className="text-sm font-semibold tabular-nums text-muted-foreground"
        >
          {visible.length} of {guide.entries.length}{" "}
          {guide.entries.length === 1 ? "issue" : "issues"} shown
        </p>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-6">
        <fieldset
          className="min-w-0 space-y-4 rounded-lg border border-border bg-background p-4"
          aria-describedby={`${sectionId}-filter-hint`}
        >
          <legend className="sr-only">Reader filters</legend>
          <label className="block text-sm font-semibold">
            Character
            <select
              className={`${styles.field} mt-2 font-normal`}
              value={filters.characterId ?? ""}
              onChange={(event) => {
                const characterId = event.currentTarget.value;
                setFilters((current) => ({
                  ...current,
                  characterId,
                }));
              }}
            >
              <option value="">All characters</option>
              {characters.map((character) => (
                <option key={character.id} value={character.id}>
                  {character.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Team
            <select
              className={`${styles.field} mt-2 font-normal`}
              value={filters.teamId ?? ""}
              onChange={(event) => {
                const teamId = event.currentTarget.value;
                setFilters((current) => ({
                  ...current,
                  teamId,
                }));
              }}
            >
              <option value="">All teams</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              className="size-4 accent-ring"
              checked={filters.essentialsOnly ?? false}
              onChange={(event) => {
                const essentialsOnly = event.currentTarget.checked;
                setFilters((current) => ({
                  ...current,
                  essentialsOnly,
                }));
              }}
            />
            Essentials only
          </label>
          <Button
            type="button"
            variant="outline"
            onClick={() => setFilters({})}
          >
            Clear filters
          </Button>
          <p
            id={`${sectionId}-filter-hint`}
            className="text-sm text-muted-foreground"
          >
            Essential issues always stay. Optional issues must match every
            selected filter.
          </p>
        </fieldset>

        <div className="min-w-0 rounded-lg border border-border bg-background p-4 wrap-anywhere sm:p-5">
          {preview && (
            <>
              <h3 className="text-xl font-extrabold tracking-tight">
                {guide.title.trim() || "Untitled reading guide"}
              </h3>
              {guide.description.trim() && (
                <p className="mt-2 text-muted-foreground whitespace-pre-wrap">
                  {guide.description}
                </p>
              )}
            </>
          )}

          {visible.length === 0 ? (
            <div className="mt-4 rounded-md border border-dashed border-border p-4">
              <p className="font-semibold">
                {guide.entries.length === 0
                  ? "This guide is empty"
                  : "No issues match these filters"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {guide.entries.length === 0
                  ? preview
                    ? "Add issues to your guide to see them here."
                    : "There are no issues in this guide yet."
                  : "Clear the filters or choose a different character or team."}
              </p>
            </div>
          ) : (
            <ol role="list" className="mt-3 divide-y divide-border">
              {visible.map(({ entry, position }) => {
                const issue = issuesById.get(entry.issueId);
                if (!issue) return null;

                const tags = [
                  ...characters.filter((character) =>
                    entry.characterIds.includes(character.id),
                  ),
                  ...teams.filter((team) => entry.teamIds.includes(team.id)),
                  ...storyArcs.filter((arc) =>
                    entry.storyArcIds.includes(arc.id),
                  ),
                ].map((tag) => tag.name);

                return (
                  <li
                    key={entry.issueId}
                    value={position}
                    className="flex items-start gap-3 py-3"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-sm font-semibold tabular-nums">
                      <span className="sr-only">Position </span>
                      {position}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <IssueHeading className="font-bold">
                          {issue.series} #{issue.number}
                        </IssueHeading>
                        <span
                          className={
                            entry.relevance === "essential"
                              ? "rounded bg-primary px-2 py-0.5 text-sm font-semibold text-primary-foreground"
                              : "text-sm text-muted-foreground"
                          }
                        >
                          {entry.relevance === "essential"
                            ? "Essential"
                            : "Optional"}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {issue.title}
                      </p>
                      {entry.notes.trim() && (
                        <p className="mt-2 whitespace-pre-wrap">
                          {entry.notes}
                        </p>
                      )}
                      {tags.length > 0 && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          {tags.join(" · ")}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
