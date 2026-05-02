"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

interface OnboardingNavigationProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
}

export const OnboardingNavigation = ({
  currentStep,
  totalSteps,
  onNext,
  onBack,
}: OnboardingNavigationProps) => {
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="mt-12 flex items-center justify-between">
      {currentStep > 1 ? (
        <button
          onClick={onBack}
          className="px-6 py-3 text-white/60 hover:text-white transition-colors"
        >
          Back
        </button>
      ) : (
        <div />
      )}

      <GlowButton
        onClick={onNext}
        icon={<ArrowRight size={18} />}
      >
        {isLastStep ? "Enter Workspace" : "Continue"}
      </GlowButton>
    </div>
  );
};
