import { BookOpen, CodeXml } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const repositoryUrl = "https://github.com/lukas-haindl/panelpath";

const exampleIssues = [
  {
    title: "Orbit City #1",
    note: "Meet the crew and learn how the city stays in orbit.",
  },
  {
    title: "Signal Lost #3",
    note: "Read this crossover next to see who sent the distress call.",
  },
  {
    title: "Orbit City #2",
    note: "Return to the main series for the fallout.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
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
            className="flex items-center gap-2 sm:gap-3"
          >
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

      <main id="main" tabIndex={-1} className="flex-1">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-14 pb-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:py-24">
          <div>
            <h1 className="text-[clamp(2.9rem,7vw,5.6rem)] leading-[0.95] font-black tracking-[-0.07em] text-balance">
              Find your way through comics.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              PanelPath is an open-source project for building and sharing comic
              reading guides, one issue at a time.
            </p>
            <Button asChild className="mt-8">
              <a href="#example-guide">View an example guide</a>
            </Button>
          </div>

          <div className={styles.illustration} aria-hidden="true">
            <div className={`${styles.panel} ${styles.sun}`} />
            <div className={`${styles.panel} ${styles.satellite}`} />
            <div className={`${styles.panel} ${styles.skyline}`} />
          </div>
        </section>

        <section
          id="example-guide"
          aria-labelledby="example-title"
          className="border-y border-border bg-surface"
        >
          <div className="mx-auto grid max-w-6xl gap-7 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.75fr_1fr] lg:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold text-muted-foreground">
                Example guide · Fictional comics
              </p>
              <h2
                id="example-title"
                className="text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                An Orbit City reading order
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                This sample mixes issues from two series and explains where the
                crossover fits.
              </p>
            </div>
            <ol
              className="divide-y divide-border rounded-xl border border-border bg-background"
              role="list"
            >
              {exampleIssues.map((issue, index) => (
                <li
                  key={issue.title}
                  className="flex items-start gap-4 px-4 py-4 sm:px-5"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-sm font-semibold tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-bold">{issue.title}</h3>
                    <p className="mt-0.5 text-muted-foreground">{issue.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted-foreground sm:px-8">
        <span>PanelPath · MIT licensed</span>
        <a
          href={`${repositoryUrl}/issues`}
          className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline"
        >
          Give feedback on GitHub
        </a>
      </footer>
    </div>
  );
}
