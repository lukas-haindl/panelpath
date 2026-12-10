"use client";

import Link from "next/link";
import { useState } from "react";
import { GuideCard } from "@/components/guide-card";
import { Button } from "@/components/ui/button";
import {
  emptyCatalogFilters,
  searchCatalog,
  type CatalogFilters,
  type GuideSort,
} from "@/lib/catalog-search";
import { mockGuides, mockInterests } from "@/lib/mock-catalog";
import { cn } from "@/lib/utils";

function FilterGroup<T extends string>({
  label,
  options,
  selected,
  onChange,
  allGuides = false,
}: {
  label: string;
  options: readonly T[];
  selected: readonly T[];
  onChange: (values: readonly T[]) => void;
  allGuides?: boolean;
}) {
  return (
    <fieldset className="mt-[17px] border-t border-border pt-[17px]">
      <legend className="sr-only">{label}</legend>
      <p
        aria-hidden="true"
        className="mb-[17px] text-[14px] leading-[17px] font-bold"
      >
        {label}
      </p>
      <div className="space-y-[17px]">
        {allGuides && (
          <label className="flex cursor-pointer items-center gap-2 text-[13px] leading-4 text-muted-foreground">
            <input
              type="checkbox"
              checked={!selected.length}
              onChange={() => onChange([])}
              className="size-3"
            />
            All guides
          </label>
        )}
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-[13px] leading-4 text-muted-foreground"
          >
            <input
              type="checkbox"
              className="size-3"
              checked={selected.includes(option)}
              onChange={(event) =>
                onChange(
                  event.target.checked
                    ? [...selected, option]
                    : selected.filter((value) => value !== option),
                )
              }
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
const sorts: readonly GuideSort[] = [
  "Relevance",
  "Most popular",
  "Trending",
  "Newest",
  "Shortest",
  "Longest",
];

export function SearchView({ initial }: { initial: CatalogFilters }) {
  const [filters, setFilters] = useState(initial);
  const [showFilters, setShowFilters] = useState(false);
  const results = searchCatalog(mockGuides, filters);
  function clear() {
    setFilters((current) => ({
      ...emptyCatalogFilters,
      query: current.query,
      sort: current.sort,
    }));
  }
  function removeChoice(value: string) {
    setFilters((current) => ({
      ...current,
      kinds: current.kinds.filter((choice) => choice !== value),
      experiences: current.experiences.filter((choice) => choice !== value),
      eras: current.eras.filter((choice) => choice !== value),
      lengths: current.lengths.filter((choice) => choice !== value),
      interestIds: current.interestIds.filter((choice) => choice !== value),
    }));
  }
  const active = [
    ...filters.kinds,
    ...filters.experiences,
    ...filters.eras,
    ...filters.lengths,
    ...mockInterests
      .filter((interest) => filters.interestIds.includes(interest.id))
      .map((interest) => interest.id),
  ];
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto min-h-[978px] max-w-[1440px] px-5 pt-8 pb-10 sm:px-8 sm:pt-11 xl:px-[72px]"
    >
      <h1 className="text-[32px] leading-[43px] font-bold sm:text-[36px]">
        Search reading guides
      </h1>
      <p className="mt-6 text-[16px] leading-[19px] text-muted-foreground">
        Find the perfect starting point for any story.
      </p>
      <div className="mt-6 grid items-start gap-7 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside
          aria-label="Search filters"
          className="rounded-[14px] border border-border bg-surface p-[21px] lg:min-h-[690px]"
        >
          <div className="flex items-center justify-between lg:block">
            <h2 className="hidden text-[22px] leading-[27px] font-bold lg:block">
              Filters
            </h2>
            <button
              type="button"
              className="min-h-11 text-[22px] font-bold lg:hidden"
              aria-expanded={showFilters}
              aria-controls="filter-options"
              onClick={() => setShowFilters((current) => !current)}
            >
              Filters {showFilters ? "−" : "+"}
            </button>
            <button
              type="button"
              className="text-[13px] leading-4 font-semibold text-brand hover:underline lg:mt-[17px]"
              onClick={clear}
            >
              Clear all
            </button>
          </div>
          <div
            id="filter-options"
            className={cn("lg:block", !showFilters && "hidden")}
          >
            <FilterGroup
              label="Type"
              options={["Character", "Team", "Event"] as const}
              selected={filters.kinds}
              allGuides
              onChange={(kinds) =>
                setFilters((current) => ({ ...current, kinds }))
              }
            />
            <FilterGroup
              label="Experience"
              options={["Beginner", "Intermediate", "Completionist"] as const}
              selected={filters.experiences}
              onChange={(experiences) =>
                setFilters((current) => ({ ...current, experiences }))
              }
            />
            <FilterGroup
              label="Era"
              options={["Modern", "Classic"] as const}
              selected={filters.eras}
              onChange={(eras) =>
                setFilters((current) => ({ ...current, eras }))
              }
            />
            <FilterGroup
              label="Length"
              options={
                ["Under 20 issues", "20–50 issues", "50+ issues"] as const
              }
              selected={filters.lengths}
              onChange={(lengths) =>
                setFilters((current) => ({ ...current, lengths }))
              }
            />
          </div>
        </aside>
        <section aria-label="Search results" className="min-w-0 space-y-[18px]">
          <h2 className="sr-only">Matching reading guides</h2>
          <label className="sr-only" htmlFor="catalog-query">
            Search reading guides
          </label>
          <input
            id="catalog-query"
            type="search"
            value={filters.query}
            maxLength={200}
            onChange={(event) =>
              setFilters((current) => ({
                ...current,
                query: event.target.value,
              }))
            }
            placeholder="Search reading guides"
            className="h-[54px] w-full rounded-[10px] border border-border bg-surface px-4 text-[17px] font-medium"
          />
          <div className="flex min-h-9 flex-wrap items-center gap-2">
            {active.map((choice) => (
              <button
                key={choice}
                type="button"
                aria-label={`Remove ${mockInterests.find((interest) => interest.id === choice)?.name ?? choice} filter`}
                onClick={() => removeChoice(choice)}
                className="min-h-9 rounded-full border border-brand bg-selected px-[14px] text-[13px] text-brand"
              >
                {mockInterests.find((interest) => interest.id === choice)
                  ?.name ?? choice}
                <span className="ml-2" aria-hidden="true">
                  ×
                </span>
              </button>
            ))}
            {!filters.kinds.length && (
              <span className="rounded-full border border-border bg-surface px-6 py-[10px] text-[13px] leading-4 text-muted-foreground">
                All guides
              </span>
            )}
            <label className="ml-auto flex items-center gap-1 text-[14px]">
              Sort:
              <select
                aria-label="Sort guides"
                value={filters.sort}
                onChange={(event) => {
                  const sort = sorts.find(
                    (option) => option === event.target.value,
                  );
                  if (sort) setFilters((current) => ({ ...current, sort }));
                }}
                className="min-h-9 max-w-full bg-transparent py-1"
              >
                {sorts.map((sort) => (
                  <option key={sort}>{sort}</option>
                ))}
              </select>
            </label>
          </div>
          <p
            role="status"
            className="text-[15px] leading-[18px] font-medium text-muted-foreground"
          >
            {results.length} matching reading{" "}
            {results.length === 1 ? "guide" : "guides"}
          </p>
          <div className="space-y-[18px]">
            {results.map((guide) => (
              <div
                key={guide.id}
                className="grid items-center gap-5 min-[86.25rem]:grid-cols-[416px_minmax(0,1fr)]"
              >
                <GuideCard guide={guide} />
                <div className="hidden min-h-[140px] max-w-[530px] flex-col justify-center gap-3 rounded-xl bg-surface p-[18px] min-[86.25rem]:flex">
                  <h3 className="text-[16px] leading-[19px] font-semibold">
                    {guide.descriptionHeading}
                  </h3>
                  <p className="text-[14px] leading-[17px] text-muted-foreground">
                    A curated reading order with essential issues, optional
                    stories and clear starting points.
                  </p>
                  <Link
                    className="text-[13px] leading-4 font-semibold text-brand hover:underline"
                    href={`/guides/${guide.slug}`}
                  >
                    Open guide<span className="sr-only">: {guide.title}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          {!results.length && (
            <div className="rounded-[14px] border border-border bg-surface p-7">
              <h2 className="text-xl font-bold">No guides found</h2>
              <p className="mt-3 text-muted-foreground">
                Try a different search or clear your filters.
              </p>
              <Button variant="outline" className="mt-5" onClick={clear}>
                Clear filters
              </Button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
