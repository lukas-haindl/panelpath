"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  filterDiscoveryGuides,
  type DiscoveryGuide,
  type DiscoveryInterests,
} from "@/lib/guide-discovery";
import type { Character, Team } from "@/lib/reading-guide";

export function GuideDiscovery({
  guides,
  characters,
  teams,
}: {
  guides: readonly DiscoveryGuide[];
  characters: readonly Character[];
  teams: readonly Team[];
}) {
  const [interests, setInterests] = useState<DiscoveryInterests>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const visible = filterDiscoveryGuides(guides, interests);
  const groups = [
    { label: "Characters", field: "characterId", options: characters },
    { label: "Teams", field: "teamId", options: teams },
  ] as const;

  return (
    <>
      <section
        aria-label="Choose your interests"
        className="border-y border-border py-7 sm:py-8"
      >
        <p id="interest-hint" className="mb-5 text-sm text-muted-foreground">
          Pick one character and/or one team. Select again to remove a choice.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
          {groups.map(({ label, field, options }) => (
            <fieldset key={field} aria-describedby="interest-hint">
              <legend className="mb-3 text-sm font-bold">{label}</legend>
              <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                  <Button
                    key={option.id}
                    type="button"
                    variant="outline"
                    aria-pressed={interests[field] === option.id}
                    className="rounded-full aria-pressed:border-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                    onClick={() =>
                      setInterests((current) => ({
                        ...current,
                        [field]:
                          current[field] === option.id ? undefined : option.id,
                      }))
                    }
                  >
                    {option.name}
                  </Button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href="#recommended-guides"
            onClick={() => setInterests({})}
            className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
          >
            Skip — show all guides
          </a>
          <Button
            type="button"
            variant="outline"
            onClick={() => setInterests({})}
          >
            Clear interests
          </Button>
        </div>
      </section>

      <section aria-labelledby="recommended-guides" className="pt-9 sm:pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="recommended-guides"
            ref={headingRef}
            tabIndex={-1}
            className="scroll-mt-6 text-3xl font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Your reading paths
          </h2>
          <p
            role="status"
            className="text-sm font-semibold text-muted-foreground"
          >
            {visible.length} {visible.length === 1 ? "guide" : "guides"} to
            explore
          </p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {interests.characterId || interests.teamId
            ? "Guides focused on your choices. Choose a title to start reading."
            : "Three curated starting points. Choose a title to start reading."}
        </p>
        {visible.length === 0 ? (
          <div className="border-b border-border py-8">
            <h3 className="text-xl font-bold">
              No guides match both interests yet.
            </h3>
            <p className="mt-2 max-w-lg text-muted-foreground">
              Try a different character or team, or clear your choices to
              explore all our demo guides.
            </p>
            <Button
              className="mt-5"
              type="button"
              onClick={() => {
                setInterests({});
                headingRef.current?.focus();
              }}
            >
              Show all guides
            </Button>
          </div>
        ) : (
          <ul role="list" className="mt-3 divide-y divide-border">
            {visible.map((guide) => (
              <li
                key={guide.id}
                className="grid gap-3 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8"
              >
                <div className="min-w-0">
                  <h3 className="text-2xl font-extrabold tracking-tight">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="group inline-flex items-start gap-2 underline decoration-border underline-offset-4 hover:decoration-foreground"
                    >
                      {guide.title}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                    {guide.description}
                  </p>
                  <p className="mt-3 text-sm font-semibold">
                    {characters
                      .filter((tag) =>
                        guide.interests.characterIds.includes(tag.id),
                      )
                      .map((tag) => tag.name)
                      .join(" · ")}
                    <span className="mx-2 text-border" aria-hidden="true">
                      /
                    </span>
                    {teams
                      .filter((tag) => guide.interests.teamIds.includes(tag.id))
                      .map((tag) => tag.name)
                      .join(" · ")}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground sm:pt-1">
                  {guide.issueCount} issues · Fictional demo
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
