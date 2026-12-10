"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAppPreferences } from "@/components/use-app-preferences";

export function AppFooter() {
  const { durable } = useAppPreferences();
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pt-4 pb-8 text-xs text-muted-foreground sm:px-8 xl:px-[72px]">
      <div>
        <p>
          Local demo · Catalog, rankings and profile activity are simulated.
        </p>
        {!durable && (
          <p role="status" className="mt-2">
            Storage unavailable: preferences and profile changes last for this
            session only.
          </p>
        )}
      </div>
      <nav
        aria-label="More options"
        className="flex flex-wrap items-center gap-5"
      >
        <Link className="hover:text-brand" href="/guides/new">
          Create a guide
        </Link>
        <Link className="hover:text-brand" href="/guides">
          Fictional demo guides
        </Link>
        <Link className="hover:text-brand" href="/onboarding">
          Edit interests
        </Link>
        <ThemeToggle />
      </nav>
    </footer>
  );
}
