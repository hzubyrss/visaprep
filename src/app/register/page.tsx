import { redirect } from "next/navigation";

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
