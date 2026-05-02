"use client";

import React from "react";
import { Search, Bell, Share2, Plus, Filter, MoreHorizontal } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

export const Navbar = () => {
  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-[#050505]/30 backdrop-blur-md relative z-10">
      <div className="flex items-center gap-6">
        <div>
          <h1 className="text-xl font-bold text-white">Project Roadmap</h1>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Live Sync Active</p>
          </div>
        </div>

        <div className="h-8 w-px bg-white/10" />

        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:border-primary/50 transition-all w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex -space-x-2 mr-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] bg-white/5 flex items-center justify-center text-[10px] font-bold overflow-hidden">
              <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Avatar" />
            </div>
          ))}
          <button className="w-8 h-8 rounded-full border-2 border-[#050505] bg-white/10 flex items-center justify-center text-[10px] font-bold text-white/60 hover:text-white transition-colors">
            +4
          </button>
        </div>

        <div className="h-8 w-px bg-white/10" />

        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all">
            <Share2 size={18} />
          </button>
          <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-all">
            <Bell size={18} />
          </button>
          <GlowButton className="px-4 py-2 text-sm" icon={<Plus size={16} />}>
            New Task
          </GlowButton>
        </div>
      </div>
    </header>
  );
};
