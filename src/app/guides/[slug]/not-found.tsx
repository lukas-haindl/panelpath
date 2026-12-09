import Link from "next/link";

import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export default function GuideNotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-3xl px-5 py-16 sm:px-8"
      >
        <p className="text-sm font-semibold text-muted-foreground">
          404 · Guide not found
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight">
          This reading guide is not in our catalog.
        </h1>
        <p className="mt-4 text-muted-foreground">
          Check the address or choose one of our fictional demo guides. No
          account is needed to read them.
        </p>
        <Button asChild className="mt-6">
          <Link href="/guides">Browse demo guides</Link>
        </Button>
      </main>
    </>
  );
}
