import type { Metadata } from "next";
import Link from "next/link";

import { GuideTags } from "@/components/guide-tags";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { demoGuides } from "@/lib/demo-guides";

export const metadata: Metadata = {
  title: "Demo reading guides — PanelPath",
  description:
    "Explore three original fictional reading guides, with optional detours and essential issues.",
};

export default function DemoGuidesPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-3xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14"
      >
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
          Demo reading guides
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Explore our original fictional city from above the clouds or below the
          grid. These are curated demos, ready to read without an account.
        </p>
        <ul role="list" className="mt-8 divide-y divide-border">
          {demoGuides.map((guide) => (
            <li key={guide.id} className="py-7">
              <h2 className="text-2xl font-extrabold tracking-tight">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="underline decoration-border underline-offset-4 hover:decoration-foreground"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">
                {guide.entries.length} issues · Fictional demo
              </p>
              <p className="mt-3 text-muted-foreground">{guide.description}</p>
              <GuideTags guide={guide} />
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/guides/new">Create your own guide</Link>
        </Button>
      </main>
    </>
  );
}
