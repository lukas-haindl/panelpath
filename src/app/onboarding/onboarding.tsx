"use client";

import { useRouter } from "next/navigation";
import { InterestCard } from "@/components/interest-card";
import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/wordmark";
import { useAppPreferences } from "@/components/use-app-preferences";
import { mockInterests } from "@/lib/mock-catalog";

export function Onboarding() {
  const { data, ready, durable, update } = useAppPreferences();
  const router = useRouter();
  function finish(skip = false) {
    update((current) => ({
      ...current,
      onboarded: true,
      interests: skip ? [] : current.interests,
    }));
    router.push("/discover");
  }
  return (
    <div className="min-h-screen bg-background">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-surface focus:p-4"
        href="#main"
      >
        Skip to content
      </a>
      <header className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 sm:h-28 sm:px-14">
        <Wordmark />
        <button
          type="button"
          className="min-h-11 text-[15px] font-medium text-muted-foreground hover:text-brand"
          onClick={() => finish(true)}
        >
          Skip for now
        </button>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto min-h-[850px] max-w-[1440px] px-5 pt-8 pb-24 text-center sm:px-10 sm:pt-11 xl:px-20"
      >
        <p className="text-[12px] leading-[15px] font-bold text-brand">
          YOUR NEXT STORY STARTS HERE
        </p>
        <h1 className="mt-5 text-[32px] leading-[1.2] font-bold sm:text-[44px]">
          Who do you want to read about?
        </h1>
        <p className="mt-5 text-[16px] leading-[20px] text-muted-foreground">
          Pick the characters and teams you love. We’ll find the right reading
          guides for you.
        </p>
        <div className="mt-14 space-y-5" aria-busy={!ready}>
          {(["character", "team"] as const).map((kind) => (
            <fieldset className="min-h-[146px] text-left" key={kind}>
              <legend className="mb-[14px] text-[20px] leading-6 font-bold">
                {kind === "character" ? "Characters" : "Teams"}
              </legend>
              <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-6">
                {mockInterests
                  .filter((interest) => interest.kind === kind)
                  .map((interest) => (
                    <InterestCard
                      key={interest.id}
                      interest={interest}
                      disabled={!ready}
                      selected={data.interests.includes(interest.id)}
                      onToggle={() =>
                        update((current) => ({
                          ...current,
                          interests: current.interests.includes(interest.id)
                            ? current.interests.filter(
                                (id) => id !== interest.id,
                              )
                            : [...current.interests, interest.id],
                        }))
                      }
                    />
                  ))}
              </div>
            </fieldset>
          ))}
        </div>
        <p
          role="status"
          className="mt-8 text-[14px] leading-[17px] font-medium text-muted-foreground"
        >
          {data.interests.length}{" "}
          {data.interests.length === 1 ? "interest" : "interests"} selected
        </p>
        <Button
          className="mt-5 h-10 px-3 text-[16px]"
          disabled={!ready}
          onClick={() => finish()}
        >
          Continue to PanelPath
        </Button>
        <div className="mt-4">
          <button
            type="button"
            className="min-h-11 text-[14px] font-medium text-muted-foreground hover:text-brand"
            onClick={() => finish(true)}
          >
            Skip for now
          </button>
        </div>
        {!durable && (
          <p role="status" className="mt-4 text-sm text-brand">
            Browser storage is unavailable. Your interests will last for this
            session only.
          </p>
        )}
      </main>
    </div>
  );
}
