"use client";

import { useState } from "react";

import { comicCatalog } from "@/lib/fictional-catalog";
import { addIssue, moveIssue, type ReadingGuide } from "@/lib/reading-guide";

import { CatalogPanel } from "./catalog-panel";
import styles from "./editor.module.css";
import { EntryOrder } from "./entry-order";
import { ReaderPreview } from "./reader-preview";

const issuesById = new Map(comicCatalog.map((issue) => [issue.id, issue]));

export function ReadingGuideEditor() {
  const [guide, setGuide] = useState<ReadingGuide>({
    title: "",
    description: "",
    entries: [],
  });
  const [announcement, setAnnouncement] = useState("");

  return (
    <>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          <section
            aria-labelledby="details-heading"
            className="rounded-xl border border-border bg-surface px-4 py-5 sm:p-6"
          >
            <h2
              id="details-heading"
              className="text-2xl font-extrabold tracking-tight"
            >
              Guide details
            </h2>
            <label className="mt-4 block text-sm font-semibold">
              Guide title
              <input
                value={guide.title}
                onChange={(event) => {
                  const title = event.currentTarget.value;
                  setGuide((current) => ({
                    ...current,
                    title,
                  }));
                }}
                placeholder="e.g. An Orbit City reading order"
                className={`${styles.field} mt-2 font-normal`}
              />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              Description
              <textarea
                rows={3}
                value={guide.description}
                onChange={(event) => {
                  const description = event.currentTarget.value;
                  setGuide((current) => ({
                    ...current,
                    description,
                  }));
                }}
                placeholder="Who is this guide for?"
                className={`${styles.field} mt-2 resize-y font-normal`}
              />
            </label>
          </section>
          <EntryOrder
            entries={guide.entries}
            issuesById={issuesById}
            onMove={(issueId, toIndex) => {
              setGuide((current) => moveIssue(current, issueId, toIndex));
              const issue = issuesById.get(issueId);
              if (issue)
                setAnnouncement(
                  `Moved ${issue.series} #${issue.number} to position ${toIndex + 1} of ${guide.entries.length}.`,
                );
            }}
            onRemove={(issueId) => {
              setGuide((current) => ({
                ...current,
                entries: current.entries.filter(
                  (entry) => entry.issueId !== issueId,
                ),
              }));
              const issue = issuesById.get(issueId);
              if (issue)
                setAnnouncement(`Removed ${issue.series} #${issue.number}.`);
            }}
            onEdit={(issueId, changes) => {
              setGuide((current) => ({
                ...current,
                entries: current.entries.map((entry) =>
                  entry.issueId === issueId ? { ...entry, ...changes } : entry,
                ),
              }));
            }}
          />
        </div>
        <CatalogPanel
          addedIssues={new Set(guide.entries.map((entry) => entry.issueId))}
          onAdd={(issue) => {
            setGuide((current) => addIssue(current, issue.id));
            setAnnouncement(
              `Added ${issue.series} #${issue.number} to the reading order.`,
            );
          }}
        />
      </div>
      <ReaderPreview guide={guide} issuesById={issuesById} />
    </>
  );
}
