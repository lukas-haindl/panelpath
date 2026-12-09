import { Check, Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { comicCatalog } from "@/lib/fictional-catalog";
import type { ComicIssue } from "@/lib/reading-guide";

import styles from "./editor.module.css";

export function CatalogPanel({
  addedIssues,
  onAdd,
}: {
  addedIssues: ReadonlySet<ComicIssue["id"]>;
  onAdd: (issue: ComicIssue) => void;
}) {
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = comicCatalog.filter((issue) => {
    const text =
      `${issue.series} #${issue.number} ${issue.title} ${issue.synopsis}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  return (
    <section
      id="comic-catalog"
      tabIndex={-1}
      aria-labelledby="catalog-heading"
      className="rounded-xl border border-border bg-surface px-4 py-5 sm:p-6"
    >
      <h2
        id="catalog-heading"
        className="text-2xl font-extrabold tracking-tight"
      >
        Comic catalog
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Fictional issues, including the Signal Lost crossover.
      </p>
      <label
        htmlFor="catalog-search"
        className="mt-5 block text-sm font-semibold"
      >
        Search issues
      </label>
      <input
        id="catalog-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Series, issue, or title"
        className={`${styles.field} mt-2`}
      />
      <p role="status" className="my-3 text-sm text-muted-foreground">
        {matches.length} {matches.length === 1 ? "issue" : "issues"} found
      </p>

      {matches.length === 0 ? (
        <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
          No issues match your search. Try a different title or series.
        </p>
      ) : (
        <ul
          role="list"
          className="divide-y divide-border rounded-lg border border-border bg-background"
        >
          {matches.map((issue) => {
            const added = addedIssues.has(issue.id);
            const issueName = `${issue.series} #${issue.number}`;

            return (
              <li key={issue.id} className="flex items-start gap-3 p-3">
                <span
                  className={styles.cover}
                  data-series={issue.series}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{issueName}</h3>
                  <p className="text-sm text-muted-foreground">{issue.title}</p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-disabled={added}
                  aria-label={added ? `${issueName} added` : `Add ${issueName}`}
                  title={added ? "Added to guide" : "Add to guide"}
                  className="aria-disabled:cursor-default aria-disabled:opacity-60"
                  onClick={() => {
                    if (!added) onAdd(issue);
                  }}
                >
                  {added ? (
                    <Check aria-hidden="true" />
                  ) : (
                    <Plus aria-hidden="true" />
                  )}
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
