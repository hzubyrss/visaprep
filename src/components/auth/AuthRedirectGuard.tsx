"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

/**
 * Only allow relative internal paths to prevent open-redirect vulnerabilities.
 */
export function resolveSafeNextPath(rawNext: string | null | undefined, fallback: string): string {
  if (!rawNext) return fallback;
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback;
  }
  return trimmed;
}

interface AuthRedirectGuardProps {
  redirectTo: string;
  children: React.ReactNode;
}

export function AuthRedirectGuard({ redirectTo, children }: AuthRedirectGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace(resolveSafeNextPath(redirectTo, "/dashboard"));
    }
  }, [loading, user, redirectTo, router]);

  if (!loading && user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="text-sm text-slate-500">Redirecting to your workspace...</div>
      </div>
    );
  }

  return <>{children}</>;
}
