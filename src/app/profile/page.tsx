import type { Metadata } from "next";
import { AppFooter } from "@/components/app-footer";
import { SiteHeader } from "@/components/site-header";
import { ProfileView } from "./profile-view";

export const metadata: Metadata = {
  title: "Your profile — PanelPath",
  description: "Your reading progress, guides and followed profiles.",
};
export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const tab =
    query.tab === "created" ||
    query.tab === "following" ||
    query.tab === "profiles"
      ? query.tab
      : "progress";
  return (
    <>
      <SiteHeader />
      <ProfileView tab={tab} />
      <AppFooter />
    </>
  );
}
