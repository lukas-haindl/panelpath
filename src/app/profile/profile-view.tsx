"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { GuideCard } from "@/components/guide-card";
import { Button } from "@/components/ui/button";
import { useAppPreferences } from "@/components/use-app-preferences";
import { useLocalDraft } from "@/components/use-local-draft";
import { initialPreferences, profileInitials } from "@/lib/app-preferences";
import {
  mockCreatedGuideIds,
  mockGuides,
  mockProfiles,
  mockReaderProfile,
} from "@/lib/mock-catalog";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "progress", label: "Reading progress", width: "w-40" },
  { id: "created", label: "Created guides", width: "w-36" },
  { id: "following", label: "Following guides", width: "w-40" },
  { id: "profiles", label: "Following profiles", width: "w-44" },
] as const;
export function ProfileView({
  tab,
}: {
  tab: "progress" | "created" | "following" | "profiles";
}) {
  const { data, ready, update } = useAppPreferences();
  const draft = useLocalDraft();
  const hasDraft =
    draft.status !== "loading" &&
    Boolean(
      draft.guide.title.trim() ||
      draft.guide.description.trim() ||
      draft.guide.entries.length,
    );
  const editDialog = useRef<HTMLDialogElement>(null);
  const profileDialog = useRef<HTMLDialogElement>(null);
  const [selectedProfile, setSelectedProfile] = useState<
    (typeof mockProfiles)[number]
  >(mockProfiles[0]);
  const [error, setError] = useState("");
  const activeGuides = mockGuides.filter(
    (guide) => (data.progress[guide.id] ?? 0) > 0,
  );
  const createdGuides = mockGuides.filter((guide) =>
    mockCreatedGuideIds.includes(guide.id),
  );
  const followedGuides = mockGuides.filter((guide) =>
    data.followingGuideIds.includes(guide.id),
  );
  const followedProfiles = mockProfiles.filter((profile) =>
    data.followingProfileIds.includes(profile.id),
  );
  const readDelta = mockGuides.reduce(
    (sum, guide) =>
      sum +
      Math.floor((guide.issues.length * (data.progress[guide.id] ?? 0)) / 100) -
      Math.floor(
        (guide.issues.length * (initialPreferences.progress[guide.id] ?? 0)) /
          100,
      ),
    0,
  );
  function toggleProfile(id: string) {
    update((current) => ({
      ...current,
      followingProfileIds: current.followingProfileIds.includes(id)
        ? current.followingProfileIds.filter((value) => value !== id)
        : [...current.followingProfileIds, id],
    }));
  }
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-[1018px] max-w-[1440px] flex-col gap-6 px-5 pt-8 pb-10 sm:px-8 sm:pt-11 xl:px-[72px]"
    >
      <header className="grid min-h-[170px] grid-cols-[64px_minmax(0,1fr)] items-center gap-[22px] rounded-2xl border border-border bg-surface p-[25px] sm:flex sm:flex-wrap">
        <div
          aria-hidden="true"
          className="grid size-16 shrink-0 place-items-center rounded-full bg-selected text-[24px] font-bold text-brand sm:size-24 sm:text-[30px]"
        >
          {profileInitials(data.profile.name)}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[9px] sm:min-h-[112px] min-[86.25rem]:w-[620px] min-[86.25rem]:flex-none">
          <h1 className="text-[32px] leading-[38px] font-bold wrap-anywhere">
            {data.profile.name}
          </h1>
          <p className="text-[15px] leading-[18px] text-muted-foreground wrap-anywhere">
            @{data.profile.handle} · Comic reader since{" "}
            {mockReaderProfile.memberSince}
          </p>
          <p className="text-[14px] leading-[17px] font-medium">
            {mockReaderProfile.issuesRead + readDelta} issues read ·{" "}
            {followedGuides.length} guides following ·{" "}
            {createdGuides.length + Number(hasDraft)} created
          </p>
        </div>
        <div
          aria-hidden="true"
          className="hidden h-px w-[250px] min-[86.25rem]:block"
        />
        <Button
          disabled={!ready}
          className="col-span-2 h-10 min-w-24 justify-self-start px-3 text-[16px]"
          onClick={() => {
            setError("");
            editDialog.current?.showModal();
          }}
        >
          Edit profile
        </Button>
      </header>
      <nav
        aria-label="Profile sections"
        className="flex min-h-11 flex-wrap items-center gap-[10px]"
      >
        {tabs.map(({ id, label, width }) => (
          <Link
            key={id}
            href={`/profile?tab=${id}`}
            aria-current={tab === id ? "page" : undefined}
            className={cn(
              "inline-flex min-h-9 items-center justify-center rounded-full border border-border bg-surface px-3 text-[13px] leading-4 text-muted-foreground hover:border-brand",
              width,
              tab === id && "border-brand bg-selected text-brand",
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
      {tab === "progress" && (
        <section aria-labelledby="continue-heading" className="space-y-6">
          <h2
            id="continue-heading"
            className="text-[24px] leading-[29px] font-bold"
          >
            Continue reading
          </h2>
          <div className="grid gap-6 md:grid-cols-2 min-[75rem]:grid-cols-3">
            {activeGuides.map((guide) => (
              <article
                key={guide.id}
                className="flex min-h-[166px] flex-col gap-[10px] rounded-[14px] border border-border bg-surface p-[17px]"
              >
                <h3 className="text-[18px] leading-[22px] font-bold">
                  {guide.title}
                </h3>
                <p className="text-[14px] leading-[17px] text-muted-foreground">
                  {data.progress[guide.id]}% complete
                </p>
                <div
                  role="progressbar"
                  aria-label={`${guide.title} reading progress`}
                  aria-valuenow={data.progress[guide.id]}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-2 overflow-hidden rounded bg-border"
                >
                  <div
                    className="h-full rounded bg-brand"
                    style={{ width: `${data.progress[guide.id]}%` }}
                  />
                </div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-[13px] leading-4 font-semibold text-brand hover:underline"
                >
                  Continue reading
                  <span className="sr-only">: {guide.title}</span>
                </Link>
              </article>
            ))}
          </div>
          {!activeGuides.length && (
            <p className="text-muted-foreground">
              Open a guide and record your progress to start reading.
            </p>
          )}
        </section>
      )}
      {(tab === "progress" || tab === "created") && (
        <section aria-labelledby="created-heading" className="space-y-[10px]">
          <div className="flex min-h-8 items-center justify-between gap-4">
            <h2
              id="created-heading"
              className="text-[24px] leading-[29px] font-bold"
            >
              Created reading guides
            </h2>
            <Link
              href={tab === "created" ? "/guides/new" : "/profile?tab=created"}
              className="text-[13px] font-semibold text-brand hover:underline"
            >
              {tab === "created" ? "Create a guide" : "View all"}
            </Link>
          </div>
          <p className="text-[14px] leading-[17px] text-muted-foreground">
            Your published guides and drafts.
          </p>
          <div className="grid gap-6 md:grid-cols-2 min-[75rem]:grid-cols-3">
            {createdGuides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
            {hasDraft && (
              <article className="flex min-h-[178px] flex-col justify-center gap-3 rounded-[14px] border border-border bg-surface p-5">
                <h3 className="text-lg font-bold wrap-anywhere">
                  {draft.guide.title.trim() || "Untitled reading guide"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {draft.guide.entries.length} issues · Local draft
                </p>
                <Link
                  className="text-sm font-semibold text-brand underline"
                  href="/guides/new"
                >
                  Continue editing
                </Link>
              </article>
            )}
          </div>
        </section>
      )}
      {tab === "following" && (
        <section
          aria-labelledby="followed-guides-heading"
          className="space-y-4"
        >
          <h2 id="followed-guides-heading" className="text-2xl font-bold">
            Following reading guides
          </h2>
          <div className="grid gap-6 md:grid-cols-2 min-[75rem]:grid-cols-3">
            {followedGuides.map((guide) => (
              <div key={guide.id} className="space-y-2">
                <GuideCard guide={guide} />
                <Button
                  disabled={!ready}
                  variant="ghost"
                  aria-label={`Unfollow ${guide.title}`}
                  onClick={() =>
                    update((current) => ({
                      ...current,
                      followingGuideIds: current.followingGuideIds.filter(
                        (id) => id !== guide.id,
                      ),
                    }))
                  }
                >
                  Unfollow guide
                </Button>
              </div>
            ))}
          </div>
          {!followedGuides.length && (
            <p className="text-muted-foreground">
              Follow a reading guide from its reader to keep it here.
            </p>
          )}
        </section>
      )}
      {(tab === "progress" || tab === "profiles") && (
        <section
          aria-labelledby="profiles-heading"
          className={cn(
            "flex flex-wrap items-center gap-3",
            tab === "progress" && "min-h-[74px]",
          )}
        >
          <h2
            id="profiles-heading"
            className="mr-3 text-[20px] leading-6 font-bold"
          >
            Following profiles
          </h2>
          {(tab === "profiles" ? mockProfiles : followedProfiles).map(
            (profile) => (
              <div key={profile.id} className="flex items-center gap-2">
                <button
                  className="min-h-9 rounded-full border border-border bg-surface px-4 text-[13px] font-medium text-muted-foreground hover:border-brand"
                  onClick={() => {
                    setSelectedProfile(profile);
                    profileDialog.current?.showModal();
                  }}
                >
                  {profile.name}
                </button>
                {tab === "profiles" && (
                  <Button
                    disabled={!ready}
                    variant="ghost"
                    aria-label={`${data.followingProfileIds.includes(profile.id) ? "Unfollow" : "Follow"} ${profile.name}`}
                    onClick={() => toggleProfile(profile.id)}
                  >
                    {data.followingProfileIds.includes(profile.id)
                      ? "Unfollow"
                      : "Follow"}
                  </Button>
                )}
              </div>
            ),
          )}
          {tab === "progress" && !followedProfiles.length && (
            <Link className="text-brand underline" href="/profile?tab=profiles">
              Find demo profiles
            </Link>
          )}
        </section>
      )}
      <dialog
        ref={editDialog}
        aria-labelledby="edit-profile-heading"
        className="m-auto w-[calc(100%_-_40px)] max-w-md rounded-2xl border border-border bg-surface p-6 text-foreground backdrop:bg-black/40"
      >
        <form
          key={`${data.profile.name}:${data.profile.handle}`}
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const name = String(form.get("name") ?? "").trim();
            const handle = String(form.get("handle") ?? "").trim();
            if (
              !update((current) => ({ ...current, profile: { name, handle } }))
            ) {
              setError(
                "Enter a name and a handle using 1–30 letters, numbers or underscores.",
              );
              return;
            }
            editDialog.current?.close();
          }}
          className="space-y-5"
        >
          <h2 id="edit-profile-heading" className="text-2xl font-bold">
            Edit profile
          </h2>
          <p className="text-sm text-muted-foreground">
            Changes are saved in this browser.
          </p>
          <label className="block space-y-2 text-sm font-medium">
            <span>Name</span>
            <input
              name="name"
              required
              maxLength={60}
              defaultValue={data.profile.name}
              className="min-h-11 w-full rounded-lg border border-border bg-background px-3"
            />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            <span>Handle</span>
            <input
              name="handle"
              required
              pattern="[a-zA-Z0-9_]{1,30}"
              maxLength={30}
              defaultValue={data.profile.handle}
              className="min-h-11 w-full rounded-lg border border-border bg-background px-3"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-brand">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => editDialog.current?.close()}
            >
              Cancel
            </Button>
            <Button type="submit">Save profile</Button>
          </div>
        </form>
      </dialog>
      <dialog
        ref={profileDialog}
        aria-labelledby="demo-profile-heading"
        className="m-auto w-[calc(100%_-_40px)] max-w-md space-y-5 rounded-2xl border border-border bg-surface p-6 text-foreground backdrop:bg-black/40"
      >
        <h2 id="demo-profile-heading" className="text-2xl font-bold">
          {selectedProfile.name}
        </h2>
        <p className="text-sm text-muted-foreground">
          @{selectedProfile.handle} · Demo profile
        </p>
        <p>{selectedProfile.bio}</p>
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => profileDialog.current?.close()}
          >
            Close
          </Button>
          <Button
            disabled={!ready}
            onClick={() => toggleProfile(selectedProfile.id)}
          >
            {data.followingProfileIds.includes(selectedProfile.id)
              ? "Unfollow profile"
              : "Follow profile"}
          </Button>
        </div>
      </dialog>
    </main>
  );
}
