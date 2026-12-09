import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { GuideTags } from "@/components/guide-tags";
import { ReadingGuideReader } from "@/components/reading-guide-reader";
import { SiteHeader } from "@/components/site-header";
import { demoGuides, getDemoGuide } from "@/lib/demo-guides";
import { comicCatalog } from "@/lib/fictional-catalog";

type GuidePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return demoGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getDemoGuide(slug);
  if (!guide) notFound();
  return {
    title: `${guide.title} — PanelPath`,
    description: guide.description,
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getDemoGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14"
      >
        <Link
          href="/guides"
          className="text-sm font-semibold underline underline-offset-4"
        >
          All demo guides
        </Link>
        <header className="mt-6 max-w-3xl">
          <p className="text-sm font-semibold text-muted-foreground">
            Demo guide · Original fictional comics
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-black tracking-[-0.06em] sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {guide.description}
          </p>
          <GuideTags guide={guide} />
        </header>
        <ReadingGuideReader
          key={guide.id}
          guide={guide}
          issuesById={new Map(comicCatalog.map((issue) => [issue.id, issue]))}
        />
      </main>
    </>
  );
}
