"use client";

import React from "react";
import { Building2 } from "lucide-react";
import { OnboardingData } from "@/types/onboarding";
import { TEAM_SIZES } from "@/constants/workspace";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface WorkspaceStepProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export const WorkspaceStep = ({ data, updateData }: WorkspaceStepProps) => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Team Workspace</h1>
        <p className="text-white/60">
          Workspaces are shared environments for your team. You can
          have multiple boards inside one workspace.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/60 ml-1">
            Workspace Name
          </label>
          <input
            type="text"
            placeholder="e.g. Design Studio"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 transition-colors text-white"
            value={data.workspaceName}
            onChange={(e) => updateData({ workspaceName: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/60 ml-1">
            Team Size
          </label>
          <div className="grid grid-cols-3 gap-3">
            {TEAM_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => updateData({ teamSize: size })}
                className={cn(
                  "py-4 rounded-2xl border transition-all text-sm",
                  data.teamSize === size
                    ? "bg-primary/10 border-primary text-primary shadow-[0_0_10px_rgba(149,0,255,0.2)]"
                    : "bg-white/5 border-white/10 text-white/60 hover:border-white/20",
                )}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-3 mt-6">
            <Building2 className="text-primary shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-white/50 leading-relaxed">
              Think of a <span className="text-white font-medium">Workspace</span> as your company's main office. It's the top-level container where all your projects and team members live.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
