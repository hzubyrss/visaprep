"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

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
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-sm text-slate-500">Loading your VisaPrep workspace...</div>
      </div>
    );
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
    <div className="flex min-h-screen bg-slate-50/70">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="text-base font-bold text-[#0F172A]">VisaPrep</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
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
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                        active
                          ? "bg-[#1E3A8A]/10 text-[#1E3A8A]"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="text-xs font-medium text-slate-500">Available Credits</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-xl font-bold text-slate-900">{user.credit_balance}</span>
              <Link
                href="/dashboard/billing"
                className="text-xs font-medium text-[#0F766E] hover:underline"
              >
                Top up
              </Link>
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Plan: {user.plan?.name || "Free Practice"}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between px-1">
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-slate-900">{user.name}</div>
              <div className="truncate text-xs text-slate-500">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await logout();
                router.push("/");
              }}
              title="Log out"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top header */}
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E3A8A] text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-bold text-[#0F172A]">VisaPrep</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#1E3A8A]/10 px-2.5 py-1 text-xs font-semibold text-[#1E3A8A]">
              {user.credit_balance} credits
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </header>

        {mobileOpen && (
          <div className="border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {allMobileItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </Link>
                );
              })}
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
