"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { comicCatalog } from "@/lib/fictional-catalog";
import { draftLimits } from "@/lib/local-draft";
import { addIssue, moveIssue } from "@/lib/reading-guide";

import { CatalogPanel } from "./catalog-panel";
import styles from "./editor.module.css";
import { EntryOrder } from "./entry-order";
import { ReaderPreview } from "./reader-preview";
import { useLocalDraft } from "@/components/use-local-draft";

const issuesById = new Map(comicCatalog.map((issue) => [issue.id, issue]));

export function ReadingGuideEditor() {
  const { guide, setGuide, status, notice, discardDraft } = useLocalDraft();
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [editorVersion, setEditorVersion] = useState(0);
  const titleRef = useRef<HTMLInputElement>(null);
  const resetRef = useRef<HTMLButtonElement>(null);
  const [announcement, setAnnouncement] = useState("");

  if (status === "loading") {
    return (
      <p role="status" className="py-6 text-muted-foreground">
        Loading your local draft…
      </p>
    );
  }

  return (
    <>
      <section
        aria-label="Local draft storage"
        className="mb-6 border-y border-border py-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-semibold">One draft, on this browser only</p>
            <p role="status" className="mt-1 text-sm text-muted-foreground">
              {status === "session-only"
                ? notice === "discard-failed"
                  ? "The saved copy could not be removed. Your current work is still here; a previous draft may return after reload."
                  : "Browser storage is unavailable. Changes stay in this editor session only; leaving or reloading may lose changes or restore an older draft."
                : notice === "invalid"
                  ? "The saved draft was invalid and could not be restored. Start a new draft or discard the saved copy."
                  : notice === "obsolete"
                    ? "The saved draft uses an unsupported version. Start a new draft or discard the saved copy."
                    : notice === "restored"
                      ? "Your saved draft has been restored. Further changes save automatically."
                      : notice === "discarded"
                        ? "Draft discarded. Your next changes will start a new local draft."
                        : status === "saved"
                          ? "Changes saved on this browser."
                          : "Your changes will save automatically on this browser."}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              This draft is not backed up, synced, or shared. Only the latest
              local copy is kept.
            </p>
          </div>
          <Button
            ref={resetRef}
            type="button"
            variant="outline"
            onClick={() => setConfirmDiscard(true)}
          >
            Reset draft
          </Button>
        </div>
        {confirmDiscard && (
          <div
            role="group"
            aria-label="Discard draft confirmation"
            className="mt-4 border-t border-border pt-4"
          >
            <p className="text-sm">
              Discard this draft and its saved copy? This cannot be undone.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button
                type="button"
                onClick={() => {
                  if (!discardDraft()) return;
                  setConfirmDiscard(false);
                  setEditorVersion((current) => current + 1);
                  setAnnouncement("Draft discarded.");
                  requestAnimationFrame(() => titleRef.current?.focus());
                }}
              >
                Discard draft
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setConfirmDiscard(false);
                  requestAnimationFrame(() => resetRef.current?.focus());
                }}
              >
                Keep editing
              </Button>
            </div>
          </div>
        )}
      </section>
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
                ref={titleRef}
                maxLength={draftLimits.title}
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
                maxLength={draftLimits.description}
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
            key={editorVersion}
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
      <ReaderPreview
        key={editorVersion}
        guide={guide}
        issuesById={issuesById}
      />
    </>
  );
}
