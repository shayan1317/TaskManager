"use client";

import React from "react";
import { Check, Layout } from "lucide-react";
import { OnboardingData } from "@/types/onboarding";

interface BoardStepProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export const BoardStep = ({ data, updateData }: BoardStepProps) => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Create Your First Board</h1>
        <p className="text-white/60">
          Boards are where specific projects live. They contain your
          tasks, lists, and real-time activity.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/60 ml-1">
            Board Name
          </label>
          <input
            type="text"
            placeholder="e.g. Q4 Marketing, Product Roadmap"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 transition-colors text-white"
            value={data.firstBoardName}
            onChange={(e) => updateData({ firstBoardName: e.target.value })}
          />
        </div>

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
            <Check size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Auto-generate columns?</p>
            <p className="text-xs text-white/40">Todo, In Progress, Done</p>
          </div>
          <div className="ml-auto w-10 h-5 bg-primary rounded-full relative cursor-pointer">
            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-3">
          <Layout className="text-primary shrink-0 mt-0.5" size={18} />
          <p className="text-xs text-white/50 leading-relaxed">
            A <span className="text-white font-medium">Board</span> is
            a specific project or workflow within your workspace. It's
            where you'll manage tasks using the Kanban method (Todo,
            Doing, Done).
          </p>
        </div>
      </div>
    </div>
  );
};
