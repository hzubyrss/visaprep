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
  { href: "/dashboard/billing", label: "Plans & Credits", icon: CreditCard },
  { href: "/dashboard/referrals", label: "Refer & Earn", icon: Gift },
  { href: "/dashboard/settings", label: "Privacy & Settings", icon: Settings },
];

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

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
                          ? "bg-[#EFF6FF] font-semibold text-[#2563EB] shadow-2xs ring-1 ring-[#BFDBFE]/80"
                          : "text-slate-600 hover:bg-[#F8FAFF] hover:text-[#0F172A]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#2563EB]" : "text-slate-500"
                        }`}
                      />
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
            <div className="mt-1.5 text-2xl font-extrabold text-[#0F172A]">
              {user.credit_balance}
            </div>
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
              onClick={() => setMobileOpen(true)}
              aria-label="Open workspace menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DBEAFE] bg-white text-slate-700 transition hover:bg-[#EFF6FF]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          {children}
        </main>
      </div>

      {/* Left-Sliding Mobile Workspace Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-slate-900/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard navigation menu"
          className={`fixed inset-y-0 left-0 flex w-[84vw] max-w-[310px] flex-col border-r border-[#DCE8F8] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-15 shrink-0 items-center justify-between border-b border-slate-100 px-4">
            <VisaPrepLogo size="sm" showSubtitle={false} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close workspace menu"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="px-3.5 pt-3.5">
            <div className="flex items-center justify-between rounded-2xl border border-[#DBEAFE] bg-gradient-to-r from-[#EFF6FF] to-[#F8FBFF] px-3.5 py-2.5">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Credits &bull; {user.plan?.name || "Free"}
                </div>
                <div className="text-base font-extrabold text-[#0F172A]">
                  {user.credit_balance} Credits
                </div>
              </div>
              <Link
                href="/dashboard/billing"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-bold text-white shadow-2xs hover:bg-[#1D4ED8]"
              >
                Top up
              </Link>
            </div>
          </div>

          <nav className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-3.5 py-3.5">
            {navGroups.map((group) => (
              <div key={group.title}>
                <div className="mb-1 px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {group.title}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = isNavItemActive(item);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                          active
                            ? "bg-[#EFF6FF] font-bold text-[#2563EB] ring-1 ring-[#BFDBFE]/80"
                            : "text-slate-700 hover:bg-slate-50 hover:text-[#0F172A]"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-[#2563EB]" : "text-slate-500"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="shrink-0 border-t border-slate-100 bg-[#F8FBFF] px-4 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+12px)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-xs font-bold text-white">
                  {(user.name?.[0] || "U").toUpperCase()}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[#0F172A]">{user.name}</div>
                  <div className="truncate text-[11px] text-[#64748B]">{user.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={async () => {
                  setMobileOpen(false);
                  await logout();
                  router.push("/");
                }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log out</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<WorkspaceLoader label="Loading your VisaPrep workspace..." fullScreen />}>
      <DashboardShellInner>{children}</DashboardShellInner>
    </Suspense>
  );
}
