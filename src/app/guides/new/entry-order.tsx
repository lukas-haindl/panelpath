import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  GripVertical,
  Trash2,
} from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";

import { Button } from "@/components/ui/button";
import { characters, storyArcs, teams } from "@/lib/fictional-catalog";
import { draftLimits } from "@/lib/local-draft";
import type { ComicIssue, ReadingGuideEntry } from "@/lib/reading-guide";
import { cn } from "@/lib/utils";

import styles from "./editor.module.css";

type EntryChanges = Partial<Omit<ReadingGuideEntry, "issueId">>;

const tagGroups = [
  { label: "Characters", field: "characterIds", options: characters },
  { label: "Teams", field: "teamIds", options: teams },
  { label: "Story arcs", field: "storyArcIds", options: storyArcs },
] as const;

export function EntryOrder({
  entries,
  issuesById,
  onMove,
  onRemove,
  onEdit,
}: {
  entries: readonly ReadingGuideEntry[];
  issuesById: ReadonlyMap<string, ComicIssue>;
  onMove: (issueId: string, position: number) => void;
  onRemove: (issueId: string) => void;
  onEdit: (issueId: string, changes: EntryChanges) => void;
}) {
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null);
  const [dropIndex, setDropIndex] = useState<number | null>(null);
  const drag = useRef<{ pointerId: number; sourceIndex: number } | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  function dropTarget(event: PointerEvent<HTMLSpanElement>) {
    const row = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>("[data-order-index]");
    return row && listRef.current?.contains(row)
      ? Number(row.dataset.orderIndex)
      : null;
  }

  function startDrag(event: PointerEvent<HTMLSpanElement>, index: number) {
    if (event.button !== 0 || drag.current || entries.length < 2) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointerId: event.pointerId, sourceIndex: index };
  }

  function clearDrag(pointerId: number) {
    if (drag.current?.pointerId !== pointerId) return;

    drag.current = null;
    setDropIndex(null);
  }

  function removeIssue(issueId: string, index: number) {
    onRemove(issueId);
    if (expandedIssue === issueId) setExpandedIssue(null);
    requestAnimationFrame(() => {
      const buttons =
        listRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-edit-entry]",
        );
      const next =
        buttons?.[index] ?? buttons?.[index - 1] ?? headingRef.current;
      next?.focus();
    });
  }

  return (
    <section
      aria-labelledby="order-heading"
      className="rounded-xl border border-border bg-background px-4 py-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="order-heading"
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-extrabold tracking-tight"
        >
          Reading order
        </h2>
        <p className="text-sm font-semibold tabular-nums text-muted-foreground">
          {entries.length} {entries.length === 1 ? "issue" : "issues"}
        </p>
      </div>
      {entries.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-border bg-surface px-4 py-7 text-center">
          <p className="font-semibold">Your guide is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Add issues from the catalog to start your reading order.
          </p>
          <a
            href="#comic-catalog"
            className="mt-3 inline-block text-sm font-semibold underline underline-offset-4"
          >
            Browse issues
          </a>
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm text-muted-foreground">
            Drag by the handle or use the move up and down buttons. Edit an
            issue to add notes, tags, and relevance.
          </p>
          <ol ref={listRef} role="list" className="mt-4 space-y-3">
            {entries.map((entry, index) => {
              const issue = issuesById.get(entry.issueId);
              if (!issue) return null;

              const name = `${issue.series} #${issue.number}`;
              const detailsId = `details-${issue.id}`;
              const expanded = expandedIssue === issue.id;
              return (
                <li
                  key={issue.id}
                  data-order-index={index}
                  className={cn(
                    "rounded-lg border border-border bg-surface",
                    dropIndex === index && "border-ring outline-2 outline-ring",
                  )}
                >
                  <div className="flex flex-wrap items-start gap-2 p-3">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 touch-none cursor-grab place-items-center rounded-md text-muted-foreground active:cursor-grabbing"
                      onPointerDown={(event) => startDrag(event, index)}
                      onPointerMove={(event) => {
                        if (drag.current?.pointerId !== event.pointerId) return;
                        const destination = dropTarget(event);
                        setDropIndex(
                          destination === drag.current.sourceIndex
                            ? null
                            : destination,
                        );
                      }}
                      onPointerUp={(event) => {
                        if (drag.current?.pointerId !== event.pointerId) return;
                        const destination = dropTarget(event);
                        clearDrag(event.pointerId);
                        if (destination !== null && destination !== index)
                          onMove(issue.id, destination);
                      }}
                      onPointerCancel={(event) => clearDrag(event.pointerId)}
                      onLostPointerCapture={(event) =>
                        clearDrag(event.pointerId)
                      }
                    >
                      <GripVertical size={18} />
                    </span>
                    <div className="min-w-0 flex-[1_1_11rem]">
                      <h3 className="font-bold">
                        <span className="mr-2 text-sm tabular-nums text-muted-foreground">
                          {index + 1}.
                        </span>
                        {name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {entry.relevance === "essential"
                          ? "Essential"
                          : "Optional"}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={`Move ${name} up`}
                        aria-disabled={index === 0}
                        title="Move up"
                        className="aria-disabled:cursor-default aria-disabled:opacity-50"
                        onClick={(event) => {
                          if (index === 0) return;
                          const button = event.currentTarget;
                          onMove(issue.id, index - 1);
                          requestAnimationFrame(() => button.focus());
                        }}
                      >
                        <ArrowUp aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={`Move ${name} down`}
                        aria-disabled={index === entries.length - 1}
                        title="Move down"
                        className="aria-disabled:cursor-default aria-disabled:opacity-50"
                        onClick={(event) => {
                          if (index === entries.length - 1) return;
                          const button = event.currentTarget;
                          onMove(issue.id, index + 1);
                          requestAnimationFrame(() => button.focus());
                        }}
                      >
                        <ArrowDown aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        aria-label={`Edit ${name}`}
                        aria-expanded={expanded}
                        aria-controls={detailsId}
                        data-edit-entry
                        onClick={() =>
                          setExpandedIssue(expanded ? null : issue.id)
                        }
                      >
                        Edit
                        <ChevronDown
                          aria-hidden="true"
                          className={expanded ? "rotate-180" : undefined}
                        />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={`Remove ${name}`}
                        title="Remove issue"
                        onClick={() => removeIssue(issue.id, index)}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                  <div
                    id={detailsId}
                    hidden={!expanded}
                    className="space-y-4 border-t border-border p-4"
                  >
                    <label className="block text-sm font-semibold">
                      Relevance
                      <select
                        className={`${styles.field} mt-2 font-normal`}
                        value={entry.relevance}
                        onChange={(event) =>
                          onEdit(issue.id, {
                            relevance:
                              event.target.value === "essential"
                                ? "essential"
                                : "optional",
                          })
                        }
                      >
                        <option value="optional">Optional</option>
                        <option value="essential">Essential</option>
                      </select>
                    </label>
                    <label className="block text-sm font-semibold">
                      Notes{" "}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                      <textarea
                        maxLength={draftLimits.notes}
                        rows={2}
                        value={entry.notes}
                        onChange={(event) =>
                          onEdit(issue.id, { notes: event.target.value })
                        }
                        className={`${styles.field} mt-2 resize-y font-normal`}
                      />
                    </label>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {tagGroups.map(({ label, field, options }) => (
                        <fieldset key={field} className="min-w-0">
                          <legend className="text-sm font-semibold">
                            {label}
                          </legend>
                          {options.map((tag) => (
                            <label
                              key={tag.id}
                              className="flex min-h-9 cursor-pointer items-center gap-2 text-sm"
                            >
                              <input
                                type="checkbox"
                                className="size-4 shrink-0 accent-ring"
                                checked={entry[field].includes(tag.id)}
                                onChange={(event) =>
                                  onEdit(issue.id, {
                                    [field]: event.target.checked
                                      ? [...entry[field], tag.id]
                                      : entry[field].filter(
                                          (id) => id !== tag.id,
                                        ),
                                  })
                                }
                              />
                              {tag.name}
                            </label>
                          ))}
                        </fieldset>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}
