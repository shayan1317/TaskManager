"use client";

import React from "react";
import { ProfileUploader } from "@/components/ui/ProfileUploader";
import { OnboardingData } from "@/types/onboarding";
import { ROLES } from "@/constants/roles";

interface ProfileStepProps {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
}

export const ProfileStep = ({ data, updateData }: ProfileStepProps) => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Welcome to your Workspace</h1>
        <p className="text-white/60">Let's start with your profile setup</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <ProfileUploader
          currentImage={data.avatarUrl}
          onUpload={(url) => updateData({ avatarUrl: url })}
        />

        <div className="w-full space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60 ml-1">
              Display Name
            </label>
            <input
              type="text"
              placeholder="e.g. Alex Rivera"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 transition-colors text-white"
              value={data.name}
              onChange={(e) => updateData({ name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60 ml-1">
              Your Role
            </label>
            <select
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-primary/50 transition-colors appearance-none text-white"
              value={data.role}
              onChange={(e) => updateData({ role: e.target.value })}
            >
              <option value="" disabled className="bg-[#050505]">
                Select a role
              </option>
              {ROLES.map((role) => (
                <option key={role.value} value={role.value} className="bg-[#050505]">
                  {role.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
