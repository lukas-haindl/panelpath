"use client";

import Link from "next/link";
import { GuideCard } from "@/components/guide-card";
import { useAppPreferences } from "@/components/use-app-preferences";
import { recommendGuides } from "@/lib/catalog-search";
import { mockGuides, mockInterests, type MockGuide } from "@/lib/mock-catalog";

function GuideSection({
  title,
  description,
  guides,
  href,
}: {
  title: string;
  description: string;
  guides: readonly MockGuide[];
  href: string;
}) {
  return (
    <section aria-label={title} className="space-y-[10px]">
      <div className="flex min-h-8 max-w-[1088px] items-center justify-between gap-4">
        <h2 className="text-[24px] leading-[29px] font-bold">{title}</h2>
        <Link
          href={href}
          className="text-[13px] font-semibold text-brand hover:underline"
        >
          View all<span className="sr-only"> {title.toLowerCase()} guides</span>
        </Link>
      </div>
      <p className="text-[14px] leading-[17px] text-muted-foreground">
        {description}
      </p>
      {guides.length ? (
        <div className="grid items-stretch gap-6 md:grid-cols-2 min-[75rem]:grid-cols-3">
          {guides.slice(0, 3).map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      ) : (
        <div className="rounded-[14px] border border-border bg-surface p-6">
          <p>No demo guides match these interests yet.</p>
          <Link
            className="mt-3 inline-block text-sm font-semibold text-brand"
            href="/onboarding"
          >
            Choose different interests
          </Link>
        </div>
      )}
    </section>
  );
}

export function DiscoverView() {
  const { data } = useAppPreferences();
  const selected = mockInterests
    .filter((interest) => data.interests.includes(interest.id))
    .map((interest) => interest.name);
  const interestQuery = data.interests.length
    ? `?interests=${encodeURIComponent(data.interests.join(","))}`
    : "";
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-[1088px] max-w-[1440px] flex-col gap-6 px-5 pt-8 pb-10 sm:px-8 sm:pt-11 xl:px-[72px]"
    >
      <h1 className="text-[32px] leading-[43px] font-bold sm:text-[36px]">
        Find your next story.
      </h1>
      <p className="text-[16px] leading-[19px] text-muted-foreground">
        Handpicked reading guides for the characters and teams you follow.
      </p>
      <GuideSection
        title="For you"
        description={
          selected.length
            ? `Based on ${new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(selected)}.`
            : "Handpicked starting points. Choose interests to make them yours."
        }
        guides={recommendGuides(mockGuides, data.interests)}
        href={`/search${interestQuery}`}
      />
      <GuideSection
        title="Trending now"
        description="The stories everyone is discovering this week."
        guides={[...mockGuides].sort((a, b) => b.trending - a.trending)}
        href="/search?sort=Trending"
      />
      <GuideSection
        title="Popular reading guides"
        description="Community favorites worth adding to your list."
        guides={[...mockGuides].sort((a, b) => b.popularity - a.popularity)}
        href="/search?sort=Most+popular"
      />
    </main>
  );
}
