import { OnboardingFlow } from "@/components/OnboardingFlow";

export const metadata = {
  title: "Onboarding | Doerz",
  description: "Set up your workspace and get started with Doerz Kanban.",
};

export default function OnboardingPage() {
  return (
    <main>
      <OnboardingFlow />
    </main>
  );
}
