"use client";

import { OnboardingData } from "@/types/onboarding";
import { clsx, type ClassValue } from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, Check, Rocket, User } from "lucide-react";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { BoardStep } from "./onboarding/BoardStep";
import { LaunchStep } from "./onboarding/LaunchStep";
import { OnboardingNavigation } from "./onboarding/OnboardingNavigation";
import { OnboardingProgress } from "./onboarding/OnboardingProgress";
import { ProfileStep } from "./onboarding/ProfileStep";
import { WorkspaceStep } from "./onboarding/WorkspaceStep";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const steps = [
  { id: 1, title: "Profile", icon: User },
  { id: 2, title: "Workspace", icon: Building2 },
  { id: 3, title: "First Board", icon: Check },
  { id: 4, title: "Launch", icon: Rocket },
];

export const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<OnboardingData>({
    name: "",
    role: "",
    workspaceName: "",
    teamSize: "",
    firstBoardName: "Project Board",
    avatarUrl: "",
  });

  const updateFormData = (updates: Partial<OnboardingData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep === steps.length) {
      window.location.href = "/dashboard";
    } else {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="mesh-bg" />

      <OnboardingProgress steps={steps} currentStep={currentStep} />

      {/* Main Card */}
      <div className="w-full max-w-xl relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card p-8 md:p-12"
          >
            {currentStep === 1 && (
              <ProfileStep data={formData} updateData={updateFormData} />
            )}

            {currentStep === 2 && (
              <WorkspaceStep data={formData} updateData={updateFormData} />
            )}

            {currentStep === 3 && (
              <BoardStep data={formData} updateData={updateFormData} />
            )}

            {currentStep === 4 && <LaunchStep data={formData} />}

            <OnboardingNavigation
              currentStep={currentStep}
              totalSteps={steps.length}
              onNext={nextStep}
              onBack={prevStep}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />
    </div>
  );
};
