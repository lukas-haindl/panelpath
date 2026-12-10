"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppPreferences } from "@/components/use-app-preferences";

export default function Home() {
  const { ready, data } = useAppPreferences();
  const router = useRouter();
  useEffect(() => {
    if (ready) router.replace(data.onboarded ? "/discover" : "/onboarding");
  }, [ready, data.onboarded, router]);
  return (
    <main className="grid min-h-screen place-items-center text-muted-foreground">
      <p role="status">Opening PanelPath…</p>
    </main>
  );
}
