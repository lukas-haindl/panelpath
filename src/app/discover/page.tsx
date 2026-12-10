import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { AppFooter } from "@/components/app-footer";
import { DiscoverView } from "./discover-view";

export const metadata: Metadata = { title: "Discover — PanelPath" };
export default function DiscoverPage() {
  return (
    <>
      <SiteHeader />
      <DiscoverView />
      <AppFooter />
    </>
  );
}
