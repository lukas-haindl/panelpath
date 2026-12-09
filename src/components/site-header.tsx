import { BookOpen, CodeXml } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const repositoryUrl = "https://github.com/lukas-haindl/panelpath";

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-background focus:p-4"
      >
        Skip to content
      </a>
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-18 max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight"
          >
            <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground">
              <BookOpen aria-hidden="true" size={19} strokeWidth={2.5} />
            </span>
            PanelPath
          </Link>
          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            <Button asChild variant="outline">
              <Link href="/guides">Demo guides</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={repositoryUrl}>
                <CodeXml aria-hidden="true" />
                GitHub
              </a>
            </Button>
            <ThemeToggle />
          </nav>
        </div>
      </header>
    </>
  );
}
