"use client";

import { FeatureCard } from "@/components/ui/FeatureCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { clsx, type ClassValue } from "clsx";
import { motion } from "framer-motion";
import { ArrowRight, Layout, MousePointer2, Users, Zap } from "lucide-react";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="mesh-bg" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Layout className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Doerz</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#workflow" className="hover:text-white transition-colors">
              Workflow
            </a>
            <a
              href="#integration"
              className="hover:text-white transition-colors"
            >
              Integrations
            </a>
          </div>

          <div className="flex items-center gap-4">
            <GlowButton
              href="/onboarding"
              className="px-6 py-2.5 text-sm"
              icon={<ArrowRight size={16} />}
            >
              Get Started
            </GlowButton>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
          >
            <Zap size={14} />
            <span>Real-time collaboration is now live</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.1]"
          >
            Manage tasks with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              zero friction.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Experience the next generation of Kanban. Real-time updates,
            multi-user sync, and a premium interface designed for
            high-performance teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <GlowButton
              href="/onboarding"
              className="w-full sm:w-auto px-10 py-4 text-lg font-bold"
              icon={<ArrowRight size={20} />}
            >
              Start Building Now
            </GlowButton>
            {/* <button className="w-full sm:w-auto px-10 py-4 rounded-2xl font-bold text-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              <Github size={20} />
              Star on GitHub
            </button> */}
          </motion.div>

          {/* Abstract Board Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-20"
          >
            <div className="relative glass-card border-white/10 p-2 md:p-4 max-w-5xl mx-auto overflow-hidden shadow-2xl">
              <div className="flex gap-4 p-4 min-h-[400px] overflow-hidden opacity-50 select-none pointer-events-none">
                {[1, 2, 3].map((col) => (
                  <div key={col} className="flex-1 space-y-4">
                    <div className="h-8 w-24 bg-white/10 rounded-lg mb-6" />
                    {[1, 2, 3].map((card) => (
                      <div
                        key={card}
                        className="h-24 bg-white/5 border border-white/10 rounded-xl"
                      />
                    ))}
                  </div>
                ))}
              </div>

              {/* Floating Elements for "Real-time" effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 2, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="glass-card p-6 w-64 shadow-2xl border-primary/30 z-20"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold">
                      New Task Added
                    </span>
                  </div>
                  <div className="h-4 w-3/4 bg-white/20 rounded mb-2" />
                  <div className="h-4 w-1/2 bg-white/10 rounded" />
                  <div className="mt-4 flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-primary border-2 border-[#0a0a0a]" />
                    <div className="w-6 h-6 rounded-full bg-secondary border-2 border-[#0a0a0a]" />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section
          id="features"
          className="max-w-7xl mx-auto px-6 pt-40 space-y-20"
        >
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Built for modern collaboration
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Everything you need to move fast and stay aligned.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="text-yellow-400" />}
              title="Instant Sync"
              description="Changes reflect across all clients in milliseconds using optimized WebSocket logic."
            />
            <FeatureCard
              icon={<Users className="text-blue-400" />}
              title="Multi-User"
              description="Collaborate with your team members on the same board with live presence indicators."
            />
            <FeatureCard
              icon={<MousePointer2 className="text-purple-400" />}
              title="Fluid DnD"
              description="Drag and drop tasks between columns with smooth animations and optimistic updates."
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 text-center text-white/40 text-sm">
        <p>
          &copy; 2026 Doerz. Built with precision for high-performance teams.
        </p>
      </footer>

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-96 h-96 bg-secondary/10 blur-[150px] rounded-full pointer-events-none" />
    </div>
  );
}
