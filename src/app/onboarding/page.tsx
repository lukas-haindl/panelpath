import type { Metadata } from "next";
import { Onboarding } from "./onboarding";

export const metadata: Metadata = {
  title: "Choose your interests — PanelPath",
};
export default function OnboardingPage() {
  return <Onboarding />;
}
