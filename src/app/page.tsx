import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { demoGuides } from "@/lib/demo-guides";
import { characters, teams } from "@/lib/fictional-catalog";
import { getDiscoveryGuides, getSpotlightGuides } from "@/lib/guide-discovery";

import { GuideDiscovery } from "./guide-discovery";

const repositoryUrl = "https://github.com/lukas-haindl/panelpath";

export default function Home() {
  const spotlights = getSpotlightGuides(demoGuides);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1">
        <div className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          <header className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-bold tracking-widest text-muted-foreground uppercase">
                A way into the story
              </p>
              <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.05] font-black tracking-[-0.06em] text-balance">
                Which characters or teams do you like?
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Start with a favorite. Find a reading path through our original
                fictional city, one comic issue at a time.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/guides/new">
                Create a guide
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </header>

          <GuideDiscovery
            guides={getDiscoveryGuides(demoGuides)}
            characters={characters}
            teams={teams}
          />

          <section
            aria-labelledby="hot-guides-heading"
            className="mt-10 border-t-2 border-foreground pt-7 sm:mt-14"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="hot-guides-heading"
                className="text-2xl font-extrabold tracking-tight"
              >
                Current Hot Guides
              </h2>
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                Editor's demo picks
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              A curated demo selection, not live rankings or community
              analytics.
            </p>
            <ul role="list" className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {spotlights.map((guide) => (
                <li key={guide.id} className="border-b border-border py-4">
                  <h3 className="text-lg font-bold">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="underline decoration-border underline-offset-4 hover:decoration-foreground"
                    >
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {guide.reason} · {guide.issueCount} issues
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted-foreground sm:px-8">
          <span>PanelPath · Open source · MIT licensed</span>
          <a
            href={`${repositoryUrl}/issues`}
            className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline"
          >
            Give feedback on GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
