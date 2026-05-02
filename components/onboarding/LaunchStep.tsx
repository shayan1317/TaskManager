"use client";

import React from "react";
import { Rocket } from "lucide-react";
import { OnboardingData } from "@/types/onboarding";

interface LaunchStepProps {
  data: OnboardingData;
}

export const LaunchStep = ({ data }: LaunchStepProps) => {
  return (
    <div className="space-y-8 text-center">
      <div className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <Rocket className="text-primary" size={40} />
      </div>
      <div>
        <h1 className="text-3xl font-bold mb-2">Ready for Launch!</h1>
        <p className="text-white/60">
          Your Kanban workspace is live. Let's get things moving.
        </p>
      </div>
      <div className="py-4 px-6 bg-white/5 rounded-2xl border border-white/10 text-left space-y-2">
        <p className="text-sm text-white/40 mb-1">Configuration Summary</p>
        <p className="text-white font-medium">
          {data.name} • {data.role}
        </p>
        <div className="h-px bg-white/10 w-full" />
        <p className="text-sm text-white/40">
          Workspace: <span className="text-white">{data.workspaceName}</span>
        </p>
        <p className="text-sm text-white/40">
          Initial Board: <span className="text-white">{data.firstBoardName}</span>
        </p>
      </div>
    </div>
  );
};
