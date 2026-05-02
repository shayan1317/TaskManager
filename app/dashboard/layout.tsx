import { Sidebar } from "@/components/dashboard/Sidebar";
import { Navbar } from "@/components/dashboard/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
      <div className="mesh-bg opacity-30" />

      <Sidebar />

      <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
        <Navbar />
        {children}
      </main>
    </div>
  );
}
