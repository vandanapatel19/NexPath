import React from "react";
import { industries } from "@/data/industries";
import OnboardingForm from "@/components/pages/onboarding/onboarding-form";

export default function OnboardingPage() {
  return (
    <main className="container mx-auto">
      <OnboardingForm  industries={industries} />
    </main>
  );
}
