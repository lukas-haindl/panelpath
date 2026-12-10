"use client";

import { Button } from "@/components/ui/button";
import { useAppPreferences } from "@/components/use-app-preferences";

export function GuideActivity({ guideId }: { guideId: string }) {
  const { data, ready, update } = useAppPreferences();
  const following = data.followingGuideIds.includes(guideId);
  const progress = data.progress[guideId] ?? 0;
  return (
    <section
      aria-label="Your local guide activity"
      className="mt-6 flex flex-wrap items-center gap-6 rounded-xl border border-border bg-surface p-5"
    >
      <Button
        disabled={!ready}
        variant="outline"
        aria-pressed={following}
        onClick={() =>
          update((current) => ({
            ...current,
            followingGuideIds: following
              ? current.followingGuideIds.filter((id) => id !== guideId)
              : [...current.followingGuideIds, guideId],
          }))
        }
      >
        {following ? "Following guide" : "Follow guide"}
      </Button>
      <label className="flex min-w-48 flex-1 flex-col gap-3 text-sm font-medium">
        Reading progress: {progress}%
        <input
          aria-label="Reading progress"
          type="range"
          min={0}
          max={100}
          step={1}
          value={progress}
          disabled={!ready}
          onChange={(event) => {
            const value = Number(event.target.value);
            update((current) => ({
              ...current,
              progress: { ...current.progress, [guideId]: value },
            }));
          }}
        />
      </label>
      <p className="w-full text-sm text-muted-foreground">
        Progress and following are saved in this browser.
      </p>
    </section>
  );
}
