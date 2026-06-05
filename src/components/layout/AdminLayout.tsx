import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useAdmin } from "../../context/AdminContext";
import {
  LayoutDashboard, Users, BookOpen, BarChart3, Settings,
  LogOut, GraduationCap, Shield, Bell, ChevronRight,
  FileText, Award, TrendingUp, MessageSquare, Menu, X,
  Home
} from "lucide-react";

interface AdminLayoutProps { children: ReactNode; }

export function AdminLayout({ children }: AdminLayoutProps) {
  const { admin, adminLogout } = useAdmin();
  const [location, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!admin) return null;

  const navGroups = [
    {
      label: "Overview",
      items: [
        { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      ]
    },
    {
      label: "Management",
      items: [
        { href: "/admin/users", label: "Users", icon: Users },
        { href: "/admin/courses", label: "Courses", icon: BookOpen },
        { href: "/admin/certificates", label: "Certificates", icon: Award },
      ]
    },
    {
      label: "Reports",
      items: [
        { href: "/admin/reports", label: "Reports", icon: FileText },
        { href: "/admin/engagement", label: "Engagement", icon: MessageSquare },
      ]
    },
  ];

  const handleLogout = () => {
    adminLogout();
    navigate("/admin");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-tight">LearnVerse</h1>
            <p className="text-xs text-indigo-400">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        {navGroups.map(group => (
          <div key={group.label}>
            <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-2 px-2">{group.label}</p>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const isActive = location === item.href || location.startsWith(item.href + "/");
                return (
                  <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                    <span className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer group ${
                      isActive
                        ? "bg-indigo-600 text-white font-medium shadow-lg shadow-indigo-500/20"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}>
                      <item.icon className="w-4 h-4 shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {isActive && <ChevronRight className="w-3 h-3 opacity-60" />}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Admin user footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-3">
          <img src={admin.avatarUrl} alt="Admin" className="w-8 h-8 rounded-full border border-indigo-500/30" />
          <div className="overflow-hidden flex-1">
            <p className="text-sm font-medium text-white truncate">{admin.name}</p>
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-indigo-400" />
              <p className="text-xs text-indigo-400">{admin.role}</p>
            </div>
          </div>
        </div>
        <a
          href="https://skylent-main.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-400 px-3 py-2 rounded-lg hover:bg-emerald-500/10 transition-colors mb-2"
        >
          <Home className="w-4 h-4" />
          Back to Home Page
        </a>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 text-sm text-slate-500 hover:text-red-400 px-3 py-2 rounded-lg hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-60 bg-slate-900 border-r border-slate-800">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-14 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-4 md:px-6 shrink-0">
          <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 font-medium">+12.4%</span>
            <span className="hidden sm:inline">platform growth this month</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-slate-400 hover:text-white transition p-1.5 rounded-lg hover:bg-slate-800">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <Link href="/">
              <span className="text-xs text-indigo-400 hover:text-indigo-300 transition cursor-pointer hidden sm:inline">
                ← View Student App
              </span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
