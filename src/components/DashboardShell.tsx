"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  BarChart3,
  Briefcase,
  CreditCard,
  FileText,
  Gift,
  Globe,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  PlayCircle,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { VisaPrepLogo } from "@/components/VisaPrepLogo";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";

interface NavItem {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
}

const INTERVIEW_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/start", label: "Start Interview", icon: PlayCircle },
  { href: "/dashboard/visa", label: "Visa Interviews", icon: Globe },
  { href: "/dashboard/jobs", label: "Job Interviews", icon: Briefcase },
  { href: "/dashboard/custom", label: "Academic & Custom", icon: Sparkles },
  { href: "/dashboard/interviews", label: "Interview History", icon: History },
  { href: "/dashboard/reports", label: "Reports", icon: FileText },
  { href: "/dashboard/progress", label: "Skills Progress", icon: BarChart3 },
];

const ACCOUNT_ITEMS: NavItem[] = [
  { href: "/dashboard/billing", label: "Subscription & Credits", icon: CreditCard },
  { href: "/dashboard/referrals", label: "Refer & Earn", icon: Gift },
  { href: "/dashboard/settings", label: "Privacy & Settings", icon: Settings },
];

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      const next = pathname ? encodeURIComponent(pathname) : "%2Fdashboard";
      router.replace(`/login?scope=visa_interview&next=${next}`);
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) {
    return <WorkspaceLoader label="Loading your VisaPrep workspace..." fullScreen />;
  }

  const isNavItemActive = (item: NavItem): boolean => {
    if (item.href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(item.href);
  };

  const navGroups: Array<{ title: string; items: NavItem[] }> = [
    { title: "Interview Practice", items: INTERVIEW_ITEMS },
    { title: "Account", items: ACCOUNT_ITEMS },
  ];

  const allMobileItems = navGroups.flatMap((g) => g.items);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#F8FBFF] via-[#F4F8FF]/60 to-white">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#DCE8F8] bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-[#EFF6FF] px-5">
          <VisaPrepLogo size="sm" showSubtitle={false} />
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {group.title}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = isNavItemActive(item);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-[#EFF6FF] font-semibold text-[#2563EB] ring-1 ring-[#BFDBFE]/80 shadow-2xs"
                          : "text-slate-600 hover:bg-[#F8FAFF] hover:text-[#0F172A]"
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#2563EB]" : "text-slate-500"}`} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-[#EFF6FF] p-4">
          <div className="rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0FDFA]/50 p-3.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Available Credits</span>
              <Link
                href="/dashboard/billing"
                className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[11px] font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                Top up
              </Link>
            </div>
            <div className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">{user.credit_balance}</div>
            <div className="mt-0.5 text-xs font-medium text-[#64748B]">
              Plan: {user.plan?.name || "Free Practice"}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 px-1">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-xs font-bold text-white shadow-2xs">
                {(user.name?.[0] || "U").toUpperCase()}
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-[#0F172A]">{user.name}</div>
                <div className="truncate text-[11px] text-[#64748B]">{user.email}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout();
                router.push("/");
              }}
              title="Log out"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top header */}
        <header className="sticky top-0 z-30 flex h-15 items-center justify-between border-b border-[#DCE8F8] bg-white/95 px-4 backdrop-blur-md lg:hidden">
          <VisaPrepLogo size="sm" showSubtitle={false} />
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard/billing"
              className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB] ring-1 ring-[#BFDBFE]"
            >
              {user.credit_balance} credits
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="rounded-xl border border-[#E2E8F0] p-2 text-slate-700 hover:bg-[#EFF6FF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>

        {mobileOpen && (
          <div className="sticky top-15 z-30 border-b border-[#DCE8F8] bg-white px-4 py-3 shadow-md lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {allMobileItems.map((item) => {
                const Icon = item.icon;
                const active = isNavItemActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold ${
                      active
                        ? "bg-[#EFF6FF] text-[#2563EB] ring-1 ring-[#BFDBFE]"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
              <div className="min-w-0 pr-3">
                <div className="truncate text-xs font-bold text-[#0F172A]">{user.name}</div>
                <div className="truncate text-[11px] text-[#64748B]">{user.email}</div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  setMobileOpen(false);
                  await logout();
                  router.push("/");
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                Log out
              </button>
            </div>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-sm text-slate-500">Loading your VisaPrep workspace...</div>
        </div>
      }
    >
      <DashboardShellInner>{children}</DashboardShellInner>
    </Suspense>
  );
}
