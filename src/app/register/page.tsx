import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SITE_DOMAIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "Create Free Account",
  description: `Create your free VisaPrepAI (${SITE_DOMAIN}) account via Google or 6-digit Email OTP.`,
  robots: { index: false, follow: false },
};

interface RegisterPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const resolved = await searchParams;
  const qs = new URLSearchParams();

  for (const [key, value] of Object.entries(resolved || {})) {
    if (typeof value === "string") {
      qs.set(key, value);
    } else if (Array.isArray(value)) {
      for (const item of value) {
        qs.append(key, item);
      }
    }
  }

  const query = qs.toString();
  redirect(query ? `/login?${query}` : "/login");
}
