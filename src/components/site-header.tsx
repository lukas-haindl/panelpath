"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profileInitials } from "@/lib/app-preferences";
import { Wordmark } from "@/components/wordmark";
import { useAppPreferences } from "@/components/use-app-preferences";

export function SiteHeader({ searchQuery = "" }: { searchQuery?: string }) {
  const pathname = usePathname();
  const { data } = useAppPreferences();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-surface focus:p-4"
      >
        Skip to content
      </a>
      <header className="bg-surface">
        <div className="mx-auto flex min-h-24 max-w-[1440px] flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4 sm:px-8 lg:gap-x-7 xl:px-12">
          <Wordmark className="mr-auto md:mr-0 md:w-[200px]" />
          <nav
            aria-label="Main navigation"
            className="order-3 flex w-full gap-7 md:order-none md:w-auto"
          >
            <Link
              href="/discover"
              aria-current={pathname === "/discover" ? "page" : undefined}
              className="inline-flex min-h-8 items-center text-[15px] font-semibold text-muted-foreground aria-[current=page]:text-brand"
            >
              Discover
            </Link>
            <Link
              href="/profile?tab=following"
              className="inline-flex min-h-8 items-center text-[15px] font-medium text-muted-foreground hover:text-brand"
            >
              My library
            </Link>
          </nav>
          <div
            aria-hidden="true"
            className="hidden w-[230px] shrink-0 min-[86.25rem]:block"
          />
          <form
            role="search"
            action="/search"
            className="order-4 w-full min-w-0 md:order-none md:ml-auto md:w-[min(28vw,390px)] min-[86.25rem]:ml-0"
          >
            <label className="sr-only" htmlFor="global-search">
              Search guides, characters, teams
            </label>
            <input
              id="global-search"
              type="search"
              name="q"
              defaultValue={searchQuery}
              key={searchQuery}
              placeholder="Search guides, characters, teams..."
              className="h-[46px] w-full rounded-[10px] bg-background px-[14px] text-[14px] leading-[17px] placeholder:text-muted-foreground"
            />
          </form>
          <div
            aria-hidden="true"
            className="hidden w-3 shrink-0 min-[86.25rem]:block"
          />
          <Link
            href="/profile"
            aria-label={`${data.profile.name}'s profile`}
            className="grid size-12 shrink-0 place-items-center rounded-full bg-selected text-[15px] font-bold text-brand"
          >
            {profileInitials(data.profile.name)}
          </Link>
        </div>
      </header>
    </>
  );
}
