import type { Metadata } from "next";
import { AppFooter } from "@/components/app-footer";
import { SiteHeader } from "@/components/site-header";
import { mockInterests } from "@/lib/mock-catalog";
import {
  emptyCatalogFilters,
  type CatalogFilters,
  type GuideSort,
} from "@/lib/catalog-search";
import { SearchView } from "./search-view";

export const metadata: Metadata = {
  title: "Search reading guides — PanelPath",
};
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.slice(0, 200) : "";
  const sortOptions: readonly GuideSort[] = [
    "Relevance",
    "Most popular",
    "Trending",
    "Newest",
    "Shortest",
    "Longest",
  ];
  const sort =
    sortOptions.find((option) => option === params.sort) ?? "Relevance";
  const interestIds =
    typeof params.interests === "string"
      ? [...new Set(params.interests.slice(0, 200).split(","))].filter((id) =>
          mockInterests.some((interest) => interest.id === id),
        )
      : [];
  const initial: CatalogFilters = {
    ...emptyCatalogFilters,
    query,
    sort,
    interestIds,
    eras:
      params.era === "Modern" || params.era === "Classic" ? [params.era] : [],
  };
  return (
    <>
      <SiteHeader searchQuery={query} />
      <SearchView key={JSON.stringify(initial)} initial={initial} />
      <AppFooter />
    </>
  );
}
