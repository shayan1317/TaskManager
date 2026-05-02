"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Step {
  id: number;
  title: string;
  icon: LucideIcon;
}

interface OnboardingProgressProps {
  steps: Step[];
  currentStep: number;
}

export const OnboardingProgress = ({ steps, currentStep }: OnboardingProgressProps) => {
  return (
    <div className="flex items-center gap-4 mb-12 relative z-10">
      {steps.map((step) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                currentStep >= step.id
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(149,0,255,0.5)]"
                  : "bg-white/5 text-white/40 border border-white/10",
              )}
            >
              {currentStep > step.id ? (
                <Check size={20} />
              ) : (
                <step.icon size={20} />
              )}
            </div>
            <span
              className={cn(
                "text-xs font-medium transition-colors duration-500",
                currentStep >= step.id ? "text-white" : "text-white/40",
              )}
            >
              {step.title}
            </span>
          </div>
          {step.id < steps.length && (
            <div className="w-12 h-[2px] bg-white/5 mt-[-20px]">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: currentStep > step.id ? "100%" : "0%" }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
