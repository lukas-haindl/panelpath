import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";
import { AppFooter } from "@/components/app-footer";
import { Button } from "@/components/ui/button";

import { ReadingGuideEditor } from "./reading-guide-editor";

export const metadata: Metadata = {
  title: "Create a reading guide — PanelPath",
  description:
    "Build an issue-by-issue reading order and try the reader filters.",
};

export default function NewGuidePage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <h1 className="text-4xl leading-tight font-black tracking-[-0.06em] sm:text-5xl">
              Create a reading guide
            </h1>
            <p className="mt-3 text-muted-foreground">
              Build a reading order and preview what readers can filter.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Keep one draft on this browser. No account or public publishing.
            </p>
          </div>
          <Button asChild variant="outline">
            <a href="#reader-preview">Jump to reader preview</a>
          </Button>
        </div>
        <ReadingGuideEditor />
      </main>
      <AppFooter />
    </>
  );
}
