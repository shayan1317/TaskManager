"use client";

import React from "react";
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  Plus, 
  ChevronRight, 
  Layout,
  Hash,
  Search
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Sidebar = () => {
  const workspaces = [
    { id: 1, name: "Design Studio", active: true },
    { id: 2, name: "Marketing", active: false },
  ];

  const boards = [
    { id: 1, name: "Q4 Roadmap", icon: <Layout size={16} /> },
    { id: 2, name: "Design System", icon: <Layout size={16} /> },
    { id: 3, name: "Social Assets", icon: <Layout size={16} /> },
  ];

  return (
    <aside className="w-64 border-r border-white/5 h-screen flex flex-col bg-[#050505]/50 backdrop-blur-xl relative z-20">
      {/* Workspace Switcher */}
      <div className="p-4">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-xs font-bold">
              DS
            </div>
            <div>
              <p className="text-sm font-bold text-white">Design Studio</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Workspace</p>
            </div>
          </div>
          <ChevronRight size={14} className="text-white/20 group-hover:text-white transition-colors" />
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
        <div className="space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="Overview" active />
          <NavItem icon={<Users size={18} />} label="Team" />
          <NavItem icon={<Settings size={18} />} label="Settings" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Boards</p>
            <button className="p-1 hover:bg-white/5 rounded-lg transition-colors">
              <Plus size={14} className="text-white/40" />
            </button>
          </div>
          <div className="space-y-1">
            {boards.map(board => (
              <button
                key={board.id}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm group"
              >
                <span className="text-white/20 group-hover:text-primary transition-colors">{board.icon}</span>
                {board.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-xs text-white/40">
              JD
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">John Doe</p>
            <p className="text-[10px] text-white/40 truncate">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button
    className={cn(
      "w-full flex items-center gap-3 px-3 py-3 rounded-2xl transition-all text-sm font-medium",
      active 
        ? "bg-primary/10 text-primary shadow-[0_0_15px_rgba(149,0,255,0.1)]" 
        : "text-white/60 hover:text-white hover:bg-white/5"
    )}
  >
    {icon}
    {label}
  </button>
);
